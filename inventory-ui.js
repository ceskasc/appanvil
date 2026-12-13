import {APPS} from './data/catalog.mjs';
import {MANAGER_NAMES} from './data/explorer.mjs';
import {matchInventory} from './data/inventory.mjs';

const copy={
 tr:{title:'Yerel uygulama envanteri',desc:'Seçilen paket yöneticisinin kayıtlarını yalnızca bu cihazda incele. Tüm sistem uygulamalarını kapsamaz.',manager:'Paket yöneticisi',scan:'Kurulu uygulamaları tara',busy:'Taranıyor…',error:'Tarama başarısız. Paket yöneticisinin kurulu ve erişilebilir olduğunu doğrula.',empty:'Katalogda eşleşen kurulu paket bulunmadı.',found:'Katalogla eşleşen kurulu uygulamalar',none:'Bu işletim sistemi için tarama sağlayıcısı yok.'},
 en:{title:'Local app inventory',desc:'Read the selected package manager’s records on this device only. This is not a complete system inventory.',manager:'Package manager',scan:'Scan installed apps',busy:'Scanning…',error:'Scan failed. Verify that the package manager is installed and accessible.',empty:'No installed packages matched the catalog.',found:'Installed apps matching the catalog',none:'No inventory provider for this operating system.'}
};
export async function initInventory(){
 const invoke=window.__TAURI__?.core?.invoke;
 if(typeof invoke!=='function')return;
 const by=id=>document.getElementById(id);
 const panel=by('inventoryPanel'),select=by('inventoryManager'),button=by('inventoryScan'),status=by('inventoryStatus'),list=by('inventoryResults');
 let mode='',count=0,busy=false;
 function render(){
  const t=copy[document.documentElement.lang==='tr'?'tr':'en'];
  by('inventoryTitle').textContent=t.title;by('inventoryDescription').textContent=t.desc;by('inventoryLabel').textContent=t.manager;
  button.textContent=busy?t.busy:t.scan;
  status.textContent=mode==='found'?t.found+': '+count:mode?t[mode]:'';
 }
 panel.hidden=false;render();
 document.getElementById('languageButton').addEventListener('click',render);
 try{
  const managers=await invoke('inventory_managers');
  if(!Array.isArray(managers))throw Error('invalid response');
  select.replaceChildren(...managers.filter(m=>Object.hasOwn(MANAGER_NAMES,m)).map(m=>new Option(MANAGER_NAMES[m],m)));
  button.disabled=!select.options.length;mode=select.options.length?'':'none';render();
 }catch{mode='error';render();return;}
 button.addEventListener('click',async()=>{
  if(busy||!select.value)return;
  busy=true;mode='busy';button.disabled=true;select.disabled=true;list.replaceChildren();render();
  try{
   const ids=await invoke('scan_inventory',{manager:select.value});
   if(!Array.isArray(ids)||ids.some(id=>typeof id!=='string'))throw Error('invalid response');
   const apps=matchInventory(APPS,select.value,ids);
   count=apps.length;mode=count?'found':'empty';
   list.replaceChildren(...apps.map(app=>{const li=document.createElement('li');li.textContent=app.name;return li;}));
  }catch{mode='error';}
  finally{busy=false;button.disabled=false;select.disabled=false;render();}
 });
 select.addEventListener('change',()=>{list.replaceChildren();mode='';render();});
}
