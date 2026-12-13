use std::{process::{Command,Stdio},sync::atomic::{AtomicBool,Ordering}};
use tauri_plugin_dialog::{DialogExt,MessageDialogButtons};

const ALLOWED: &str = include_str!("../generated/flatpak-ids.txt");
static BUSY: AtomicBool = AtomicBool::new(false);
struct Guard;
impl Drop for Guard { fn drop(&mut self){ BUSY.store(false,Ordering::Release); } }

fn validate(ids:&[String])->Result<(),String>{
    if ids.is_empty() || ids.len()>10 { return Err("Select 1–10 applications".into()); }
    let mut seen=std::collections::HashSet::new();
    for id in ids {
        if !ALLOWED.lines().any(|allowed|allowed==id) || !seen.insert(id) {
            return Err("Unknown or duplicate Flatpak application".into());
        }
    }
    Ok(())
}
pub fn available()->bool {
    cfg!(target_os="linux") && std::path::Path::new("/usr/bin/flatpak").is_file()
}
fn command(args:&[&str])->Result<bool,String>{
    Command::new("/usr/bin/flatpak").args(args)
        .stdin(Stdio::null()).stdout(Stdio::null()).stderr(Stdio::null())
        .status().map(|s|s.success()).map_err(|_|"Flatpak could not start".into())
}
pub fn install(app:tauri::AppHandle,ids:Vec<String>)->Result<Vec<(String,String)>,String>{
    if !available(){return Err("Native installation is only available with Linux Flatpak".into());}
    validate(&ids)?;
    if BUSY.swap(true,Ordering::AcqRel){return Err("Installation already in progress".into());}
    let _guard=Guard;
    let message=format!("Install the following apps for your current user from the configured Flathub repository? Flatpak may download dependencies and use disk space. No administrator privileges are requested.\n\n{}",ids.join("\n"));
    if !app.dialog().message(message).title("AppAnvil — Confirm installation")
        .buttons(MessageDialogButtons::OkCancel).blocking_show(){
        return Ok(ids.into_iter().map(|id|(id,"cancelled".into())).collect());
    }
    let mut results=Vec::new();
    for id in ids {
        let status=match command(&["--user","info",&id]){
            Ok(true)=>"already-installed",
            Ok(false)=>match command(&["--user","install","--noninteractive","--assumeyes","--no-related","flathub",&id]){
                Ok(true)=>"installed",
                _=>"failed"
            },
            Err(_)=>"failed"
        };
        results.push((id,status.to_string()));
    }
    Ok(results)
}
#[cfg(test)]
mod tests{
    use super::*;
    #[test] fn refuses_untrusted_and_duplicate_ids(){
        assert!(validate(&[]).is_err());
        assert!(validate(&["--help".into()]).is_err());
        assert!(validate(&["org.gimp.GIMP;sh".into()]).is_err());
        let id=ALLOWED.lines().next().unwrap().to_string();
        assert!(validate(&[id.clone()]).is_ok());
        assert!(validate(&[id.clone(),id]).is_err());
    }
}
