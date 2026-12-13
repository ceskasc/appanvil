use std::{process::{Command,Stdio},sync::{Mutex,atomic::{AtomicBool,Ordering}}};
use tauri_plugin_dialog::{DialogExt,MessageDialogButtons};

const ALLOWED: &str = include_str!("../generated/flatpak-ids.txt");
const WINGET: &str = include_str!("../generated/winget-ids.txt");
const BREW: &str = include_str!("../generated/homebrew-ids.txt");
pub(crate) fn allowed(manager:&str)->Option<&'static str>{
    match manager {"flatpak"=>Some(ALLOWED),"winget"=>Some(WINGET),"homebrew"=>Some(BREW),_=>None}
}
pub(crate) fn executable(manager:&str)->Option<std::path::PathBuf>{
    use std::path::PathBuf;
    match (std::env::consts::OS,manager){
        ("linux","flatpak")=>Some(PathBuf::from("/usr/bin/flatpak")),
        ("windows","winget")=>std::env::var_os("LOCALAPPDATA").map(|p|PathBuf::from(p).join("Microsoft").join("WindowsApps").join("winget.exe")),
        ("macos","homebrew")=>["/opt/homebrew/bin/brew","/usr/local/bin/brew"].into_iter().map(PathBuf::from).find(|p|p.is_file()),
        _=>None
    }.filter(|p|p.is_absolute()&&p.is_file())
}
pub fn native_managers()->Vec<&'static str>{
    ["flatpak","winget","homebrew"].into_iter().filter(|m|executable(m).is_some()).collect()
}

static BUSY: AtomicBool = AtomicBool::new(false);
static PROGRESS: Mutex<Vec<(String,String)>> = Mutex::new(Vec::new());
fn set_progress(id:&str,status:&str){
    if let Ok(mut rows)=PROGRESS.lock(){
        if let Some(row)=rows.iter_mut().find(|row|row.0==id){row.1=status.into();}
    }
}
pub fn progress()->(bool,Vec<(String,String)>){
    (BUSY.load(Ordering::Acquire),PROGRESS.lock().map(|rows|rows.clone()).unwrap_or_default())
}
fn trusted_remote(text:&str)->bool{
    text.lines().any(|line|{
        let mut fields=line.split_whitespace();
        let name=fields.next();
        let url=fields.next();
        let options=fields.collect::<Vec<_>>().join(" ");
        name==Some("flathub") &&
        matches!(url,Some("https://dl.flathub.org/repo/")|Some("https://dl.flathub.org/repo")) &&
        !options.contains("no-gpg-verify") && !options.contains("disabled")
    })
}
pub(crate) fn check_remote()->Result<(),String>{
    let text=crate::inventory::run("/usr/bin/flatpak".into(), &["--user","remotes","--columns=name,url,options"])?;
    if !trusted_remote(&text){return Err("Expected enabled user Flathub remote with signature verification".into());}
    Ok(())
}
struct Guard;
impl Drop for Guard { fn drop(&mut self){ BUSY.store(false,Ordering::Release); } }

