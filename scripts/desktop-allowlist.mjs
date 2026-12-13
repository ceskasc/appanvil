import {APPS} from '../data/catalog.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
const folder=new URL('../src-tauri/generated/',import.meta.url);
await mkdir(folder,{recursive:true});
const lists={
 'flatpak':APPS.filter(a=>a.linux).map(a=>a.linux),
 'winget':APPS.filter(a=>a.windows).map(a=>a.windows),
 'homebrew':APPS.filter(a=>a.macos).map(a=>a.macos.kind+':'+a.macos.id)
};
for(const [manager,rows] of Object.entries(lists)){
 if(rows.some(id=>!(manager==='homebrew'?/^(formula|cask):[a-zA-Z0-9][a-zA-Z0-9._+@-]*$/:/^[a-zA-Z0-9][a-zA-Z0-9._+@-]*$/).test(id)))throw Error('Invalid '+manager+' ID');
 await writeFile(new URL(manager+'-ids.txt',folder),[...new Set(rows)].sort().join('\n')+'\n');
}

const aiCatalog=Object.fromEntries(['windows','macos','linux'].map(platform=>[platform,APPS.filter(a=>a[platform]).map(({id,name,description})=>({id,name,description}))]));
await writeFile(new URL('ai-catalog.json',folder),JSON.stringify(aiCatalog));
