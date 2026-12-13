import {APPS} from './data/catalog.mjs';
import {MANAGER_NAMES} from './data/explorer.mjs';
import {matchInventory} from './data/inventory.mjs';

const copy={
 tr:{title:'Güncelleme merkezi',desc:'Paket yöneticisinin bildirdiği güncellemeleri incele. Tarama paket kurmaz; sonuçlar önbelleğe bağlı olabilir.',manager:'Paket yöneticisi',scan:'Güncellemeleri kontrol et',busy:'Kontrol ediliyor…',error:'Güncelleme sorgusu başarısız. Paket yöneticisini ve kaynaklarını kontrol et.',empty:'Katalogla eşleşen güncelleme bulunmadı.',found:'Güncelleme bildirilen uygulama',none:'Bu cihazda desteklenen güncelleme sağlayıcısı bulunamadı.',checked:'Son başarılı kontrol'},
 en:{title:'Update center',desc:'Review updates reported by your package manager. Scanning does not install packages; results may depend on cached metadata.',manager:'Package manager',scan:'Check for updates',busy:'Checking…',error:'Update query failed. Check the package manager and its sources.',empty:'No catalog-matched updates reported.',found:'Applications with reported updates',none:'No supported update provider available on this device.',checked:'Last successful check'}
};

export async function initUpdates(){
 const invoke=window.__TAURI__?.core?.invoke;
 if(typeof invoke!=='function')return;
 const by=id=>document.getElementById(id);
 const panel=by('updatePanel'),select=by('updateManager'),button=by('updateScan'),status=by('updateStatus'),list=by('updateResults');
 let mode='',count=0,busy=false,checked=null;
 const render=()=>{
  const t=copy[document.documentElement.lang==='tr'?'tr':'en'];
  by('updateTitle').textContent=t.title;by('updateDescription').textContent=t.desc;
  by('updateLabel').textContent=t.manager;button.textContent=busy?t.busy:t.scan;
  status.textContent=mode==='found'?t.found+': '+count:mode?t[mode]:'';
  by('updateChecked').textContent=checked?t.checked+': '+checked.toLocaleString(document.documentElement.lang):'';
 };
 try{
  const providers=await invoke('update_managers');
  if(!Array.isArray(providers))throw Error('Invalid providers');
  const managers=[...new Set(providers.filter(m=>['homebrew','flatpak'].includes(m)))];
  select.replaceChildren(...managers.map(m=>new Option(MANAGER_NAMES[m],m)));
  panel.hidden=false;button.disabled=!managers.length;mode=managers.length?'':'none';render();
 }catch{return;}
 document.getElementById('languageButton').addEventListener('click',render);
 select.addEventListener('change',()=>{list.replaceChildren();mode='';checked=null;render();});
 button.addEventListener('click',async()=>{
  if(busy||!select.value)return;
  busy=true;button.disabled=true;select.disabled=true;mode='busy';checked=null;list.replaceChildren();render();
  try{
   const ids=await invoke('scan_updates',{manager:select.value});
   if(!Array.isArray(ids)||ids.some(id=>typeof id!=='string'))throw Error('Invalid update response');
   const apps=matchInventory(APPS,select.value,ids);
   count=apps.length;mode=count?'found':'empty';checked=new Date();
   list.replaceChildren(...apps.map(app=>{
    const li=document.createElement('li'),name=document.createElement('strong'),id=document.createElement('code');
    name.textContent=app.name;id.textContent=select.value==='flatpak'?app.linux:app.macos.kind+':'+app.macos.id;
    li.append(name,id);return li;
   }));
  }catch{mode='error';}
  finally{busy=false;button.disabled=false;select.disabled=false;render();}
 });
}
