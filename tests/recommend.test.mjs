import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {recommendWorkspace} from '../data/recommend.mjs';
test('offline recommendation matches bilingual goals and only catalog compatible IDs',()=>{
 const result=recommendWorkspace(APPS,'windows','yazılım ve tasarım');
 assert.ok(result.profiles.includes('developer'));assert.ok(result.profiles.includes('design'));
 assert.ok(result.ids.includes('git'));assert.ok(result.ids.every(id=>APPS.some(a=>a.id===id&&a.windows)));
 assert.equal(result.ids.length,new Set(result.ids).size);
 assert.deepEqual(recommendWorkspace(APPS,'linux','unknownword'),{profiles:[],ids:[]});
 assert.throws(()=>recommendWorkspace(APPS,'linux','x'.repeat(501)));
});
