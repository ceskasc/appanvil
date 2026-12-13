import {buildScript} from './model.mjs';
import {MANAGERS,packageDetails} from './explorer.mjs';
import {exportWorkspace} from './workspace.mjs';
import {buildAptScript} from './apt.mjs';
import {buildWindowsScript} from './windows-managers.mjs';
import {buildLinuxScript} from './linux-managers.mjs';

export const DEFAULT_MANAGERS=Object.freeze({windows:'winget',macos:'homebrew',linux:'flatpak'});

export function planSetup(apps,platform,ids,manager){
 // Reuse strict workspace validation to reject unknown, duplicate or incompatible IDs.
 exportWorkspace(apps,platform,ids);
 const selectedManager=manager??DEFAULT_MANAGERS[platform];
 if(!Object.hasOwn(DEFAULT_MANAGERS,platform)||!MANAGERS[platform].includes(selectedManager))throw new Error('Unsupported package manager for '+platform);
 const byId=new Map(apps.map(app=>[app.id,app]));
 if(ids.some(id=>!packageDetails(byId.get(id)).some(row=>row.platform===platform&&row.manager===selectedManager)))throw new Error('Selected package manager does not cover every application.');
 const items=apps.filter(app=>ids.includes(app.id)).map(app=>{
  const row=packageDetails(app).find(row=>row.platform===platform&&row.manager===selectedManager);
  return {appId:app.id,name:app.name,packageId:row.id,source:row.source};
 });
 return {platform,manager:selectedManager,items};
}

export function generateSetup(apps,platform,ids,manager){
 const {manager:selectedManager,items}=planSetup(apps,platform,ids,manager);
 const orderedIds=items.map(item=>item.appId);
 if(selectedManager==='apt')return buildAptScript(apps,orderedIds);
 if(['scoop','chocolatey'].includes(selectedManager))return buildWindowsScript(apps,selectedManager,orderedIds);
 if(['dnf','pacman','snap'].includes(selectedManager))return buildLinuxScript(apps,selectedManager,orderedIds);
 return buildScript(apps,platform,orderedIds);
}
