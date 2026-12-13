import test from 'node:test';
import assert from 'node:assert/strict';
import {APPS} from '../data/catalog.mjs';
import {suggestWithModel} from '../data/ai-local.mjs';
const reply=content=>new Response(JSON.stringify({message:{content}}));
test('real-model adapter uses fixed loopback endpoint and strict catalog IDs',async()=>{
 const result=await suggestWithModel(APPS,'windows','I need coding tools','qwen3:4b',{request:async(url,options)=>{
  assert.equal(url,'http://127.0.0.1:11434/api/chat');assert.equal(options.redirect,'error');
  const body=JSON.parse(options.body);assert.equal(body.stream,false);assert.ok(body.format.properties.ids.items.enum.includes('git'));
  return reply('{"ids":["git","vscode"]}');
 }});
 assert.deepEqual(result,{platform:'windows',ids:['git','vscode']});
});
test('invalid model output cannot become a workspace',async()=>{
 for(const result of ['{"ids":["unknown"]}','{"ids":["git","git"]}','{"ids":["git"],"command":"shell"}','{"ids":["github-mobile"]}','{"ids":[]}'])await assert.rejects(suggestWithModel(APPS,'windows','coding','local',{request:async()=>reply(result)}));
 await assert.rejects(suggestWithModel(APPS,'windows','coding','remote-cloud',{request:async()=>{throw Error('must not call');}}));
});
test('model failures and oversized outputs fail closed',async()=>{
 await assert.rejects(suggestWithModel(APPS,'linux','coding','local',{request:async()=>new Response('failure',{status:503})}));
 await assert.rejects(suggestWithModel(APPS,'linux','coding','local',{request:async()=>new Response('x'.repeat(65537))}));
});
