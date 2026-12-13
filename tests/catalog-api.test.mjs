import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {catalogDocument} from '../data/catalog-api.mjs';
test('catalog export is versioned, deterministic and consistent with catalog',()=>{
 const doc=catalogDocument(APPS);
 assert.equal(doc.schemaVersion,1);
 assert.equal(doc.appCount,APPS.length);
 assert.equal(doc.apps.length,APPS.length);
 assert.equal(JSON.stringify(doc),JSON.stringify(catalogDocument(APPS)));
 for(const app of doc.apps){
  assert.ok(app.packages.length);
  assert.ok(app.iconPath.startsWith('assets/apps/'));
  for(const pkg of app.packages)assert.equal(new URL(pkg.source).protocol,'https:');
 }
 for(const [platform,profiles] of Object.entries(doc.profiles))for(const ids of Object.values(profiles))assert.ok(ids.every(id=>APPS.some(a=>a.id===id&&a[platform])));
});
