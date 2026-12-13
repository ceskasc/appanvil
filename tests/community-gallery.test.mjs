import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {galleryEntries,submissionUrl} from '../data/community.mjs';
import {readShare} from '../data/share.mjs';
test('curated gallery entries are unique and reviewable',()=>{
 const rows=galleryEntries(APPS);assert.equal(rows.length,4);assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
 for(const row of rows)assert.deepEqual(readShare(APPS,new URL(row.link).hash),{platform:row.platform,ids:row.ids});
 const url=new URL(submissionUrl());assert.equal(url.origin,'https://github.com');assert.equal(url.pathname,'/ceskasc/appanvil/issues/new');assert.equal(url.searchParams.get('template'),'workspace.yml');
});
