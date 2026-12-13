import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {shareLink,readShare,SHARE_BASE} from '../data/share.mjs';
test('share links roundtrip and expose only workspace metadata',()=>{
 const url=new URL(shareLink(APPS,'windows',['git','vscode']));
 assert.equal(url.origin+url.pathname,SHARE_BASE);
 assert.equal(url.search,'');
 assert.deepEqual(readShare(APPS,url.hash),{platform:'windows',ids:['git','vscode']});
});
test('invalid fragments and incompatible packages fail closed',()=>{
 for(const fragment of ['#workspace=%','https://example.org','#workspace='+encodeURIComponent('{"format":"appanvil-workspace","version":1,"platform":"windows","apps":["git","git"]}'),'#workspace='+ 'x'.repeat(9000)])assert.throws(()=>readShare(APPS,fragment));
 assert.throws(()=>shareLink(APPS,'windows',['unknown']));
});
