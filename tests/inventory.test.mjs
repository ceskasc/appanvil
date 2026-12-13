import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {matchInventory} from '../data/inventory.mjs';
test('inventory matches exact package IDs only',()=>{
 assert.deepEqual(matchInventory(APPS,'flatpak',['org.gimp.GIMP','org.gimp.GIMP.other']).map(a=>a.id),['gimp']);
 assert.deepEqual(matchInventory(APPS,'apt',['gimp','gimp-extra']).map(a=>a.id),['gimp']);
 assert.deepEqual(matchInventory(APPS,'homebrew',['formula:git']).map(a=>a.id),['git']);
 assert.deepEqual(matchInventory(APPS,'homebrew',['cask:git']).map(a=>a.id),[]);
 assert.deepEqual(matchInventory(APPS,'chocolatey',['git']).map(a=>a.id),['git']);
 assert.deepEqual(matchInventory(APPS,'unknown',['git']),[]);
});
