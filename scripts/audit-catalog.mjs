import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {APPS} from '../data/catalog.mjs';
import {WINDOWS_PACKAGES,WINDOWS_SOURCES} from '../data/windows-managers.mjs';
import {LINUX_PACKAGES,LINUX_SOURCES} from '../data/linux-managers.mjs';
import {APT_PACKAGES,APT_SOURCES} from '../data/apt.mjs';
const root=resolve(import.meta.dirname,'..');
const load=async path=>JSON.parse(await readFile(resolve(root,path),'utf8'));
const [icons,packages,mobile]=await Promise.all([load('assets/icon-sources.json'),load('data/package-sources.json'),load('data/mobile-sources.json')]);
const assert=(ok,message)=>{if(!ok)throw new Error(message);};
function index(rows,label){
 const map=new Map();
 for(const row of rows){assert(typeof row.id==='string'&&!map.has(row.id),'Duplicate or invalid '+label+' ID: '+row.id);map.set(row.id,row);}
 return map;
}
const catalog=index(APPS,'catalog'),iconIndex=index(icons,'icon'),packageIndex=index(packages,'package'),mobileIndex=index(mobile,'mobile');
for(const app of APPS){
 assert(/^[a-z0-9][a-z0-9-]*$/.test(app.id),'Invalid app ID: '+app.id);
 assert(app.name&&app.description?.tr&&app.description?.en,'Missing localized metadata: '+app.id);
 assert(['windows','macos','linux','android','ios'].some(p=>app[p]),'No platform: '+app.id);
 const icon=iconIndex.get(app.id);
 assert(icon?.file===app.icon&&/^assets\/apps\/[a-z0-9-]+\.(?:png|svg)$/.test(app.icon),'Invalid icon record: '+app.id);
 const bytes=await readFile(resolve(root,app.icon));
 assert(bytes.length===icon.bytes&&createHash('sha256').update(bytes).digest('hex')===icon.sha256,'Icon integrity mismatch: '+app.id);
 for(const platform of ['android','ios']){
  if(app[platform])assert(mobileIndex.get(app.id)?.[platform]===app[platform],'Store evidence mismatch: '+app.id+'/'+platform);
 }
}
for(const [id,record] of packageIndex){
 const app=catalog.get(id);assert(app,'Orphan package evidence: '+id);
 for(const [platform,p] of Object.entries(record.platforms)){
  assert(platform==='macos'?app.macos?.id===p.id&&app.macos?.kind===p.kind:app[platform]===p.id,'Package evidence mismatch: '+id+'/'+platform);
 }
}
for(const id of iconIndex.keys())assert(catalog.has(id),'Orphan icon: '+id);
for(const id of mobileIndex.keys())assert(catalog.has(id),'Orphan mobile evidence: '+id);
for(const [maps,sources,platform] of [[WINDOWS_PACKAGES,WINDOWS_SOURCES,'windows'],[LINUX_PACKAGES,LINUX_SOURCES,'linux'],[{apt:APT_PACKAGES},{apt:APT_SOURCES},'linux']]){
 for(const [manager,entries] of Object.entries(maps))for(const [id,pkg] of Object.entries(entries)){
  assert(catalog.get(id)?.[platform]&&/^[a-z0-9][a-z0-9.+\/-]*$/.test(pkg),'Invalid alternate mapping: '+manager+'/'+id);
  assert(new URL(sources[manager][id]).protocol==='https:','Invalid source: '+manager+'/'+id);
 }
}
const counts=Object.fromEntries(['windows','macos','linux','android','ios'].map(p=>[p,APPS.filter(a=>a[p]).length]));
console.log(JSON.stringify({applications:APPS.length,platforms:counts,iconIntegrity:icons.length,packageEvidence:packages.length,mobileEvidence:mobile.length,alternateManagers:Object.fromEntries(Object.entries({...WINDOWS_PACKAGES,...LINUX_PACKAGES,apt:APT_PACKAGES}).map(([k,v])=>[k,Object.keys(v).length])),legacyDesktopEntriesWithoutPackageEvidence:APPS.filter(a=>(a.windows||a.macos||a.linux)&&!packageIndex.has(a.id)).map(a=>a.id)},null,2));