fn validate_for(manager:&str,ids:&[String])->Result<(),String>{
    let list=allowed(manager).ok_or("Unsupported native manager")?;
    if ids.is_empty() || ids.len()>10 { return Err("Select 1–10 applications".into()); }
    let mut seen=std::collections::HashSet::new();
    for id in ids {
        if !list.lines().any(|allowed|allowed==id) || !seen.insert(id) {
            return Err("Unknown or duplicate application".into());
        }
    }
    Ok(())
}
pub fn available()->bool {
    cfg!(target_os="linux") && std::path::Path::new("/usr/bin/flatpak").is_file()
}
fn command_status(path:&std::path::Path,args:&[&str])->Result<std::process::ExitStatus,String>{
    Command::new(path).args(args)
        .env("HOMEBREW_NO_AUTO_UPDATE","1").env("HOMEBREW_NO_INSTALL_UPGRADE","1")
        .stdin(Stdio::null()).stdout(Stdio::null()).stderr(Stdio::null())
        .status().map_err(|_|"Package manager could not start".into())
}
fn command(path:&std::path::Path,args:&[&str])->Result<bool,String>{
    command_status(path,args).map(|status|status.success())
}
pub fn install(app:tauri::AppHandle,ids:Vec<String>)->Result<Vec<(String,String)>,String>{
    install_with(app,"flatpak".into(),ids)
}
pub fn install_with(app:tauri::AppHandle,manager:String,ids:Vec<String>)->Result<Vec<(String,String)>,String>{
    let path=executable(&manager).ok_or("Native manager unavailable on this device")?;
    validate_for(&manager,&ids)?;
    if BUSY.swap(true,Ordering::AcqRel){return Err("Installation already in progress".into());}
    let _guard=Guard;
    *PROGRESS.lock().map_err(|_|"Progress unavailable")?=ids.iter().map(|id|(id.clone(),"pending".into())).collect();
    if let Err(error)=if manager=="flatpak" {check_remote()} else {Ok(())}{
        for id in &ids {set_progress(id,"failed");}
        return Err(error);
    }
    let message=format!("Install these exact packages using {}? This may download dependencies, run vendor installers, change local files or request system permissions. Review the package licenses and any operating system prompts. AppAnvil does not bypass security checks.\n\n{}",manager,ids.join("\n"));
    if !app.dialog().message(message).title("AppAnvil — Confirm installation")
        .buttons(MessageDialogButtons::OkCancel).blocking_show(){
        for id in &ids {set_progress(id,"cancelled");}
        return Ok(ids.into_iter().map(|id|(id,"cancelled".into())).collect());
    }
    let mut results=Vec::new();
    for id in ids {
        set_progress(&id,"running");
        let status=match manager.as_str(){
            "flatpak"=>match command(&path,&["--user","info",&id]){
                Ok(true)=>"already-installed",
                Ok(false)=>match command(&path,&["--user","install","--noninteractive","--assumeyes","--no-related","flathub",&id]){Ok(true)=>"installed",_=>"failed"},
                Err(_)=>"failed"
            },
            "winget"=>match command_status(&path,&["list","--id",&id,"--exact","--source","winget","--disable-interactivity"]){
                Ok(status) if status.success()=>"already-installed",
                Ok(status) if status.code().map(|code|code as u32)==Some(0x8A150014)=>match command(&path,&["install","--id",&id,"--exact","--source","winget","--scope","user","--disable-interactivity"]){Ok(true)=>"installed",_=>"failed"},
                _=>"failed"
            },
            "homebrew"=>{
                let (kind,token)=id.split_once(':').expect("validated typed package");
                let flag=if kind=="formula" {"--formula"} else {"--cask"};
                let full=if kind=="formula" {format!("homebrew/core/{token}")} else {format!("homebrew/cask/{token}")};
                match crate::inventory::run(path.clone(),&["list",flag]){
                    Ok(list) if list.lines().any(|line|line.trim()==token)=>"already-installed",
                    Ok(_)=>match command(&path,&["install",flag,&full]){Ok(true)=>"installed",_=>"failed"},
                    Err(_)=>"failed"
                }
            },
            _=>"failed"
        };
        set_progress(&id,status);
        results.push((id,status.to_string()));
    }
    Ok(results)
}

