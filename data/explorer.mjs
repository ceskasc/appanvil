import {WINDOWS_PACKAGES,WINDOWS_SOURCES} from './windows-managers.mjs';
import {LINUX_PACKAGES,LINUX_SOURCES} from './linux-managers.mjs';
import {APT_PACKAGES,APT_SOURCES} from './apt.mjs';
export const MANAGERS=Object.freeze({windows:['winget','scoop','chocolatey'],macos:['homebrew'],linux:['flatpak','apt','dnf','pacman','snap'],android:['googleplay'],ios:['appstore']});
export const MANAGER_NAMES=Object.freeze({winget:'WinGet',scoop:'Scoop',chocolatey:'Chocolatey',homebrew:'Homebrew',flatpak:'Flatpak',apt:'APT (Debian 13)',dnf:'DNF (Fedora)',pacman:'Pacman (Arch x86_64)',snap:'Snap',googleplay:'Google Play',appstore:'App Store'});
export function packageDetails(app){
 const rows=[];
 const add=(platform,manager,id,source)=>rows.push({platform,manager,id,source});
 if(app.windows)add('windows','winget',app.windows,'https://github.com/microsoft/winget-pkgs/tree/master/manifests/'+app.windows[0].toLowerCase()+'/'+app.windows.split('.').map(encodeURIComponent).join('/'));
 if(app.macos)add('macos','homebrew',app.macos.id,'https://formulae.brew.sh/'+app.macos.kind+'/'+encodeURIComponent(app.macos.id));
 if(app.linux)add('linux','flatpak',app.linux,'https://flathub.org/apps/'+encodeURIComponent(app.linux));
 for(const [maps,sources,platform] of [[WINDOWS_PACKAGES,WINDOWS_SOURCES,'windows'],[LINUX_PACKAGES,LINUX_SOURCES,'linux'],[{apt:APT_PACKAGES},{apt:APT_SOURCES},'linux']]){
  if(!app[platform])continue;
  for(const [manager,map] of Object.entries(maps))if(Object.hasOwn(map,app.id))add(platform,manager,map[app.id],sources[manager][app.id]);
 }
 if(app.android)add('android','googleplay','Google Play',app.android);
 if(app.ios)add('ios','appstore','App Store',app.ios);
 return rows;
}
export function refineCatalog(apps,{platform,manager='all',sort='default',locale='en'}){
 const result=apps.filter(app=>manager==='all'||packageDetails(app).some(row=>row.platform===platform&&row.manager===manager));
 if(sort==='az'||sort==='za')result.sort((a,b)=>a.name.localeCompare(b.name,locale)*(sort==='az'?1:-1));
 return result;
}
