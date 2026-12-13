import {mkdtemp,readdir,readFile,rm,stat} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
if(process.env.GITHUB_ACTIONS!=='true')throw Error('Installer smoke is restricted to disposable CI runners');
const root=resolve(import.meta.dirname,'..','installer-preview');
const extension={win32:'.exe',darwin:'.dmg',linux:'.deb'}[process.platform];
if(!extension)throw Error('Unsupported platform');
const names=(await readdir(root)).filter(n=>n.endsWith(extension));
assert.equal(names.length,1);
const installer=join(root,names[0]);
const temp=await mkdtemp(join(tmpdir(),'appanvil-installer-'));
const marker=join(temp,'ready.txt');
const env={...process.env,APPANVIL_SMOKE_TEST:'1',APPANVIL_SMOKE_MARKER:marker};
function run(command,args,options={}){
 const result=spawnSync(command,args,{encoding:'utf8',timeout:120000,maxBuffer:4*1024*1024,...options});
 assert.equal(result.status,0,[command,result.error?.message,result.stdout,result.stderr].filter(Boolean).join('\n'));
 return result.stdout;
}
try{
 if(process.platform==='linux'){
  run('sudo',['apt-get','install','-y',installer]);
  try{
   assert.ok((await stat('/usr/bin/appanvil-desktop')).isFile());
   run('xvfb-run',['-a','/usr/bin/appanvil-desktop'],{env,timeout:45000});
  }finally{run('sudo',['apt-get','remove','-y','app-anvil-desktop']);}
 }else if(process.platform==='win32'){
  const target=join(temp,'installed');
  run(installer,['/S','/D='+target]);
  const exe=join(target,'appanvil-desktop.exe');
  assert.ok((await stat(exe)).isFile());
  run(exe,[],{env,timeout:45000});
 }else{
  const mount=join(temp,'mounted');
  run('hdiutil',['attach','-readonly','-nobrowse','-mountpoint',mount,installer]);
  const target=join(temp,'AppAnvil Desktop.app');
  try{
   const apps=(await readdir(mount)).filter(n=>n.endsWith('.app'));
   assert.equal(apps.length,1);
   run('ditto',[join(mount,apps[0]),target]);
  }finally{run('hdiutil',['detach',mount]);}
  const exe=join(target,'Contents','MacOS','appanvil-desktop');
  assert.ok((await stat(exe)).isFile());
  run(exe,[],{env,timeout:45000});
 }
 assert.equal((await readFile(marker,'utf8')).trim(),'APPANVIL_SMOKE_READY');
 console.log('Installed/bundled executable reached real WebView readiness: '+process.platform);
}finally{await rm(temp,{recursive:true,force:true});}
