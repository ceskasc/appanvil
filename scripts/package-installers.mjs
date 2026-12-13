import {readdir,mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
import {resolve,basename} from 'node:path';
import {createHash} from 'node:crypto';
const ext=process.argv[2];
if(!['exe','dmg','deb'].includes(ext))throw Error('Unsupported installer extension');
const root=resolve(import.meta.dirname,'..');
const folder=resolve(root,'src-tauri/target/release/bundle');
const dest=resolve(root,'installer-preview');await mkdir(dest,{recursive:true});
async function walk(dir){const rows=[];for(const entry of await readdir(dir,{withFileTypes:true})){const path=resolve(dir,entry.name);if(entry.isDirectory())rows.push(...await walk(path));else if(entry.isFile()&&entry.name.endsWith('.'+ext))rows.push(path);}return rows;}
const paths=await walk(folder);if(paths.length!==1)throw Error('Expected exactly one installer, got '+paths.length);
const file=basename(paths[0]);await copyFile(paths[0],resolve(dest,file));
const sha=createHash('sha256').update(await readFile(paths[0])).digest('hex');
await writeFile(resolve(dest,'SHA256SUMS.txt'),sha+'  '+file+'\n');
await writeFile(resolve(dest,'PREVIEW.txt'),'Unsigned development installer; not a stable release. Do not bypass operating-system warnings.\nCommit: '+(process.env.GITHUB_SHA||'local')+'\nOS: '+process.platform+' / '+process.arch+'\n');
