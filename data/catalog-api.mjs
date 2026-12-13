import {PLATFORMS} from './model.mjs';
import {MANAGERS,packageDetails} from './explorer.mjs';
import {PRESETS,presetIds,DESKTOP_PLATFORMS} from './workspace.mjs';

export function catalogDocument(apps){
 return {
  schemaVersion:1,
  appCount:apps.length,
  platformCounts:Object.fromEntries(PLATFORMS.map(platform=>[platform,apps.filter(app=>app[platform]).length])),
  managers:MANAGERS,
  profiles:Object.fromEntries(DESKTOP_PLATFORMS.map(platform=>[platform,Object.fromEntries(Object.keys(PRESETS).map(profile=>[profile,presetIds(apps,platform,profile)]))])),
  apps:apps.map(app=>({id:app.id,name:app.name,category:app.category,description:app.description,iconPath:app.icon,packages:packageDetails(app)}))
 };
}
