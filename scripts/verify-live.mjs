import {readFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';
const meta=JSON.parse(await readFile(new URL('../dist/api/v1/build.json',import.meta.url),'utf8'));
const expected=JSON.parse(await readFile(new URL('../dist/api/v1/catalog.json',import.meta.url),'utf8'));
if(!meta.commit||meta.commit!==process.env.GITHUB_SHA)throw Error('Expected a CI build with commit provenance');
const base='https://ceskasc.github.io/appanvil/api/v1/';
async function read(name){
 const res=await fetch(base+name+'?commit='+meta.commit,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw Error('HTTP '+res.status);
 return res.json();
}
for(let attempt=1;attempt<=20;attempt++){
 try{
  const deployed=await read('build.json');
  if(deployed.commit!==meta.commit||deployed.version!==meta.version||deployed.appCount!==meta.appCount)throw Error('Deployment still differs from the candidate');
  const catalog=await read('catalog.json');
  if(JSON.stringify(catalog)!==JSON.stringify(expected))throw Error('Deployed catalog does not match build');
  console.log('Verified public version, commit and full catalog: '+meta.version+' '+meta.commit);process.exit(0);
 }catch(error){console.log('Verification attempt '+attempt+': '+error.message);}
 if(attempt<20)await delay(15000);
}
throw Error('Live deployment could not be verified; release blocked');
