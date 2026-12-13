import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {APT_PACKAGES,APT_SOURCES,aptCompatibility,buildAptScript} from '../data/apt.mjs';
test('APT maps only existing Linux apps to explicit official Debian sources',()=>{
 for(const id of Object.keys(APT_PACKAGES)){
  assert.ok(aptCompatibility(APPS,[id]),id);
  assert.equal(APT_SOURCES[id],'https://packages.debian.org/trixie/'+APT_PACKAGES[id]);
 }
});
test('APT refuses incomplete, empty, duplicate and injected selections',()=>{
 for(const ids of [[],['vlc','vlc'],['vlc','unknown'],['vlc; echo injected'],['constructor']]){
  assert.equal(aptCompatibility(APPS,ids),false);
  assert.throws(()=>buildAptScript(APPS,ids));
 }
});
test('APT script uses only selected packages and does not modify repositories',()=>{
 const script=buildAptScript(APPS,['vlc','gimp']);
 assert.match(script,/for pkg in vlc gimp; do/);
 assert.match(script,/run_apt install "\$pkg"/);
 assert.doesNotMatch(script,/add-apt-repository|curl|--allow-unauthenticated/);
 assert.match(script,/dpkg-query/);
});