fn valid_ref(id:&str,value:&str)->bool {
    let parts:Vec<&str>=value.split('/').collect();
    parts.len()==4 && parts[0]=="app" && parts[1]==id &&
    parts[2..].iter().all(|s|!s.is_empty() && s.as_bytes()[0].is_ascii_alphanumeric() && s.bytes().all(|b|b.is_ascii_alphanumeric()||b"._-".contains(&b)))
}
fn installed_ref(path:&std::path::Path,id:&str)->Result<String,String>{
    let origin=crate::inventory::run(path.to_path_buf(), &["--user","info","--show-origin",id])?;
    if origin.trim()!="flathub"{return Err("Installed package is not from Flathub".into());}
    let reference=crate::inventory::run(path.to_path_buf(), &["--user","info","--show-ref",id])?;
    let reference=reference.trim();
    if !valid_ref(id,reference){return Err("Unexpected installed application ref".into());}
    Ok(reference.into())
}
pub fn update_flatpak(app:tauri::AppHandle,ids:Vec<String>)->Result<Vec<(String,String)>,String>{
    let path=executable("flatpak").ok_or("Flatpak unavailable")?;
    validate_for("flatpak",&ids)?;
    if BUSY.swap(true,Ordering::AcqRel){return Err("Another package operation is running".into());}
    let _guard=Guard;
    *PROGRESS.lock().map_err(|_|"Progress unavailable")?=ids.iter().map(|id|(id.clone(),"pending".into())).collect();
    let preflight=(||{
        check_remote()?;
        let candidates=crate::updates::scan("flatpak".into())?;
        let mut refs=Vec::new();
        for id in &ids {
            if !candidates.contains(id){return Err("Requested package has no reported update".to_string());}
            refs.push(installed_ref(&path,id)?);
        }
        Ok::<_,String>(refs)
    })();
    let refs=match preflight {Ok(refs)=>refs,Err(error)=>{for id in &ids{set_progress(id,"failed");}return Err(error);}};
    let message=format!("Update these installed user-scope Flathub apps? Dependencies may also change. No administrator privileges are requested.\n\n{}",refs.join("\n"));
    if !app.dialog().message(message).title("AppAnvil — Confirm updates")
        .buttons(MessageDialogButtons::OkCancel).blocking_show(){
        for id in &ids{set_progress(id,"cancelled");}
        return Ok(ids.into_iter().map(|id|(id,"cancelled".into())).collect());
    }
    let mut results=Vec::new();
    for (id,reference) in ids.into_iter().zip(refs){
        set_progress(&id,"running");
        let status=if check_remote().is_ok() && installed_ref(&path,&id).ok().as_deref()==Some(reference.as_str()){
            match command(&path,&["--user","update","--noninteractive","--assumeyes","--no-related",&reference]){Ok(true)=>"completed",_=>"failed"}
        }else{"failed"};
        set_progress(&id,status);results.push((id,status.into()));
    }
    Ok(results)
}

#[cfg(test)]
mod tests{
    use super::*;
    #[test] fn remote_preflight_rejects_wrong_origin_and_disabled_verification(){
        assert!(trusted_remote("flathub https://dl.flathub.org/repo/ user"));
        assert!(!trusted_remote("flathub https://example.org/repo/ user"));
        assert!(!trusted_remote("flathub https://dl.flathub.org/repo/ user,no-gpg-verify"));
        assert!(!trusted_remote("flathub https://dl.flathub.org/repo/ user,disabled"));
    }
    #[test] fn exact_application_refs_only(){
        assert!(valid_ref("org.gimp.GIMP","app/org.gimp.GIMP/x86_64/stable"));
        assert!(!valid_ref("org.gimp.GIMP","runtime/org.gimp.GIMP/x86_64/stable"));
        assert!(!valid_ref("org.gimp.GIMP","app/org.gimp.GIMP.other/x86_64/stable"));
        assert!(!valid_ref("org.gimp.GIMP","app/org.gimp.GIMP/x86_64/--help"));
    }
    #[test] fn manager_allowlists_are_separate(){
        let id=WINGET.lines().next().unwrap().to_string();
        assert!(validate_for("winget",&[id.clone()]).is_ok());
        assert!(validate_for("homebrew",&[id]).is_err());
        let brew=BREW.lines().next().unwrap().to_string();
        assert!(validate_for("homebrew",&[brew]).is_ok());
        assert!(validate_for("unknown",&["git".into()]).is_err());
    }
    #[test] fn refuses_untrusted_and_duplicate_ids(){
        assert!(validate_for("flatpak",&[]).is_err());
        assert!(validate_for("flatpak",&["--help".into()]).is_err());
        assert!(validate_for("flatpak",&["org.gimp.GIMP;sh".into()]).is_err());
        let id=ALLOWED.lines().next().unwrap().to_string();
        assert!(validate_for("flatpak",&[id.clone()]).is_ok());
        assert!(validate_for("flatpak",&[id.clone(),id]).is_err());
    }
}
