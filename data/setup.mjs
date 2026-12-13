import {buildScript} from './model.mjs';
import {MANAGERS,packageDetails} from './explorer.mjs';
import {exportWorkspace} from './workspace.mjs';
import {buildAptScript} from './apt.mjs';
import {buildWindowsScript} from './windows-managers.mjs';
import {buildLinuxScript} from './linux-managers.mjs';

export const DEFAULT_MANAGERS=Object.freeze({windows:'winget',macos:'homebrew',linux:'flatpak'});

export function generateSetup(apps,platform,ids,manager){
 // Reuse strict workspace validation to reject unknown, duplicate or incompatible IDs.
 exportWorkspace(apps,platform,ids);
 const selectedManager=manager??DEFAULT_MANAGERS[platform];
 if(!Object.hasOwn(DEFAULT_MANAGERS,platform)||!MANAGERS[platform].includes(selectedManager))throw new Error('Unsupported package manager for '+platform);
 const byId=new Map(apps.map(app=>[app.id,app]));
 if(ids.some(id=>!packageDetails(byId.get(id)).some(row=>row.platform===platform&&row.manager===selectedManager)))throw new Error('Selected package manager does not cover every application.');
 if(selectedManager==='apt')return buildAptScript(apps,ids);
 if(['scoop','chocolatey'].includes(selectedManager))return buildWindowsScript(apps,selectedManager,ids);
 if(['dnf','pacman','snap'].includes(selectedManager))return buildLinuxScript(apps,selectedManager,ids);
 return buildScript(apps,platform,ids);
}
