#!/usr/bin/env node
import {parseArgs} from 'node:util';
import {open} from 'node:fs/promises';
import {APPS} from '../data/catalog.mjs';
import {PLATFORMS,filterApps} from '../data/model.mjs';
import {MANAGERS,packageDetails,refineCatalog} from '../data/explorer.mjs';
import {DESKTOP_PLATFORMS,PRESETS,presetIds,exportWorkspace,importWorkspace} from '../data/workspace.mjs';
import {suggestWithModel} from '../data/ai-local.mjs';
import {generateSetup,planSetup} from '../data/setup.mjs';

const HELP=`AppAnvil CLI — local-first workspace tools

Usage:
  npm run --silent cli -- search <query> [--platform <platform>] [--manager <manager>] [--json]
  npm run --silent cli -- info <app-id>
  npm run --silent cli -- profiles [--platform <desktop-platform>]
  npm run --silent cli -- workspace --platform <desktop-platform> [--profile <name> | <app-id> ...]
  npm run --silent cli -- validate <file.anvil>
  npm run --silent cli -- script --platform <desktop-platform> [--manager <manager>] <app-id> ...
  npm run --silent cli -- script --file <file.anvil> [--manager <manager>]
  npm run --silent cli -- plan --platform <desktop-platform> [--manager <manager>] <app-id> ...
  npm run --silent cli -- plan --file <file.anvil> [--manager <manager>]
  npm run --silent cli -- ai --platform <desktop-platform> --model <local-model> <goal>
  npm run --silent cli -- help

Desktop: windows, macos, linux. Search also supports android and ios.
Workspace and script write to stdout; redirect to a file if needed.
No command installs applications or executes generated scripts.`;

const options={platform:{type:'string'},manager:{type:'string'},profile:{type:'string'},file:{type:'string'},json:{type:'boolean'},model:{type:'string'}};
const fail=message=>{throw new Error(message);};
const output=value=>process.stdout.write(typeof value==='string'?value+'\n':JSON.stringify(value,null,2)+'\n');
function permit(values,keys){for(const k of Object.keys(values))if(!keys.includes(k))fail('Option --'+k+' is not valid for this command.');}
function platformOf(value,desktop=false){if(!(desktop?DESKTOP_PLATFORMS:PLATFORMS).includes(value))fail('Choose a supported '+(desktop?'desktop ':'')+'platform.');return value;}
function one(args){if(args.length!==1)fail('Expected exactly one argument.');return args[0];}
async function readWorkspace(path){
 const handle=await open(path,'r');
 try{
  const stat=await handle.stat();
  if(!stat.isFile()||stat.size>65536)fail('Workspace must be a regular file of at most 64 KiB.');
  const buffer=Buffer.alloc(65537);let offset=0;
  while(offset<buffer.length){const {bytesRead}=await handle.read(buffer,offset,buffer.length-offset,offset);if(!bytesRead)break;offset+=bytesRead;}
  if(offset>65536)fail('Workspace is too large.');
  return importWorkspace(APPS,new TextDecoder('utf-8',{fatal:true}).decode(buffer.subarray(0,offset)));
 }finally{await handle.close();}
}
function managerOf(value,platform){if(value!==undefined&&(!platform||!MANAGERS[platform].includes(value)))fail('Choose a manager supported by the selected platform.');return value;}
async function main(argv){
 const [command='help',...args]=argv;
 if(['help','--help','-h'].includes(command)){if(args.length)fail('Unexpected arguments.');output(HELP);return;}
 const {values,positionals}=parseArgs({args,options,allowPositionals:true,strict:true});
 switch(command){
  case 'search':{
   permit(values,['platform','manager','json']);
   const query=one(positionals);
   const platform=values.platform===undefined?undefined:platformOf(values.platform);
   managerOf(values.manager,platform);
   const matches=platform?filterApps(APPS,{platform,search:query}):APPS.filter(a=>PLATFORMS.some(p=>filterApps([a],{platform:p,search:query}).length));
   const rows=refineCatalog(matches,{platform,manager:values.manager,sort:'az'}).map(a=>({id:a.id,name:a.name,platforms:PLATFORMS.filter(p=>a[p])}));
   output(values.json?rows:rows.map(a=>a.id+'\t'+a.name+'\t'+a.platforms.join(', ')).join('\n')||'No matching applications.');return;
  }
  case 'info':{
   permit(values,[]);
   const app=APPS.find(a=>a.id===one(positionals));if(!app)fail('Unknown application ID.');
   output({id:app.id,name:app.name,description:app.description,packages:packageDetails(app)});return;
  }
  case 'profiles':{
   permit(values,['platform']);if(positionals.length)fail('Unexpected arguments.');
   const platform=values.platform===undefined?undefined:platformOf(values.platform,true);
   output(platform?Object.fromEntries(Object.keys(PRESETS).map(name=>[name,presetIds(APPS,platform,name)])):Object.keys(PRESETS));return;
  }
  case 'workspace':{
   permit(values,['platform','profile']);const platform=platformOf(values.platform,true);
   if(values.profile!==undefined&&positionals.length)fail('Use either a profile or application IDs.');
   const ids=values.profile===undefined?positionals:presetIds(APPS,platform,values.profile);
   process.stdout.write(exportWorkspace(APPS,platform,ids));return;
  }
  case 'ai':{
   permit(values,['platform','model']);
   const platform=platformOf(values.platform,true);
   const result=await suggestWithModel(APPS,platform,one(positionals),values.model);
   process.stdout.write(exportWorkspace(APPS,platform,result.ids));return;
  }
  case 'validate':{
   permit(values,[]);const workspace=await readWorkspace(one(positionals));output(workspace);return;
  }
  case 'plan':
  case 'script':{
   permit(values,['platform','manager','file']);let workspace;
   if(values.file!==undefined){if(values.platform!==undefined||positionals.length)fail('Use a file or explicit platform and IDs, not both.');workspace=await readWorkspace(values.file);}
   else workspace={platform:platformOf(values.platform,true),ids:positionals};
   managerOf(values.manager,workspace.platform);
   if(command==='plan'){output(planSetup(APPS,workspace.platform,workspace.ids,values.manager));return;}
   const script=generateSetup(APPS,workspace.platform,workspace.ids,values.manager);
   process.stdout.write((workspace.platform==='windows'?'\ufeff':'')+script);return;
  }
  default:fail('Unknown command: '+command+' (see help)');
 }
}
main(process.argv.slice(2)).catch(error=>{process.stderr.write('AppAnvil: '+error.message+'\n');process.exitCode=1;});
