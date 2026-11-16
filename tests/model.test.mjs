import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,chmod,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {APPS} from '../data/catalog.mjs';
import {detectPlatform,filterApps,buildScript} from '../data/model.mjs';

test('phone and iPad detection selects actual mobile catalogs',()=>{
  assert.equal(detectPlatform('Mozilla Android 17','Linux armv8l',5),'android');
  assert.equal(detectPlatform('Mozilla iPhone OS 19','iPhone',5),'ios');
  assert.equal(detectPlatform('Mozilla Macintosh','MacIntel',5),'ios');
  assert.equal(detectPlatform('Mozilla Macintosh','MacIntel',0),'macos');
  assert.equal(detectPlatform('Mozilla Windows NT 10','Win32',0),'windows');
  assert.equal(detectPlatform('Mozilla X11 Linux','Linux x86_64',0),'linux');
});
test('mobile catalogs contain only official store apps, without desktop substitutes',()=>{
  for(const platform of ['android','ios']){
    const apps=filterApps(APPS,{platform});assert(apps.length>=60,'The expanded mobile catalog must stay available.');
    assert(!apps.some(app=>['vscode','git','github-desktop','everything','powertoys'].includes(app.id)));
    assert(apps.some(app=>app.id==='github-mobile'));
    apps.forEach(app=>assert.equal(new URL(app[platform]).hostname,platform==='android'?'play.google.com':'apps.apple.com'));
  }
});
test('search handles Turkish text and program aliases',()=>{
  assert.equal(filterApps(APPS,{platform:'windows',search:'7zip'})[0].id,'7zip');
  assert.equal(filterApps(APPS,{platform:'windows',search:'VS Code'})[0].id,'vscode');
  assert.equal(filterApps(APPS,{platform:'windows',search:'İLETİŞİMİ'})[0].id,'slack');
  assert.equal(filterApps(APPS,{platform:'windows',search:'missing-app'}).length,0);
});
test('macOS distinguishes formulae, supported casks and disabled upstream packages',()=>{
  const source=buildScript(APPS,'macos',['git','docker']);
  assert(source.includes('elif brew install git; then'));
  assert(source.includes('elif brew install --cask docker-desktop; then'));
  assert(!source.includes('--cask git'));
  assert(!filterApps(APPS,{platform:'macos'}).some(app=>app.id==='qbittorrent'));
  assert(!source.includes('|| true'));
});
test('Windows uses only exact approved package identifiers and retains failure summary',()=>{
  const script=buildScript(APPS,'windows',['chrome','git','bad\nshutdown']);
  assert(script.includes("Id = 'Google.Chrome'"));assert(script.includes("Id = 'Git.Git'"));
  assert(script.includes('--exact --source winget'));assert(script.includes('$LASTEXITCODE'));
  assert(script.includes('$appanvilFailed.Count'));assert(!script.includes('shutdown'));
  assert(!script.includes('ExecutionPolicy'));assert(!script.includes('--ignore-security-hash'));
});
test('unsupported and empty selections cannot generate installers',()=>{
  assert.throws(()=>buildScript(APPS,'android',['chrome']));
  assert.throws(()=>buildScript(APPS,'windows',[]));
  assert.throws(()=>buildScript(APPS,'macos',['7zip']));
});
test('every application has a local original icon with a recorded source',async()=>{
  const sources=JSON.parse(await readFile(new URL('../assets/icon-sources.json',import.meta.url),'utf8'));
  assert.equal(new Set(APPS.map(app=>app.id)).size,APPS.length);
  for(const app of APPS){
    const source=sources.find(source=>source.id===app.id);assert(source?.source,app.id);assert.equal(source.file,app.icon);
    const icon=await readFile(new URL('../'+app.icon,import.meta.url));assert(icon.length>100);
    assert.equal(createHash('sha256').update(icon).digest('hex'),source.sha256,app.id+' original icon hash');
  }
});
test('expanded catalog keeps every package and store identity unique',async()=>{
  assert(APPS.length>=150,'The catalog expansion must not be silently lost.');
  const categories=new Set(['browsers','utilities','media','communication','developer','productivity','gaming','internet','design','security','cloud','education']);
  const mobileSources=JSON.parse(await readFile(new URL('../data/mobile-sources.json',import.meta.url),'utf8'));
  for(const app of APPS){
    assert(categories.has(app.category),app.id+' category');
    assert(app.description.tr && app.description.en,app.id+' translations');
    assert(['windows','macos','linux','android','ios'].some(platform=>app[platform]),app.id+' supported platform');
    for(const platform of ['android','ios'])if(app[platform]){
      const source=mobileSources.find(source=>source.id===app.id);
      assert.equal(source?.[platform],app[platform],app.id+' '+platform+' evidence');
      assert(source.evidence[platform] && source.verifiedTitles[platform],app.id+' '+platform+' verified listing');
    }
  }
  for(const platform of ['windows','macos','linux','android','ios']){
    const ids=APPS.filter(app=>app[platform]).map(app=>platform==='macos'?app.macos.id:platform==='android'?new URL(app.android).searchParams.get('id'):platform==='ios'?app.ios.match(/\/id(\d+)/)?.[1]:app[platform]);
    assert(!ids.includes(undefined) && !ids.includes(null),platform+' identifiers');
    assert.equal(new Set(ids).size,ids.length,platform+' duplicate applications');
  }
});
test('shell syntax is valid for all available programs',()=>{
  for(const platform of ['macos','linux']){
    const script=buildScript(APPS,platform,filterApps(APPS,{platform}).map(app=>app.id));
    const result=spawnSync('bash',['-n'],{input:script,encoding:'utf8'});assert.equal(result.status,0,result.stderr);
  }
});
test('real shell flow distinguishes installed, skipped and failed programs',async()=>{
  const directory=await mkdtemp(join(tmpdir(),'appanvil-test-'));
  try{
    await writeFile(join(directory,'brew'),'#!/bin/bash\nprintf "%s\\n" "$*" >> "$APPANVIL_TEST_LOG"\nif [[ "$1" == update ]]; then exit 0; fi\nif [[ "$1" == list ]]; then [[ "$3" == firefox ]] && exit 0; exit 1; fi\nif [[ "$1" == install && "$2" == --cask && "$3" == docker-desktop ]]; then exit 42; fi\nexit 0\n');
    await chmod(join(directory,'brew'),0o755);
    const source=buildScript(APPS,'macos',['firefox','git','docker']);
    const log=join(directory,'calls.txt');
    const result=spawnSync('bash',[],{input:source,encoding:'utf8',env:{...process.env,PATH:directory+':'+process.env.PATH,APPANVIL_TEST_LOG:log}});
    assert.equal(result.status,1);assert.match(result.stdout,/Installed: 1 \| Already present: 1 \| Failed: 1/);
    assert(!result.stdout.includes('Your selected apps are ready.'));
    const calls=await readFile(log,'utf8');assert(calls.includes('install git'));assert(!calls.includes('install --cask firefox'));
  }finally{await rm(directory,{recursive:true,force:true});}
});
