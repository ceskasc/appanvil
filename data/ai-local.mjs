import {DESKTOP_PLATFORMS,exportWorkspace,importWorkspace} from './workspace.mjs';
const ENDPOINT='http://127.0.0.1:11434/api/chat';
const MAX_RESPONSE=64*1024;
async function readBounded(response){
 if(!response.ok||!response.body)throw Error('Local model service returned an error');
 const reader=response.body.getReader();let length=0;const chunks=[];
 try{
  while(true){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>MAX_RESPONSE)throw Error('Model response too large');chunks.push(value);}
 }finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
 const bytes=new Uint8Array(length);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}
export async function suggestWithModel(apps,platform,goal,model,{request=fetch}={}){
 if(!DESKTOP_PLATFORMS.includes(platform))throw Error('Choose a desktop platform');
 if(typeof goal!=='string'||!goal.trim()||goal.length>500)throw Error('Use a goal of 1–500 characters');
 if(typeof model!=='string'||!/^[-a-zA-Z0-9_.:]{1,100}$/.test(model)||/cloud/i.test(model))throw Error('Specify an installed local Ollama model, not a cloud model');
 const candidates=apps.filter(a=>a[platform]).map(({id,name,description})=>({id,name,description}));
 const allowed=candidates.map(a=>a.id);
 const format={type:'object',additionalProperties:false,required:['ids'],properties:{ids:{type:'array',minItems:1,maxItems:12,items:{type:'string',enum:allowed}}}};
 const response=await request(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},redirect:'error',signal:AbortSignal.timeout(120000),body:JSON.stringify({model,stream:false,format,options:{temperature:0.1,num_predict:512},messages:[{role:'system',content:'Recommend 1 to 12 relevant applications only from this catalog. Return only JSON with ids. Do not provide commands, URLs, explanations or invent IDs. Catalog: '+JSON.stringify(candidates)},{role:'user',content:goal}]})});
 const envelope=await readBounded(response);
 if(typeof envelope.message?.content!=='string')throw Error('Invalid model response');
 const result=JSON.parse(envelope.message.content);
 if(!result||Object.keys(result).join(',')!=='ids'||!Array.isArray(result.ids)||result.ids.length>12)throw Error('Invalid model selection');
 return importWorkspace(apps,exportWorkspace(apps,platform,result.ids));
}
