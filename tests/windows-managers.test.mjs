import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {WINDOWS_PACKAGES,WINDOWS_SOURCES,windowsCompatibility,buildWindowsScript} from '../data/windows-managers.mjs';
test('all Windows alternative mappings have catalog entries and source URLs',()=>{
 for(const [manager,map] of Object.entries(WINDOWS_PACKAGES)){
  for(const id of Object.keys(map)){
   assert.ok(windowsCompatibility(APPS,manager,[id]),manager+': '+id);
   assert.match(WINDOWS_SOURCES[manager][id],/^https:\/\//);
  }
 }
});
test('invalid manager or incomplete and malicious selections fail closed',()=>{
 for(const [manager,ids] of [['constructor',['git']],['scoop',['git','unknown']],['chocolatey',['gimp']],['scoop',['git;echo injected']],['scoop',['git','git']],['scoop',[]]])assert.throws(()=>buildWindowsScript(APPS,manager,ids));
});
test('generated scripts use explicit sources and never bootstrap managers',()=>{
 const scoop=buildWindowsScript(APPS,'scoop',['git','vlc']);
 assert.match(scoop,/@\('main\/git', 'extras\/vlc'\)/);
 assert.match(scoop,/scoop install \$pkg/);
 const choco=buildWindowsScript(APPS,'chocolatey',['git','vlc']);
 assert.match(choco,/choco install \$pkg --source=/);
 assert.match(choco,/choco list --exact/);
 for(const script of [scoop,choco])assert.doesNotMatch(script,/Invoke-Expression|ExecutionPolicy Bypass|bucket add|--ignore-checksums/);
});
