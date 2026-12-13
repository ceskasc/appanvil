import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {planSetup,generateSetup} from '../data/setup.mjs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
test('dry run returns only compatible mapped packages',()=>{
 const plan=planSetup(APPS,'linux',['gimp','vlc'],'apt');
 assert.equal(plan.manager,'apt');
 assert.deepEqual(plan.items.map(i=>i.packageId).sort(),['gimp','vlc']);
 assert.ok(plan.items.every(i=>new URL(i.source).protocol==='https:'));
 assert.throws(()=>planSetup(APPS,'windows',['git','chrome'],'scoop'));
 assert.throws(()=>planSetup(APPS,'linux',['gimp','gimp'],'apt'));
 assert.match(generateSetup(APPS,'linux',['gimp','vlc'],'apt'),/run_apt install/);
});
test('CLI dry run produces JSON without running package managers',()=>{
 const cli=fileURLToPath(new URL('../cli/appanvil.mjs',import.meta.url));
 const r=spawnSync(process.execPath,[cli,'plan','--platform','windows','--manager','scoop','git'],{encoding:'utf8',timeout:10000});
 assert.equal(r.status,0,r.stderr);assert.equal(JSON.parse(r.stdout).items[0].packageId,'main/git');
});
