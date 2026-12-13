import './build.mjs';
import './desktop-icons.mjs';
import './desktop-allowlist.mjs';
import {readFile,writeFile} from 'node:fs/promises';
const htmlPath=new URL('../dist/index.html',import.meta.url);
const html=await readFile(htmlPath,'utf8');
if(!html.includes("connect-src 'none'"))throw new Error('Desktop CSP source missing');
await writeFile(htmlPath,html.replace("connect-src 'none'","connect-src ipc: http://ipc.localhost"));
console.log('Desktop-only IPC enabled for local Tauri assets.');
