import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {LINUX_PACKAGES,LINUX_SOURCES,linuxCompatibility,buildLinuxScript} from '../data/linux-managers.mjs';
test('Linux alternate mappings reference existing catalog apps and upstream sources',()=>{
 for(const [manager,map] of Object.entries(LINUX_PACKAGES))for(const id of Object.keys(map)){
  assert.ok(linuxCompatibility(APPS,manager,[id]),manager+': '+id);
  assert.match(LINUX_SOURCES[manager][id],/^https:\/\//);
 }
});
test('unsupported and malicious selections fail closed',()=>{
 for(const manager of Object.keys(LINUX_PACKAGES))for(const ids of [[],['gimp','gimp'],['gimp','unknown'],['gimp;echo injected']])assert.throws(()=>buildLinuxScript(APPS,manager,ids));
 assert.throws(()=>buildLinuxScript(APPS,'constructor',['gimp']));
 assert.throws(()=>buildLinuxScript(APPS,'snap',['blender']));
});
test('scripts preserve repository and security policies',()=>{
 const dnf=buildLinuxScript(APPS,'dnf',['gimp']);
 const pacman=buildLinuxScript(APPS,'pacman',['gimp']);
 const snap=buildLinuxScript(APPS,'snap',['gimp']);
 assert.match(dnf,/run_root dnf install "\$pkg"/);
 assert.match(pacman,/run_root pacman -S --needed/);
 assert.match(pacman,/fully up to date/);
 assert.match(snap,/snap install "\$pkg" --channel=stable/);
 for(const script of [dnf,pacman,snap])assert.doesNotMatch(script,/--classic|--devmode|--nogpgcheck|--noconfirm|curl|pacman -Sy /);
});
