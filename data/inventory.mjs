import {packageDetails} from './explorer.mjs';

export function matchInventory(apps,manager,ids){
 const installed=new Set(ids);
 return apps.filter(app=>packageDetails(app).some(row=>{
  if(row.manager!==manager)return false;
  const id=manager==='homebrew'?app.macos.kind+':'+row.id:manager==='chocolatey'?row.id.toLowerCase():row.id;
  return installed.has(id);
 }));
}
