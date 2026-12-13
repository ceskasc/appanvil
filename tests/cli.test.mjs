import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {APPS} from '../data/catalog.mjs';
import {MANAGERS,packageDetails} from '../data/explorer.mjs';
import {generateSetup} from '../data/setup.mjs';
const cli=fileURLToPath(new URL('../cli/appanvil.mjs',import.meta.url));
const run=(...args)=>spawnSync(process.execPath,[cli,...args],{encoding:'utf8',timeout:10000});
test('all nine desktop managers share one validated setup entry point',()=>{
 for(const platform of ['windows','macos','linux'])for(const manager of MANAGERS[platform]){
  const app=APPS.find(a=>packageDetails(a).some(r=>r.platform===platform&&r.manager===manager));
  assert.ok(app,manager);
  assert.ok(generateSetup(APPS,platform,[app.id],manager).length>100);
 }
 assert.throws(()=>generateSetup(APPS,'windows',['git'],'apt'));
 assert.throws(()=>generateSetup(APPS,'windows',['chrome'],'scoop'));
 assert.throws(()=>generateSetup(APPS,'windows',['git','git']));
});
test('CLI search, info, profile and explicit script work',()=>{
 const search=run('search','git','--platform','windows','--manager','scoop','--json');
 assert.equal(search.status,0,search.stderr);assert.ok(JSON.parse(search.stdout).some(a=>a.id==='git'));
 const info=run('info','git');assert.equal(info.status,0,info.stderr);assert.equal(JSON.parse(info.stdout).id,'git');
 const profiles=run('profiles','--platform','linux');assert.equal(profiles.status,0,profiles.stderr);assert.equal(Object.keys(JSON.parse(profiles.stdout)).length,8);
 const script=run('script','--platform','linux','--manager','apt','gimp','vlc');assert.equal(script.status,0,script.stderr);assert.match(script.stdout,/run_apt install/);
});
test('CLI workspace files round trip and malformed input fails closed',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'appanvil-cli-'));
 try{
  const path=join(dir,'test.anvil');
  const workspace=run('workspace','--platform','windows','--profile','developer');
  assert.equal(workspace.status,0,workspace.stderr);await writeFile(path,workspace.stdout);
  const validation=run('validate',path);assert.equal(validation.status,0,validation.stderr);assert.equal(JSON.parse(validation.stdout).platform,'windows');
  const script=run('script','--file',path);assert.equal(script.status,0,script.stderr);assert.match(script.stdout,/winget install/);
  await writeFile(path,'{"format":"appanvil-workspace","version":1,"platform":"windows","apps":["git;echo injected"]}');
  const rejected=run('script','--file',path);assert.equal(rejected.status,1);assert.equal(rejected.stdout,'');
 }finally{await rm(dir,{recursive:true,force:true});}
});
test('CLI refuses unknown flags, managers and invalid application IDs without output',()=>{
 for(const args of [['script','--platform','windows','bad-id'],['script','--platform','linux','--manager','winget','git'],['workspace','--platform','windows','--profile','developer','git'],['search','git','--unknown'],['info','unknown']]){
  const r=run(...args);assert.equal(r.status,1,r.stderr);assert.equal(r.stdout,'');
 }
});
