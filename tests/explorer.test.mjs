import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {packageDetails,refineCatalog,MANAGERS} from '../data/explorer.mjs';
test('package details cover only supported platforms and HTTPS sources',()=>{
 for(const app of APPS){
  const rows=packageDetails(app);
  assert.ok(rows.length,app.id);
  for(const row of rows){assert.ok(app[row.platform]);assert.ok(MANAGERS[row.platform].includes(row.manager));assert.equal(new URL(row.source).protocol,'https:');}
 }
});
test('manager filters preserve platform and match known supported apps',()=>{
 const result=refineCatalog(APPS.filter(a=>a.windows),{platform:'windows',manager:'scoop'});
 assert.equal(result.length,26);
 assert.ok(result.some(a=>a.id==='git'));
 assert.ok(!result.some(a=>a.id==='filezilla'));
 assert.ok(!result.some(a=>a.id==='chrome'));
});
test('sort does not mutate original catalog',()=>{
 const original=APPS.slice();const sorted=refineCatalog(APPS,{platform:'windows',sort:'az'});
 assert.deepEqual(APPS,original);
 assert.ok(sorted.every((a,i)=>i===0||sorted[i-1].name.localeCompare(a.name,'en')<=0));
});
