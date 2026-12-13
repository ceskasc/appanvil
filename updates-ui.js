import {APPS} from './data/catalog.mjs';
import {MANAGER_NAMES} from './data/explorer.mjs';
import {matchInventory} from './data/inventory.mjs';

const copy={
 tr:{apply:'Seçilenleri güncelle (deneysel)',applying:'Güncelleme işlemi sürüyor…',applied:'İşlem sonuçları',completed:'Tamamlandı',failed:'Başarısız',cancelled:'İptal edildi',applyError:'Güncelleme isteği başarısız. Tekrar tarama yap.',title:'Güncelleme merkezi',desc:'Paket yöneticisinin bildirdiği güncellemeleri incele. Tarama paket kurmaz; sonuçlar önbelleğe bağlı olabilir.',manager:'Paket yöneticisi',scan:'Güncellemeleri kontrol et',busy:'Kontrol ediliyor…',error:'Güncelleme sorgusu başarısız. Paket yöneticisini ve kaynaklarını kontrol et.',empty:'Katalogla eşleşen güncelleme bulunmadı.',found:'Güncelleme bildirilen uygulama',none:'Bu cihazda desteklenen güncelleme sağlayıcısı bulunamadı.',checked:'Son başarılı kontrol'},
 en:{apply:'Update selected (experimental)',applying:'Update operation running…',applied:'Operation results',completed:'Completed',failed:'Failed',cancelled:'Cancelled',applyError:'Update request failed. Scan again.',title:'Update center',desc:'Review updates reported by your package manager. Scanning does not install packages; results may depend on cached metadata.',manager:'Package manager',scan:'Check for updates',busy:'Checking…',error:'Update query failed. Check the package manager and its sources.',empty:'No catalog-matched updates reported.',found:'Applications with reported updates',none:'No supported update provider available on this device.',checked:'Last successful check'}
};

export async function initUpdates(){
 const invoke=window.__TAURI__?.core?.invoke;
 if(typeof invoke!=='function')return;
 const by=id=>document.getElementById(id);
 const panel=by('updatePanel'),select=by('updateManager'),button=by('updateScan'),status=by('updateStatus'),list=by('updateResults');
 const apply=by('updateApply'),applyStatus=by('updateApplyStatus');
 let mode='',count=0,busy=false,checked=null;
 let candidates=[],selected=new Set();
 const resetSelection=()=>{candidates=[];selected.clear();applyStatus.textContent='';};
 const render=()=>{
  const t=copy[document.documentElement.lang==='tr'?'tr':'en'];
  by('updateTitle').textContent=t.title;by('updateDescription').textContent=t.desc;
  by('updateLabel').textContent=t.manager;button.textContent=busy?t.busy:t.scan;
  status.textContent=mode==='found'?t.found+': '+count:mode?t[mode]:'';
  apply.hidden=select.value!=='flatpak'||!candidates.length;
  apply.disabled=busy||!selected.size||selected.size>10;
  apply.textContent=busy?t.applying:t.apply+' ('+selected.size+'/10)';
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
 select.addEventListener('change',()=>{resetSelection();list.replaceChildren();mode='';checked=null;render();});
 button.addEventListener('click',async()=>{
  if(busy||!select.value)return;
  busy=true;button.disabled=true;select.disabled=true;mode='busy';checked=null;resetSelection();list.replaceChildren();render();
  try{
   const ids=await invoke('scan_updates',{manager:select.value});
   if(!Array.isArray(ids)||ids.some(id=>typeof id!=='string'))throw Error('Invalid update response');
   const apps=matchInventory(APPS,select.value,ids);
   count=apps.length;mode=count?'found':'empty';checked=new Date();
   candidates=select.value==='flatpak'?apps.map(app=>app.linux):[];
   list.replaceChildren(...apps.map(app=>{
    const li=document.createElement('li'),name=document.createElement('strong'),id=document.createElement('code');
    name.textContent=app.name;id.textContent=select.value==='flatpak'?app.linux:app.macos.kind+':'+app.macos.id;
    if(select.value==='flatpak'){
     const label=document.createElement('label'),input=document.createElement('input');
     input.type='checkbox';input.value=app.linux;input.setAttribute('aria-label',app.name);
     input.addEventListener('change',()=>{if(input.checked)selected.add(app.linux);else selected.delete(app.linux);render();});
     label.append(input,name);li.append(label,id);
    }else li.append(name,id);
    return li;
   }));
  }catch{mode='error';}
  finally{busy=false;button.disabled=false;select.disabled=false;render();}
 });
 apply.addEventListener('click',async()=>{
  if(busy||select.value!=='flatpak'||!selected.size||selected.size>10)return;
  const ids=candidates.filter(id=>selected.has(id));
  if(ids.length!==selected.size)return;
  busy=true;button.disabled=true;select.disabled=true;
  list.querySelectorAll('input').forEach(input=>input.disabled=true);render();
  const t=copy[document.documentElement.lang==='tr'?'tr':'en'];
  applyStatus.textContent=t.applying;
  try{
   const result=await invoke('update_flatpak',{ids});
   if(!Array.isArray(result)||result.length!==ids.length||!result.every((row,i)=>Array.isArray(row)&&row[0]===ids[i]&&['completed','failed','cancelled'].includes(row[1])))throw Error('Invalid result');
   applyStatus.textContent=t.applied+': '+result.map(([id,status])=>id+' — '+t[status]).join('; ');
  }catch{applyStatus.textContent=t.applyError;}
  finally{busy=false;button.disabled=false;select.disabled=false;candidates=[];selected.clear();checked=null;mode='';list.replaceChildren();render();}
 });
}
