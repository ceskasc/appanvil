import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {DESKTOP_PLATFORMS,PRESETS,presetIds,exportWorkspace,importWorkspace} from '../data/workspace.mjs';
test('all profiles use real catalog IDs supported on their target desktop platform',()=>{
 for(const platform of DESKTOP_PLATFORMS) for(const preset of Object.keys(PRESETS)){
  const ids=presetIds(APPS,platform,preset);
  assert.ok(ids.length,platform+': '+preset);
  assert.ok(ids.every(id=>APPS.some(a=>a.id===id&&a[platform])));
 }
});
test('workspace round trip preserves validated catalog IDs',()=>{
 for(const platform of DESKTOP_PLATFORMS){
  const ids=presetIds(APPS,platform,'developer');
  assert.deepEqual(importWorkspace(APPS,exportWorkspace(APPS,platform,ids)),{platform,ids});
 }
});
test('invalid, incompatible, injected and duplicate IDs are rejected',()=>{
 for(const ids of [['not-in-catalog'],['chrome; echo injected'],['chrome','chrome'],[],[{}]]) {
  assert.throws(()=>exportWorkspace(APPS,'windows',ids));
 }
 assert.throws(()=>exportWorkspace(APPS,'android',['chrome']));
});
test('import rejects unknown keys, versions, oversized and malformed JSON',()=>{
 const value={format:'appanvil-workspace',version:1,platform:'windows',apps:['chrome']};
 for(const input of [{...value,script:'echo unsafe'},{...value,version:2},{...value,platform:'ios'},{...value,apps:['unknown']},{...value,apps:['chrome','chrome']},null]) assert.throws(()=>importWorkspace(APPS,JSON.stringify(input)));
 assert.throws(()=>importWorkspace(APPS,'x'.repeat(65537)));
 assert.throws(()=>importWorkspace(APPS,'{'));
});
test('unknown preset keys are rejected',()=>assert.throws(()=>presetIds(APPS,'windows','constructor')));
