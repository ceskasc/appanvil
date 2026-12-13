import {APPS} from '../data/catalog.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
const rows=APPS.filter(a=>a.linux).map(a=>a.linux);
if(rows.some(id=>!/^[A-Za-z0-9][A-Za-z0-9._-]+$/.test(id)))throw Error('Invalid Flatpak ID');
const folder=new URL('../src-tauri/generated/',import.meta.url);
await mkdir(folder,{recursive:true});
await writeFile(new URL('flatpak-ids.txt',folder),[...new Set(rows)].sort().join('\n')+'\n');
