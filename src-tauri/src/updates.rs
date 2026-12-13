use std::{collections::BTreeSet,sync::atomic::{AtomicBool,Ordering}};
use crate::{inventory,install};

static SCANNING:AtomicBool=AtomicBool::new(false);
struct Guard;
impl Drop for Guard{fn drop(&mut self){SCANNING.store(false,Ordering::Release);}}

fn match_ids(text:&str,allowlist:&str,prefix:&str)->Vec<String>{
    let allowed:BTreeSet<&str>=allowlist.lines().collect();
    text.lines().map(str::trim).filter(|line|!line.is_empty())
        .map(|line|format!("{prefix}{line}"))
        .filter(|id|allowed.contains(id.as_str())).collect::<BTreeSet<_>>().into_iter().collect()
}
pub fn managers()->Vec<&'static str>{
    install::native_managers().into_iter().filter(|m|matches!(*m,"flatpak"|"homebrew")).collect()
}
pub fn scan(manager:String)->Result<Vec<String>,String>{
    if !managers().contains(&manager.as_str()){return Err("Unsupported update provider on this device".into());}
    if SCANNING.swap(true,Ordering::AcqRel){return Err("Update scan already running".into());}
    let _guard=Guard;
    let path=install::executable(&manager).ok_or("Package manager unavailable")?;
    let allowlist=install::allowed(&manager).ok_or("Unknown provider")?;
    match manager.as_str(){
        "flatpak"=>{
            install::check_remote()?;
            let rows=inventory::run(path,&["--user","remote-ls","--updates","--app","--columns=application","flathub"])?;
            Ok(match_ids(&rows,allowlist,""))
        },
        "homebrew"=>{
            let mut result=Vec::new();
            for kind in ["formula","cask"]{
                let flag=format!("--{kind}");
                let rows=inventory::run(path.clone(),&["outdated","--quiet",&flag])?;
                result.extend(match_ids(&rows,allowlist,&format!("{kind}:")));
            }
            Ok(result)
        },
        _=>Err("Unsupported update provider".into())
    }
}
#[cfg(test)]
mod tests{
    use super::*;
    #[test]fn only_exact_catalog_ids_are_returned(){
        assert_eq!(match_ids("org.gimp.GIMP\norg.gimp.GIMP\norg.gimp.GIMP.other\n--help\n","org.gimp.GIMP\n",""),vec!["org.gimp.GIMP"]);
        assert_eq!(match_ids("git\nfirefox\nunknown\n","formula:git\ncask:firefox\n","formula:"),vec!["formula:git"]);
    }
    #[test]fn unsupported_provider_rejected(){assert!(scan("arbitrary-command".into()).is_err());}
}
