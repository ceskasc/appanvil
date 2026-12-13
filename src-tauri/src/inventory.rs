use std::{
    io::Read,
    path::PathBuf,
    process::{Command, Stdio},
    sync::{atomic::{AtomicBool, Ordering}, mpsc},
    thread,
    time::{Duration, Instant},
};

const MAX_OUTPUT: u64 = 2 * 1024 * 1024;
static SCANNING: AtomicBool = AtomicBool::new(false);
struct ScanGuard;
impl Drop for ScanGuard {
    fn drop(&mut self) { SCANNING.store(false, Ordering::Release); }
}

pub(crate) fn run(path: PathBuf, args: &[&str]) -> Result<String, String> {
    let mut child = Command::new(path)
        .args(args)
        .env("LC_ALL", "C")
        .env("HOMEBREW_NO_AUTO_UPDATE", "1")
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .spawn().map_err(|_| "Package manager unavailable".to_string())?;
    let stdout = child.stdout.take().ok_or("Cannot read package manager output")?;
    let (send, receive) = mpsc::channel();
    thread::spawn(move || {
        let mut bytes = Vec::new();
        let result = stdout.take(MAX_OUTPUT + 1).read_to_end(&mut bytes).map(|_| bytes);
        let _ = send.send(result);
    });
    let start = Instant::now();
    loop {
        match child.try_wait() {
            Ok(Some(status)) => {
                if !status.success() { return Err("Package manager query failed".into()); }
                break;
            }
            Ok(None) if start.elapsed() < Duration::from_secs(15) => thread::sleep(Duration::from_millis(50)),
            _ => {
                let _ = child.kill();
                let _ = child.wait();
                return Err("Package manager query timed out or failed".into());
            }
        }
    }
    let bytes = receive.recv_timeout(Duration::from_secs(2))
        .map_err(|_| "Package manager output timed out")?
        .map_err(|_| "Cannot read package manager output")?;
    if bytes.len() as u64 > MAX_OUTPUT { return Err("Package manager output too large".into()); }
    String::from_utf8(bytes).map_err(|_| "Invalid package manager output".into())
}

fn safe_id(id: &str) -> bool {
    !id.is_empty() && id.len() <= 200 &&
        id.as_bytes()[0].is_ascii_alphanumeric() &&
        id.bytes().all(|b| b.is_ascii_alphanumeric() || b".+_-:".contains(&b))
}

fn parse(manager: &str, text: &str) -> Vec<String> {
    let mut ids: Vec<String> = text.lines().filter_map(|line| {
        match manager {
            "apt" => {
                let (id, status) = line.split_once('\t')?;
                if status.trim() != "ii" { return None; }
                Some(id.split(':').next()?.to_string())
            }
            "chocolatey" => {
                let (id, version) = line.split_once('|')?;
                if version.trim().is_empty() { return None; }
                Some(id.to_ascii_lowercase())
            }
            "snap" => {
                let id = line.split_whitespace().next()?;
                if id == "Name" { None } else { Some(id.to_string()) }
            }
            _ => Some(line.trim().to_string()),
        }
    }).filter(|id| safe_id(id)).collect();
    ids.sort_unstable(); ids.dedup(); ids
}

pub fn managers() -> Vec<&'static str> {
    match std::env::consts::OS {
        "linux" => vec!["flatpak", "apt", "dnf", "pacman", "snap"],
        "macos" => vec!["homebrew"],
        "windows" => vec!["chocolatey"],
        _ => vec![],
    }
}

fn query(manager: &str) -> Result<Vec<String>, String> {
    let (path, args): (PathBuf, &[&str]) = match (std::env::consts::OS, manager) {
        ("linux", "flatpak") => ("/usr/bin/flatpak".into(), &["list","--app","--columns=application"]),
        ("linux", "apt") => ("/usr/bin/dpkg-query".into(), &["-W","-f=${binary:Package}\\t${db:Status-Abbrev}\\n"]),
        ("linux", "dnf") => ("/usr/bin/rpm".into(), &["-qa","--qf","%{NAME}\\n"]),
        ("linux", "pacman") => ("/usr/bin/pacman".into(), &["-Qq"]),
        ("linux", "snap") => ("/usr/bin/snap".into(), &["list"]),
        ("windows", "chocolatey") => {
            let root = std::env::var_os("ProgramData").ok_or("ProgramData unavailable")?;
            let path = PathBuf::from(root).join("chocolatey").join("bin").join("choco.exe");
            let version = run(path.clone(), &["--version"])?;
            if version.trim().split('.').next().and_then(|n| n.parse::<u32>().ok()).unwrap_or(0) < 2 {
                return Err("Chocolatey CLI 2 or newer required".into());
            }
            (path, &["list","--limit-output"])
        }
        ("macos", "homebrew") => {
            let path = ["/opt/homebrew/bin/brew","/usr/local/bin/brew"].into_iter()
                .map(PathBuf::from).find(|p| p.is_file()).ok_or("Homebrew unavailable")?;
            let mut ids = Vec::new();
            for kind in ["formula","cask"] {
                let flag = format!("--{kind}");
                let text = run(path.clone(), &["list",&flag])?;
                ids.extend(parse("homebrew", &text).into_iter().map(|id| format!("{kind}:{id}")));
            }
            return Ok(ids);
        }
        _ => return Err("Unsupported inventory manager on this operating system".into()),
    };
    Ok(parse(manager, &run(path, args)?))
}

pub fn scan(manager: String) -> Result<Vec<String>, String> {
    if !managers().contains(&manager.as_str()) { return Err("Unsupported inventory manager".into()); }
    if SCANNING.swap(true, Ordering::AcqRel) { return Err("Inventory scan already running".into()); }
    let _guard = ScanGuard;
    query(&manager)
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn parsers_ignore_invalid_and_uninstalled_entries() {
        assert_eq!(parse("apt","vlc:amd64\tii \ngimp\trc \ninkscape\tii \n"),vec!["inkscape","vlc"]);
        assert_eq!(parse("chocolatey","Git|2.4\nvlc|3.0\nGit|2.4\ninvalid name|1\n"),vec!["git","vlc"]);
        assert_eq!(parse("flatpak","org.gimp.GIMP\norg.gimp.GIMP\nunsafe;id\n"),vec!["org.gimp.GIMP"]);
        assert_eq!(parse("snap","Name Version Rev\nvlc 3 123\n"),vec!["vlc"]);
    }
    #[test]
    fn unsupported_manager_rejected_without_spawn() {
        assert!(scan("arbitrary command".into()).is_err());
    }
}
