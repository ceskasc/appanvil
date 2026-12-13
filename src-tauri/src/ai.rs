use serde_json::{json,Value};
use std::{collections::HashSet,io::Read,sync::atomic::{AtomicBool,Ordering},time::Duration};
use tauri_plugin_dialog::{DialogExt,MessageDialogButtons};
static BUSY:AtomicBool=AtomicBool::new(false);
struct Guard;
impl Drop for Guard{fn drop(&mut self){BUSY.store(false,Ordering::Release);}}
const CATALOG:&str=include_str!("../generated/ai-catalog.json");
fn valid_model(model:&str)->bool{
 !model.is_empty()&&model.len()<=100&&model.bytes().all(|b|b.is_ascii_alphanumeric()||b"-_.:".contains(&b))&&!model.to_ascii_lowercase().contains("cloud")
}
fn selection(value:Value,allowed:&HashSet<String>)->Result<Vec<String>,String>{
 let object=value.as_object().ok_or("Expected object")?;
 if object.len()!=1{return Err("Unexpected model fields".into());}
 let ids=object.get("ids").and_then(Value::as_array).ok_or("Expected IDs")?;
 if ids.is_empty()||ids.len()>12{return Err("Invalid selection size".into());}
 let mut seen=HashSet::new();let mut result=Vec::new();
 for id in ids{
  let id=id.as_str().ok_or("Invalid application ID")?;
  if !allowed.contains(id)||!seen.insert(id){return Err("Unknown, incompatible or duplicate ID".into());}
  result.push(id.to_string());
 }
 Ok(result)
}
pub fn suggest(app:tauri::AppHandle,platform:String,goal:String,model:String)->Result<Vec<String>,String>{
 if !["windows","macos","linux"].contains(&platform.as_str())||goal.trim().is_empty()||goal.chars().count()>500||!valid_model(&model){return Err("Invalid model or workspace goal".into());}
 if BUSY.swap(true,Ordering::AcqRel){return Err("A model request is already running".into());}
 let _guard=Guard;
 let message=format!("Send your workspace goal and compatible public catalog metadata to the Ollama service on this device (127.0.0.1:11434), using model {model}? Only select a trusted local model. A locally configured proxy may forward requests. No installation will run.");
 if !app.dialog().message(message).title("AppAnvil — Confirm AI request").buttons(MessageDialogButtons::OkCancel).blocking_show(){return Err("AI request cancelled".into());}
 let catalog:Value=serde_json::from_str(CATALOG).map_err(|_|"Catalog unavailable")?;
 let candidates=catalog.get(&platform).and_then(Value::as_array).ok_or("Invalid catalog platform")?;
 let allowed:HashSet<String>=candidates.iter().filter_map(|a|a.get("id").and_then(Value::as_str).map(str::to_string)).collect();
 let mut ids:Vec<_>=allowed.iter().cloned().collect();ids.sort();
 let body=json!({"model":model,"stream":false,"format":{"type":"object","additionalProperties":false,"required":["ids"],"properties":{"ids":{"type":"array","minItems":1,"maxItems":12,"items":{"type":"string","enum":ids}}}},"options":{"temperature":0.1,"num_predict":512},"messages":[{"role":"system","content":format!("Recommend 1 to 12 relevant applications from this catalog only. Return only JSON with ids. No commands, links or invented IDs. Catalog: {}",Value::Array(candidates.clone()))},{"role":"user","content":goal}]});
 let client=reqwest::blocking::Client::builder().no_proxy().redirect(reqwest::redirect::Policy::none()).timeout(Duration::from_secs(120)).build().map_err(|_|"Could not initialize local model connection")?;
 let response=client.post("http://127.0.0.1:11434/api/chat").json(&body).send().map_err(|_|"Local Ollama request failed")?;
 if !response.status().is_success(){return Err("Local model returned an error".into());}
 let mut bytes=Vec::new();response.take(65537).read_to_end(&mut bytes).map_err(|_|"Could not read model response")?;
 if bytes.len()>65536{return Err("Model response too large".into());}
 let envelope:Value=serde_json::from_slice(&bytes).map_err(|_|"Invalid model response")?;
 let content=envelope.pointer("/message/content").and_then(Value::as_str).ok_or("Missing model content")?;
 selection(serde_json::from_str(content).map_err(|_|"Invalid model selection")?,&allowed)
}
#[cfg(test)]
mod tests{
 use super::*;
 #[test]fn catalog_selection_only(){
  let allowed=HashSet::from(["git".to_string(),"vscode".to_string()]);
  assert_eq!(selection(json!({"ids":["git"]}),&allowed).unwrap(),vec!["git"]);
  for value in [json!({"ids":["unknown"]}),json!({"ids":["git","git"]}),json!({"ids":["git"],"command":"run"}),json!({"ids":[]})]{assert!(selection(value,&allowed).is_err());}
 }
 #[test]fn local_model_names_only(){assert!(valid_model("qwen3:4b"));assert!(!valid_model("https://example.org"));assert!(!valid_model("model-cloud"));}
}
