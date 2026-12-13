import { APPS } from './data/catalog.mjs?v=4';
import { PLATFORMS, isMobilePlatform, detectPlatform, filterApps } from './data/model.mjs?v=2';

import { PRESETS, presetIds, exportWorkspace, importWorkspace } from './data/workspace.mjs';

import { aptCompatibility } from './data/apt.mjs';

import { windowsCompatibility } from './data/windows-managers.mjs';

import { linuxCompatibility } from './data/linux-managers.mjs';

import {MANAGERS,MANAGER_NAMES,packageDetails,refineCatalog} from './data/explorer.mjs';

import {generateSetup,planSetup} from './data/setup.mjs';

import {initInventory} from './inventory-ui.js';
import {initUpdates} from './updates-ui.js';
import {recommendWorkspace} from './data/recommend.mjs';
import {shareLink,readShare} from './data/share.mjs';
import {galleryEntries,submissionUrl} from './data/community.mjs';

let setupManager='flatpak';
let nativeManagers=[],nativeBusy=false;
const nativeHistory=[];
const COPY = {
  tr: {
    localAiNote:'İsteğe bağlı: güvenilir yerel Ollama modelini kullan. Yerel servis uzak bir sağlayıcıya yönlendirebilir.',localAiModel:'Yerel model adı',localAiRun:'AI önerisi oluştur',localAiBusy:'Model yanıtı bekleniyor…',localAiError:'Model önerisi alınamadı. Ollama ve model kurulumunu kontrol et.',
    communityTitle:'Topluluk çalışma ortamları',communityNote:'Editör onaylı örnek listeleri incele. Kendi çalışma ortamını GitHub üzerinden öner. Öneriler herkese açıktır.',communitySubmit:'Çalışma ortamı öner',communityReview:'Listeyi incele',
    shareWorkspace:'Bağlantı oluştur',shareNote:'Bağlantı platformu ve seçili uygulama kimliklerini içerir. Bağlantıyı gören herkes listeyi okuyabilir.',copyShare:'Bağlantıyı kopyala',sharedTitle:'Paylaşılan çalışma ortamı',sharedAccept:'Listeme ekle',sharedDismiss:'Vazgeç',sharedError:'Paylaşılan çalışma ortamı geçersiz.',sharedCopied:'Bağlantı kopyalandı.',
    recommendTitle:'Akıllı çalışma ortamı',recommendNote:'Amacını yaz; yerel, kural tabanlı öneriler oluştur. Yapay zekâ modeli kullanılmaz.',recommendLabel:'Çalışma amacın',recommendRun:'Öneri oluştur',recommendAdd:'Önerileri listeme ekle',recommendEmpty:'Eşleşme bulunamadı. Yazılım, oyun, tasarım veya ofis gibi kelimeler dene.',recommendFound:'Önerilen uygulamalar:',
    nativePending:'Bekliyor',nativeRunning:'Kuruluyor',nativeHistory:'Bu oturumun kurulum geçmişi',nativeClear:'Geçmişi temizle',nativeInstall:'Bu cihazda kur (deneysel)',nativeBusy:'Kurulum sürüyor. Pencereyi açık tut.',nativeDone:'Kurulum sonuçları:',nativeError:'Kurulum başlatılamadı veya tamamlanamadı.',nativeInstalled:'Kuruldu',nativeSkipped:'Zaten kurulu',nativeFailed:'Başarısız',nativeCancelled:'İptal edildi',
    queueTitle:'Kurulum planı',queueNote:'Sıradaki paketler. Bu önizleme kurulum başlatmaz.',
    previewSelect:'Uygulamalarını seç',previewReview:'Kurulum planını incele',previewRun:'Kendi cihazında çalıştır',browseApps:'Kataloğu keşfet',sourceCode:'Kaynak kodu ↗',statApps:'Uygulama',statPlatforms:'Platform',statManagers:'Paket yöneticisi',statProfiles:'Kurulum profili',
    sortTitle:'Sıralama',sortDefault:'Önerilen',allManagers:'Tüm kaynaklar',detailTitle:'Uygulama detayları',details:'Detaylar',detailSource:'Paket kaynağını aç',detailNote:'Katalog eşleştirmeleri güncel sürüm veya lisans garantisi değildir.',
    dnfIntro:'Fedora paketleri mevcut DNF kaynaklarından kurulur.',dnfSteps:['Fedora ve DNF kullandığını doğrula.','Terminal’de komutları inceleyip çalıştır.','Paket ve yönetici onaylarını değerlendir.'],pacmanIntro:'Arch Linux x86_64 paketleri. Kısmi sistem güncellemeleri desteklenmez.',pacmanSteps:['Önce sudo pacman -Syu ile sistemi tamamen güncelle.','Komutları incele ve Terminal’de çalıştır.','Güncel sistem onayını ve paket onaylarını değerlendir.'],snapIntro:'Snap önceden kurulu olmalı. Yalnızca stable kanalındaki normal kurulumlar desteklenir.',snapSteps:['Snap ve snapd’nin hazır olduğunu doğrula.','Komutları incele ve Terminal’de çalıştır.','Gerekli yönetici izinlerini değerlendir.'],
    scoopIntro:'Scoop önceden kurulu olmalı; gerekli Main ve Extras kaynaklarının resmî olduğundan emin ol. Topluluk paketleri kurulum betikleri çalıştırabilir.',chocolateyIntro:'Chocolatey CLI 2 veya sonrası önceden kurulu olmalı. Topluluk paketlerinin kurulum betiklerini ve izinlerini incele.',scoopSteps:['Scoop ve gerekli resmî kaynakları doğrula.','PowerShell’i normal kullanıcı olarak aç.','Komutları inceleyip çalıştır.'],chocolateySteps:['Chocolatey CLI 2 veya sonrasını doğrula.','Gerekli yönetici izinleriyle PowerShell’i aç.','Komutları ve paket onaylarını incele.'],windowsManagerNote:'Scoop ve Chocolatey seçenekleri yalnızca tüm seçilen uygulamalar destekleniyorsa etkinleşir.',
    managerTitle:'Paket yöneticisi',aptAvailable:'APT yalnızca Debian 13 için doğrulanmıştır. Mevcut paket kaynakların kullanılır.',aptUnavailable:'APT seçilen uygulamaların tamamını desteklemiyor. Flatpak kullanabilir veya seçimlerini değiştirebilirsin.',aptIntro:'Debian paketleri mevcut APT kaynaklarından kurulur. Yönetici yetkisi ve kurulum onayı gerekebilir.',aptSteps:['Debian 13 kullandığını ve APT’nin hazır olduğunu doğrula.','Komutları incele ve Terminal’de çalıştır.','Paket yöneticisinin istediği kurulum onaylarını değerlendir.'],
    gaming:'Oyun',design:'Tasarım',student:'Öğrenci',privacy:'Gizlilik',creator:'İçerik üretimi',workspaceTitle:'Çalışma ortamı',workspaceNote:'Listeni yedekle veya başka cihazdan içe aktar.',exportWorkspace:'.anvil indir',importWorkspace:'İçe aktar',workspaceSaved:'Çalışma ortamı indirildi.',workspaceImported:'Çalışma ortamı listene eklendi.',workspaceError:'Dosya geçersiz veya katalogla uyumsuz.',
    skip:'Uygulamalara geç',portfolio:'Portfolyo ↗',eyebrow:'CESKACAN / DİJİTAL ARAÇLAR',title:'Çalışma ortamın, senin kuralların.',
    introDesktop:'Uygulamalarını seç. Bilgisayarın için tek bir kurulum dosyası hazırla. Sade, hızlı ve sana göre.',
    introMobile:'Telefonuna uygun uygulamaları bul. Doğrudan resmî mağazadan aç, kolayca yükle.',
    catalogTitle:'Uygulama kataloğu',platform:'Platform',search:'Uygulama ara',searchPlaceholder:'Uygulama ara…',
    quick:'Hızlı seçim:',daily:'Günlük',work:'İş ve üretkenlik',developer:'Geliştirme',emptyTitle:'Bir eşleşme bulamadık.',emptyCopy:'Başka bir isim veya kategori deneyebilirsin.',resetFilters:'Filtreleri temizle',
    selectionTitle:'Kurulum listen',selectionEmpty:'Uygulamalara dokun, listeni oluşturmaya başla.',prepare:'Kurulumu hazırla',clearSelection:'Seçimi temizle',selectionNote:'Dosyan bu tarayıcıda oluşturulur.',viewSelection:'Seçimlerin',
    howEyebrow:'KÜÇÜK BİR ARAÇ, DAHA AZ UĞRAŞ.',howTitle:'Hepsi bu kadar.',faqTitle:'Nasıl çalışır, neyi bilmeliyim?',
    setupTitle:'Kurulumun hazır.',download:'Dosyayı indir ↓',copyCommands:'Komutları kopyala',showScript:'Komutları incele',close:'Kapat',remove:'Listeden kaldır',
    copySuccess:'Komutlar kopyalandı.',copyFallback:'Otomatik kopyalama kullanılamıyor. Açılan komutları seçip kopyalayabilirsin.',downloadStarted:'Kurulum dosyan indirildi.',presetApplied:'Hazır seçim listene eklendi.',lightTheme:'Açık temaya geç',darkTheme:'Koyu temaya geç',
    available:'uygulama',selected:'seçildi',categories:'Kategoriler',apps:'Uygulamalar',
    windowsNote:'Windows için WinGet ile toplu kurulum.',macosNote:'macOS için Homebrew ile toplu kurulum.',linuxNote:'Linux için Flathub uygulamaları.',androidNote:'Android için doğrudan Google Play bağlantıları.',iosNote:'iPhone ve iPad için doğrudan App Store bağlantıları.',
    dialogIntro:'Seçtiğin uygulamalar, platformunun paket yöneticisiyle sırayla kurulur. Mevcut kurulumlar atlanır; bir hata olursa sonuçta gösterilir.',
    windowsSteps:['Dosyanı indir veya komutları kopyala.','Windows Terminal’de PowerShell’i aç.','Komutları yapıştır. WinGet seçtiğin uygulamaları kuracak.'],
    macosSteps:['Homebrew kurulu olduğundan emin ol.','Komutları kopyalayıp Terminal’e yapıştır.','Alternatif: dosyayı indir ve bulunduğu klasörde bash appanvil-macos-setup.sh çalıştır.'],
    linuxSteps:['Flatpak kurulu olduğundan emin ol.','Komutları kopyalayıp Terminal’e yapıştır.','Alternatif: dosyayı indir ve bulunduğu klasörde bash appanvil-linux-setup.sh çalıştır.'],
    desktopHow:[['Seç','İşletim sistemine uygun uygulamaları listene ekle.'],['Hazırla','Komutları incele, kopyala veya dosyanı indir.'],['Kur','Terminal’de çalıştır; uygulamaların sırayla kurulsun.']],
    mobileHow:[['Bul','Telefonuna uygun uygulamalarda ara veya kategori seç.'],['Aç','Uygulamanın resmî mağaza sayfasına git.'],['Yükle','Yüklemeyi Google Play veya App Store’dan tamamla.']],
    faq:[['Kurulum dosyası ne yapar?','Windows’ta WinGet, macOS’ta Homebrew ve Linux’ta Flatpak komutları oluşturur. Paket yöneticisinin önceden kurulu olması gerekir. Bazı uygulamalar yönetici izni veya yeniden başlatma isteyebilir.'],['Telefonlarda nasıl çalışır?','Android ve iOS’ta uygulamalar kendi resmî mağazalarından yüklenir. Steam Mobile, masaüstü oyunlarını yükleyen bir araç değil; Steam’in mobil yardımcı uygulamasıdır.'],['Verilerim nerede?','Arama, seçimler ve dosya oluşturma bu tarayıcıda çalışır. Seçimlerin ve görünüm tercihin cihazında saklanır. Simgeler yerel olarak sunulur; markalar ilgili hak sahiplerine aittir.']],
    dialogNote:'Kurulum sürümleri, uygulamaların lisansları ve gerekli izinler paket kaynağına göre belirlenir. AppAnvil uygulama dosyalarını yeniden paketlemez.'
  },
  en: {
    localAiNote:'Optional: use a trusted local Ollama model. A local service may forward requests to a remote provider.',localAiModel:'Local model name',localAiRun:'Generate AI suggestions',localAiBusy:'Waiting for model response…',localAiError:'Model suggestion failed. Check Ollama and the model installation.',
    communityTitle:'Community workspaces',communityNote:'Explore curated workspaces and propose your own via GitHub. Submissions are public.',communitySubmit:'Submit a workspace',communityReview:'Review workspace',
    shareWorkspace:'Create share link',shareNote:'The link contains the platform and selected application IDs. Anyone with the link can read the selection.',copyShare:'Copy link',sharedTitle:'Shared workspace',sharedAccept:'Add to my selection',sharedDismiss:'Dismiss',sharedError:'Invalid shared workspace.',sharedCopied:'Link copied.',
    recommendTitle:'Smart workspace',recommendNote:'Describe your goal for local, rule-based suggestions. No AI model is used.',recommendLabel:'Your workspace goal',recommendRun:'Generate suggestions',recommendAdd:'Add suggestions to selection',recommendEmpty:'No match. Try coding, gaming, design or office.',recommendFound:'Recommended applications:',
    nativePending:'Pending',nativeRunning:'Installing',nativeHistory:'Installation history for this session',nativeClear:'Clear history',nativeInstall:'Install on this device (experimental)',nativeBusy:'Installation running. Keep this window open.',nativeDone:'Installation results:',nativeError:'Installation could not start or complete.',nativeInstalled:'Installed',nativeSkipped:'Already installed',nativeFailed:'Failed',nativeCancelled:'Cancelled',
    queueTitle:'Installation plan',queueNote:'Packages in the plan. This preview does not start installations.',
    previewSelect:'Select your apps',previewReview:'Review your setup plan',previewRun:'Run on your device',browseApps:'Explore catalog',sourceCode:'Source code ↗',statApps:'Applications',statPlatforms:'Platforms',statManagers:'Package managers',statProfiles:'Setup profiles',
    sortTitle:'Sort',sortDefault:'Recommended',allManagers:'All sources',detailTitle:'Application details',details:'Details',detailSource:'Open package source',detailNote:'Catalog mappings do not guarantee current versions or licensing.',
    dnfIntro:'Fedora packages use your existing DNF repositories.',dnfSteps:['Confirm you use Fedora with DNF.','Review and run the commands in Terminal.','Review package and administrator confirmations.'],pacmanIntro:'Arch Linux x86_64 packages. Partial system upgrades are unsupported.',pacmanSteps:['First fully update your system with sudo pacman -Syu.','Review and run the commands in Terminal.','Confirm your system is up to date and review package prompts.'],snapIntro:'Snap must already be installed. Only normal stable-channel installations are supported.',snapSteps:['Confirm Snap and snapd are ready.','Review and run the commands in Terminal.','Review required administrator permissions.'],
    scoopIntro:'Scoop must already be installed with the required official Main and Extras buckets. Community packages may execute installer scripts.',chocolateyIntro:'Chocolatey CLI 2 or newer must already be installed. Review community installer scripts and required permissions.',scoopSteps:['Verify Scoop and the required official buckets.','Open PowerShell as a normal user.','Review and run the commands.'],chocolateySteps:['Verify Chocolatey CLI 2 or newer.','Open PowerShell with the required administrator permissions.','Review the commands and package confirmations.'],windowsManagerNote:'Scoop and Chocolatey are enabled only when every selected app is supported.',
    managerTitle:'Package manager',aptAvailable:'APT mappings are verified for Debian 13 only. Your existing package sources are used.',aptUnavailable:'APT does not cover all selected apps. Use Flatpak or change your selection.',aptIntro:'Debian packages are installed from your existing APT sources. Administrator privileges and confirmation may be required.',aptSteps:['Confirm you use Debian 13 and have APT installed.','Review the commands and run them in Terminal.','Review any installation confirmations from the package manager.'],
    gaming:'Gaming',design:'Design',student:'Student',privacy:'Privacy',creator:'Content creation',workspaceTitle:'Workspace',workspaceNote:'Back up your selection or import it from another device.',exportWorkspace:'Export .anvil',importWorkspace:'Import',workspaceSaved:'Workspace downloaded.',workspaceImported:'Workspace merged into your selection.',workspaceError:'Invalid or incompatible workspace file.',
    skip:'Skip to apps',portfolio:'Portfolio ↗',eyebrow:'CESKACAN / DIGITAL TOOLS',title:'Your workspace. Your rules.',
    introDesktop:'Choose your apps. Prepare one setup file for your computer. Simple, quick and entirely yours.',
    introMobile:'Find apps for your phone. Open their official store pages and install with a tap.',
    catalogTitle:'Application catalog',platform:'Platform',search:'Search apps',searchPlaceholder:'Search apps…',quick:'Quick picks:',daily:'Everyday',work:'Work & productivity',developer:'Development',emptyTitle:'No matches this time.',emptyCopy:'Try another name or category.',resetFilters:'Clear filters',
    selectionTitle:'Your setup',selectionEmpty:'Pick an app to start building your list.',prepare:'Prepare setup',clearSelection:'Clear selection',selectionNote:'Your file is created in this browser.',viewSelection:'Your selection',
    howEyebrow:'A LITTLE TOOL. LESS BUSYWORK.',howTitle:'That’s all it takes.',faqTitle:'How does it work?',setupTitle:'Your setup is ready.',download:'Download file ↓',copyCommands:'Copy commands',showScript:'Inspect commands',close:'Close',remove:'Remove from selection',
    copySuccess:'Commands copied.',copyFallback:'Automatic copying is unavailable. Select and copy the commands shown below.',downloadStarted:'Your setup file was downloaded.',presetApplied:'Quick picks added to your list.',lightTheme:'Use light theme',darkTheme:'Use dark theme',
    available:'apps',selected:'selected',categories:'Categories',apps:'Apps',windowsNote:'Batch setup for Windows with WinGet.',macosNote:'Batch setup for macOS with Homebrew.',linuxNote:'Flathub apps for Linux.',androidNote:'Direct Google Play links for Android.',iosNote:'Direct App Store links for iPhone and iPad.',
    dialogIntro:'Your platform’s package manager installs the selected apps in order. Existing installations are skipped; failures are included in the final summary.',
    windowsSteps:['Download your file or copy the commands.','Open PowerShell in Windows Terminal.','Paste the commands. WinGet will install your selected apps.'],
    macosSteps:['Make sure Homebrew is installed.','Copy the commands and paste them into Terminal.','Or download the file and run bash appanvil-macos-setup.sh from its folder.'],
    linuxSteps:['Make sure Flatpak is installed.','Copy the commands and paste them into Terminal.','Or download the file and run bash appanvil-linux-setup.sh from its folder.'],
    desktopHow:[['Choose','Add apps available for your operating system.'],['Prepare','Inspect, copy or download your setup commands.'],['Install','Run them in Terminal. Your apps install in order.']],
    mobileHow:[['Find','Search or browse apps available for your phone.'],['Open','Visit the application’s official store listing.'],['Install','Complete installation in Google Play or the App Store.']],
    faq:[['What does the setup file do?','It creates WinGet commands for Windows, Homebrew commands for macOS and Flatpak commands for Linux. The package manager must already be installed. Some apps may require administrator approval or a restart.'],['What happens on a phone?','Android and iOS apps are installed through their official stores. Steam Mobile is Steam’s companion app; it does not install desktop games on your phone.'],['Where is my data?','Search, selection and file generation run in this browser. Your selection and appearance preferences stay on your device. Icons are self-hosted; trademarks belong to their respective owners.']],
    dialogNote:'App versions, licenses and required permissions are determined by the package source. AppAnvil does not repackage application installers.'
  }
};
const CATEGORIES = {all:['Tümü','All'],browsers:['Tarayıcı','Browsers'],utilities:['Araçlar','Utilities'],media:['Medya','Media'],communication:['İletişim','Communication'],developer:['Geliştirme','Development'],productivity:['Üretkenlik','Productivity'],gaming:['Oyun','Gaming'],internet:['İnternet','Internet'],design:['Tasarım','Design'],security:['Güvenlik','Security'],cloud:['Bulut','Cloud'],education:['Eğitim','Education']};
const PLATFORM_NAMES = {windows:'Windows',macos:'macOS',linux:'Linux',android:'Android',ios:'iOS'};
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
let saved = {};
try { const parsed=JSON.parse(localStorage.getItem('appanvil-v2') || '{}');saved=parsed && typeof parsed==='object'?parsed:{}; } catch (_) {}
const state = {
  locale:['tr','en'].includes(params.get('lang')) ? params.get('lang') : (['tr','en'].includes(saved.locale) ? saved.locale : (/^tr\b/i.test(navigator.language)?'tr':'en')),
  platform:PLATFORMS.includes(params.get('platform')) ? params.get('platform') : (PLATFORMS.includes(saved.platform) ? saved.platform : detectPlatform(navigator.userAgent,navigator.platform,navigator.maxTouchPoints)),
  category:'all',search:'',manager:'all',sort:'default',selected:Object.fromEntries(['windows','macos','linux'].map(platform=>[platform,new Set((Array.isArray(saved.selected?.[platform])?saved.selected[platform]:[]).filter(id=>APPS.some(app=>app.id===id&&app[platform])))]))
};
let toastTimer;
let dialogTrigger;
let detailsTrigger;
const t = key => COPY[state.locale][key];
const escape = value => String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const mobile = () => isMobilePlatform(state.platform);
const chosen = () => APPS.filter(app=>state.selected[state.platform]?.has(app.id) && app[state.platform]);

function save() {
  try { localStorage.setItem('appanvil-v2',JSON.stringify({locale:state.locale,platform:state.platform,selected:Object.fromEntries(Object.entries(state.selected).map(([platform,set])=>[platform,[...set]]))})); } catch (_) {}
}
function toast(message) {
  $('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3200);
}
function updateThemeLabel() {
  const dark=document.documentElement.dataset.theme==='dark';
  $('themeButton').setAttribute('aria-label',t(dark?'lightTheme':'darkTheme'));
  $('themeButton').setAttribute('aria-pressed',String(dark));
}
function renderCopy() {
  renderCommunity();
  document.documentElement.lang=state.locale;
  document.querySelectorAll('[data-i18n]').forEach(node=>node.textContent=t(node.dataset.i18n));
  document.title=state.locale==='tr'?'AppAnvil — Seç. Kur. Başla. | Ceskacan':'AppAnvil — Pick. Install. Begin. | Ceskacan';
  $('languageButton').textContent=state.locale==='tr'?'EN':'TR';
  $('languageButton').setAttribute('aria-label',state.locale==='tr'?'Switch to English':'Türkçeye geç');
  $('closeDialog').setAttribute('aria-label',t('close'));$('closeDetails').setAttribute('aria-label',t('close'));$('closeShare').setAttribute('aria-label',t('close'));
  $('searchInput').placeholder=t('searchPlaceholder');
  $('introCopy').textContent=t(mobile()?'introMobile':'introDesktop');
  $('platformNote').textContent=t(state.platform+'Note');
  $('catalogPanel').setAttribute('aria-label',t('apps'));
  $('categoryTabs').setAttribute('aria-label',t('categories'));
  $('howSteps').innerHTML=t(mobile()?'mobileHow':'desktopHow').map(([title,copy],index)=>`<li><span>0${index+1}</span><h3>${escape(title)}</h3><p>${escape(copy)}</p></li>`).join('');
  $('faqBody').innerHTML=t('faq').map(([title,copy])=>`<div><h3>${escape(title)}</h3><p>${escape(copy)}</p></div>`).join('');
  $('studioAppCount').textContent=APPS.length;$('studioPlatformCount').textContent=PLATFORMS.length;$('studioManagerCount').textContent=['windows','macos','linux'].reduce((n,p)=>n+MANAGERS[p].length,0);$('studioPresetCount').textContent=Object.keys(PRESETS).length;
  updateThemeLabel();
}
function renderCategories() {
  const categories=['all',...new Set(APPS.filter(app=>app[state.platform]).map(app=>app.category))];
  if(!categories.includes(state.category))state.category='all';
  $('categoryTabs').innerHTML=categories.map(category=>`<button class="category-button" type="button" data-category="${category}" aria-pressed="${state.category===category}">${CATEGORIES[category][state.locale==='tr'?0:1]}</button>`).join('');
}
function appName(app) { return mobile() && app.mobileName ? app.mobileName : app.name; }
function renderExplorer(){const managers=MANAGERS[state.platform];if(state.manager!=='all'&&!managers.includes(state.manager))state.manager='all';$('catalogManager').replaceChildren(new Option(t('allManagers'),'all'),...managers.map(m=>new Option(MANAGER_NAMES[m],m)));$('catalogManager').value=state.manager;$('catalogSort').value=state.sort;}
function renderCatalog() {
  renderExplorer();
  const list=refineCatalog(filterApps(APPS,state),state);
  const store=state.platform==='android'?'Google Play':'App Store';
  $('catalog').innerHTML=list.map(app=>{
    const name=appName(app);
    const description=(mobile() && app.mobileDescription ? app.mobileDescription : app.description)[state.locale];
    const content=`<img class="app-icon" src="./${app.icon}" width="40" height="40" alt="" decoding="async" loading="lazy"><div class="app-copy"><h3>${escape(name)}</h3><p>${escape(description)}</p></div>`;
    const detailButton=`<button class="detail-button" type="button" data-details="${app.id}" aria-label="${escape(name+' · '+t('details'))}">${escape(t('details'))} ↗</button>`;
    if(mobile()) return `<article class="app-card"><a href="${escape(app[state.platform])}" target="_blank" rel="noopener noreferrer" aria-label="${escape(name)} · ${store}">${content}<span class="store-cta">${store}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"/></svg></span></a>${detailButton}</article>`;
    const checked=state.selected[state.platform].has(app.id);
    return `<article class="app-card${checked?' is-selected':''}"><label for="app-${app.id}">${content}<input type="checkbox" id="app-${app.id}" data-app="${app.id}" aria-label="${escape(app.name)}"${checked?' checked':''}></label>${detailButton}</article>`;
  }).join('');
  $('emptyState').hidden=list.length!==0;
  $('resultCount').textContent=list.length+' '+t('available');
}
function renderSelection() {
  const apps=chosen();
  $('selectionCount').textContent=apps.length;
  $('mobileCount').textContent=apps.length;
  $('selectionPlatform').textContent=PLATFORM_NAMES[state.platform];
  $('selectionEmpty').hidden=apps.length>0;
  $('selectionList').innerHTML=apps.map(app=>`<li><img src="./${app.icon}" width="23" height="23" alt=""><span>${escape(app.name)}</span><button class="remove-app" type="button" data-remove="${app.id}" aria-label="${escape(app.name+' · '+t('remove'))}">×</button></li>`).join('');
  $('prepareButton').disabled=apps.length===0;
  $('clearButton').disabled=apps.length===0;
  $('exportWorkspace').disabled=apps.length===0 || mobile();$('shareWorkspace').disabled=apps.length===0||mobile();
  $('selectionPanel').hidden=mobile();
  $('mobileTray').hidden=mobile() || apps.length===0;
  $('quickPicks').hidden=mobile();$('recommendPanel').hidden=mobile();
  $('workspaceGrid').classList.toggle('is-mobile',mobile());
  document.body.classList.toggle('has-tray',!mobile() && apps.length>0);
}
function updatePlatform() {
  clearRecommendations();
  document.documentElement.dataset.platform=state.platform;
  $('platformSelect').value=state.platform;
  document.querySelectorAll('.platform-button').forEach(button=>{
    const active=button.dataset.platform===state.platform;
    button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;
  });
  renderCopy();renderCategories();renderCatalog();renderSelection();save();
}
function toggleSelection(id,checked) {
  if(mobile() || !APPS.some(app=>app.id===id && app[state.platform]))return;
  const set=state.selected[state.platform];
  checked?set.add(id):set.delete(id);
  const input=$('app-'+id);
  if(input){input.checked=checked;input.closest('.app-card').classList.toggle('is-selected',checked);}
  renderSelection();save();
}
function currentScript(){return generateSetup(APPS,state.platform,chosen().map(app=>app.id),state.platform==='macos'?'homebrew':setupManager);}
function populateDialog() {
  const apps=chosen();
  const linux=state.platform==='linux',windows=state.platform==='windows';
  const ids=apps.map(app=>app.id);
  const compatible=linux&&aptCompatibility(APPS,ids);
  const options=windows?[['winget','WinGet',true],['scoop','Scoop',windowsCompatibility(APPS,'scoop',ids)],['chocolatey','Chocolatey',windowsCompatibility(APPS,'chocolatey',ids)]]:[['flatpak','Flatpak',true],['apt','APT (Debian 13)',compatible],['dnf','DNF (Fedora)',linuxCompatibility(APPS,'dnf',ids)],['pacman','Pacman (Arch x86_64)',linuxCompatibility(APPS,'pacman',ids)],['snap','Snap',linuxCompatibility(APPS,'snap',ids)]];
  if(!options.some(([value,,ok])=>value===setupManager&&ok))setupManager=options[0][0];
  $('packageManager').hidden=!(linux||windows);
  $('managerSelect').replaceChildren(...options.map(([value,label,ok])=>{const option=new Option(label,value);option.disabled=!ok;return option;}));
  $('managerSelect').value=setupManager;
  $('managerNote').textContent=windows?t('windowsManagerNote'):t(compatible?'aptAvailable':'aptUnavailable');
  const alternate=['apt','scoop','chocolatey','dnf','pacman','snap'].includes(setupManager);
  $('setupPlatform').textContent=PLATFORM_NAMES[state.platform]+' / '+apps.length+' '+t('available');
  $('setupIntro').textContent=t(alternate?setupManager+'Intro':'dialogIntro');
  $('setupSummary').innerHTML=apps.map(app=>`<img src="./${app.icon}" width="30" height="30" alt="${escape(app.name)}" title="${escape(app.name)}">`).join('');
  $('setupSteps').innerHTML=t(alternate?setupManager+'Steps':state.platform+'Steps').map(step=>'<li>'+escape(step)+'</li>').join('');
  const plan=planSetup(APPS,state.platform,ids,state.platform==='macos'?'homebrew':setupManager);
  $('queueItems').replaceChildren(...plan.items.map(item=>{
    const li=document.createElement('li'),name=document.createElement('strong'),pkg=document.createElement('code');
    name.textContent=item.name;pkg.textContent=item.packageId;li.append(name,pkg);return li;
  }));
  $('nativeInstallPanel').hidden=!(nativeManagers.includes(plan.manager)&&ids.length<=10);
  $('nativeInstall').disabled=nativeBusy;
  renderNativeHistory();
  $('scriptPreview').textContent=currentScript();
  $('dialogNote').textContent=t('dialogNote');
}
function openSetup(trigger) {
  if(mobile() || !chosen().length)return;
  $('nativeInstallStatus').textContent='';$('nativeInstallResults').replaceChildren();setupManager=state.platform==='windows'?'winget':'flatpak';dialogTrigger=trigger;populateDialog();$('setupDialog').showModal();
}
function resetFilters() {state.search='';state.category='all';state.manager='all';state.sort='default';$('searchInput').value='';renderCategories();renderCatalog();}

let suggestedIds=[],recommendEpoch=0,aiBusy=false;
function clearRecommendations(){
 recommendEpoch++;suggestedIds=[];$('recommendResults').replaceChildren();$('recommendStatus').textContent='';$('recommendApply').hidden=true;
}
$('recommendQuery').addEventListener('input',clearRecommendations);
$('recommendButton').addEventListener('click',()=>{
 clearRecommendations();if(mobile())return;
 const result=recommendWorkspace(APPS,state.platform,$('recommendQuery').value);
 suggestedIds=result.ids;
 $('recommendStatus').textContent=suggestedIds.length?t('recommendFound')+' '+suggestedIds.length:t('recommendEmpty');
 $('recommendResults').replaceChildren(...suggestedIds.map(id=>{
  const li=document.createElement('li');li.textContent=APPS.find(a=>a.id===id).name;return li;
 }));
 $('recommendApply').hidden=!suggestedIds.length;
});
$('localAiModel').addEventListener('input',clearRecommendations);
$('localAiRun').addEventListener('click',async()=>{
 if(mobile()||aiBusy||typeof nativeInvoke!=='function')return;
 clearRecommendations();
 const goal=$('recommendQuery').value,model=$('localAiModel').value.trim(),platform=state.platform,epoch=recommendEpoch;
 if(!goal.trim()||!model){$('recommendStatus').textContent=t('localAiError');return;}
 aiBusy=true;$('localAiRun').disabled=true;$('recommendStatus').textContent=t('localAiBusy');
 try{
  const ids=await nativeInvoke('suggest_local_ai',{platform,goal,model});
  if(epoch!==recommendEpoch||state.platform!==platform)return;
  if(!Array.isArray(ids)||ids.length>12)throw Error('Invalid model response');
  suggestedIds=importWorkspace(APPS,exportWorkspace(APPS,platform,ids)).ids;
  $('recommendResults').replaceChildren(...suggestedIds.map(id=>{const li=document.createElement('li');li.textContent=APPS.find(a=>a.id===id).name;return li;}));
  $('recommendStatus').textContent=t('recommendFound')+' '+suggestedIds.length;$('recommendApply').hidden=false;
 }catch{if(epoch===recommendEpoch)$('recommendStatus').textContent=t('localAiError');}
 finally{aiBusy=false;$('localAiRun').disabled=false;}
});
$('recommendApply').addEventListener('click',()=>{
 if(mobile())return;
 for(const id of suggestedIds)if(APPS.some(a=>a.id===id&&a[state.platform]))state.selected[state.platform].add(id);
 clearRecommendations();resetFilters();renderSelection();save();
});
$('catalogManager').addEventListener('change',event=>{state.manager=event.target.value;renderCatalog();});
$('catalogSort').addEventListener('change',event=>{state.sort=event.target.value;renderCatalog();});
$('catalog').addEventListener('click',event=>{
 const button=event.target.closest('[data-details]');if(!button)return;
 const app=APPS.find(a=>a.id===button.dataset.details);if(!app)return;
 detailsTrigger=button;$('detailName').textContent=app.name;$('detailDescription').textContent=app.description[state.locale];
 $('detailPackages').replaceChildren(...packageDetails(app).map(row=>{
  const div=document.createElement('div');div.className='detail-package';
  const title=document.createElement('strong');title.textContent=PLATFORM_NAMES[row.platform]+' · '+MANAGER_NAMES[row.manager];
  const code=document.createElement('code');code.textContent=row.id;
  const link=document.createElement('a');link.href=row.source;link.target='_blank';link.rel='noopener noreferrer';link.textContent=t('detailSource')+' ↗';
  div.append(title,code,link);return div;
 }));
 $('appDetails').showModal();
});
$('closeDetails').addEventListener('click',()=>$('appDetails').close());
$('appDetails').addEventListener('close',()=>detailsTrigger?.focus());
$('searchInput').addEventListener('input',event=>{state.search=event.target.value;renderCatalog();});
$('categoryTabs').addEventListener('click',event=>{const button=event.target.closest('[data-category]');if(!button)return;state.category=button.dataset.category;renderCategories();renderCatalog();});
$('catalog').addEventListener('change',event=>{if(event.target.matches('[data-app]'))toggleSelection(event.target.dataset.app,event.target.checked);});
$('selectionList').addEventListener('click',event=>{const button=event.target.closest('[data-remove]');if(button)toggleSelection(button.dataset.remove,false);});
$('resetFilters').addEventListener('click',resetFilters);
$('platformSelect').addEventListener('change',event=>{state.platform=event.target.value;updatePlatform();});
document.querySelectorAll('.platform-button').forEach(button=>{
  button.addEventListener('click',()=>{state.platform=button.dataset.platform;updatePlatform();});
  button.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();let index=PLATFORMS.indexOf(state.platform);
    index=event.key==='Home'?0:event.key==='End'?PLATFORMS.length-1:(index+(event.key==='ArrowRight'?1:-1)+PLATFORMS.length)%PLATFORMS.length;
    state.platform=PLATFORMS[index];updatePlatform();document.querySelector(`[data-platform="${state.platform}"]`).focus();
  });
});
$('quickPicks').addEventListener('click',event=>{
  const button=event.target.closest('[data-preset]');if(!button || mobile())return;
  for(const id of presetIds(APPS,state.platform,button.dataset.preset))state.selected[state.platform].add(id);
  resetFilters();renderSelection();save();toast(t('presetApplied'));
});
let pendingShare=null,shareTrigger=null;
function renderCommunity(){
 const rows=galleryEntries(APPS);
 $('communityEntries').replaceChildren(...rows.map(row=>{
  const article=document.createElement('article'),title=document.createElement('h3'),desc=document.createElement('p'),meta=document.createElement('small'),button=document.createElement('button');
  title.textContent=row.title[state.locale];desc.textContent=row.description[state.locale];meta.textContent=PLATFORM_NAMES[row.platform]+' · '+row.ids.length+' · '+row.author;
  button.type='button';button.className='button-outline';button.textContent=t('communityReview');
  button.addEventListener('click',()=>{const url=new URL(location.href);url.hash=new URL(row.link).hash;history.replaceState(null,'',url.href);previewShare();$('sharedPreview').scrollIntoView({block:'nearest'});$('sharedAccept').focus();});
  article.append(meta,title,desc,button);return article;
 }));
 $('communitySubmit').href=submissionUrl();
}
function dismissShare(){
 pendingShare=null;$('sharedPreview').hidden=true;$('sharedApps').replaceChildren();
 const url=new URL(location.href);if(url.hash.startsWith('#workspace=')){url.hash='';history.replaceState(null,'',url.href);}
}
function previewShare(){
 if(!location.hash.startsWith('#workspace='))return;
 try{
  pendingShare=readShare(APPS,location.hash);
  $('sharedDescription').textContent=PLATFORM_NAMES[pendingShare.platform]+' · '+pendingShare.ids.length;
  $('sharedApps').replaceChildren(...pendingShare.ids.map(id=>{const li=document.createElement('li');li.textContent=APPS.find(a=>a.id===id).name;return li;}));
  $('sharedPreview').hidden=false;
 }catch{dismissShare();toast(t('sharedError'));}
}
$('shareWorkspace').addEventListener('click',()=>{
 if(mobile()||!chosen().length)return;
 try{$('shareUrl').value=shareLink(APPS,state.platform,chosen().map(a=>a.id));shareTrigger=document.activeElement;$('shareDialog').showModal();}
 catch{toast(t('sharedError'));}
});
$('closeShare').addEventListener('click',()=>$('shareDialog').close());
$('shareDialog').addEventListener('close',()=>shareTrigger?.focus());
$('copyShare').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText($('shareUrl').value);toast(t('sharedCopied'));}
 catch{$('shareUrl').focus();$('shareUrl').select();}
});
$('sharedAccept').addEventListener('click',()=>{
 if(!pendingShare)return;
 for(const id of pendingShare.ids)state.selected[pendingShare.platform].add(id);
 state.platform=pendingShare.platform;dismissShare();resetFilters();updatePlatform();toast(t('workspaceImported'));
});
$('sharedDismiss').addEventListener('click',dismissShare);
$('exportWorkspace').addEventListener('click',()=>{
  if(mobile() || !chosen().length)return;
  const json=exportWorkspace(APPS,state.platform,chosen().map(app=>app.id));
  const url=URL.createObjectURL(new Blob([json],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download='appanvil-'+state.platform+'.anvil';
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  toast(t('workspaceSaved'));
});
$('importWorkspace').addEventListener('click',()=>$('workspaceFile').click());
$('workspaceFile').addEventListener('change',async event=>{
  const file=event.target.files?.[0];event.target.value='';
  if(!file)return;
  try {
    if(file.size>65536)throw new Error('File too large');
    const workspace=importWorkspace(APPS,await file.text());
    for(const id of workspace.ids)state.selected[workspace.platform].add(id);
    state.platform=workspace.platform;state.category='all';state.search='';$('searchInput').value='';
    updatePlatform();toast(t('workspaceImported'));
  } catch (_) {toast(t('workspaceError'));}
});
$('clearButton').addEventListener('click',()=>{state.selected[state.platform].clear();renderCatalog();renderSelection();save();});
$('prepareButton').addEventListener('click',event=>openSetup(event.currentTarget));
$('mobilePrepare').addEventListener('click',event=>openSetup(event.currentTarget));
$('viewSelectionButton').addEventListener('click',()=>$('selectionPanel').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
$('closeDialog').addEventListener('click',()=>$('setupDialog').close());
$('setupDialog').addEventListener('click',event=>{if(nativeBusy||event.target!==$('setupDialog'))return;const box=event.target.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)event.target.close();});
$('setupDialog').addEventListener('close',()=>dialogTrigger?.focus());
$('managerSelect').addEventListener('change',event=>{setupManager=event.target.value;$('nativeInstallStatus').textContent='';$('nativeInstallResults').replaceChildren();populateDialog();});
const nativeInvoke=window.__TAURI__?.core?.invoke;
$('localAiControls').hidden=typeof nativeInvoke!=='function';
const nativeLabels={installed:'nativeInstalled','already-installed':'nativeSkipped',failed:'nativeFailed',cancelled:'nativeCancelled',pending:'nativePending',running:'nativeRunning'};
function renderNativeRows(items,rows){
 const byId=new Map(items.map(item=>[item.packageId,item.name]));
 $('nativeInstallResults').replaceChildren(...rows.filter(row=>Array.isArray(row)&&byId.has(row[0])).map(([id,status])=>{
  const li=document.createElement('li');li.textContent=byId.get(id)+': '+t(Object.hasOwn(nativeLabels,status)?nativeLabels[status]:'nativeFailed');return li;
 }));
}
function renderNativeHistory(){
 $('nativeHistory').hidden=!nativeHistory.length;
 $('nativeHistoryList').replaceChildren(...nativeHistory.map(entry=>{
  const li=document.createElement('li');li.textContent=new Date(entry.at).toLocaleString(state.locale)+' · '+entry.name+': '+t(nativeLabels[entry.status]||'nativeFailed');return li;
 }));
}
$('nativeClear').addEventListener('click',()=>{nativeHistory.length=0;renderNativeHistory();});

if(typeof nativeInvoke==='function')void nativeInvoke('native_install_managers').then(value=>{
 nativeManagers=Array.isArray(value)?value.filter(m=>['flatpak','winget','homebrew'].includes(m)):[];
 if($('setupDialog').open)populateDialog();
}).catch(()=>{});
$('nativeInstall').addEventListener('click',async()=>{
 if(nativeBusy||mobile())return;
 const plan=planSetup(APPS,state.platform,chosen().map(a=>a.id),state.platform==='macos'?'homebrew':setupManager);
 if(!nativeManagers.includes(plan.manager))return;
 if(plan.manager==='homebrew')plan.items=plan.items.map(item=>({...item,packageId:APPS.find(a=>a.id===item.appId).macos.kind+':'+item.packageId}));
 if(plan.items.length>10)return;
 nativeBusy=true;
 $('nativeInstall').disabled=true;$('managerSelect').disabled=true;$('closeDialog').disabled=true;
 $('nativeInstallStatus').textContent=t('nativeBusy');$('nativeInstallResults').replaceChildren();
 const ids=plan.items.map(i=>i.packageId);
 renderNativeRows(plan.items,ids.map(id=>[id,'pending']));
 let polling=false,finished=false;
 const timer=setInterval(async()=>{
  if(polling||finished)return;polling=true;
  try{
   const [active,rows]=await nativeInvoke('install_progress');
   if(!finished&&active&&Array.isArray(rows)&&rows.length===ids.length&&rows.every((row,i)=>Array.isArray(row)&&row[0]===ids[i]))renderNativeRows(plan.items,rows);
  }catch{}finally{polling=false;}
 },600);
 try{
  const result=await nativeInvoke('install_packages',{manager:plan.manager,ids});
  if(!Array.isArray(result))throw Error('Invalid install result');
  if(result.length!==ids.length||!result.every((row,i)=>Array.isArray(row)&&row[0]===ids[i]&&['installed','already-installed','failed','cancelled'].includes(row[1])))throw Error('Invalid install result');
  renderNativeRows(plan.items,result);
  nativeHistory.unshift(...result.map(([id,status])=>({at:Date.now(),name:plan.items.find(i=>i.packageId===id).name,status})));
  nativeHistory.splice(50);renderNativeHistory();
  $('nativeInstallStatus').textContent=t('nativeDone');
 }catch{ $('nativeInstallStatus').textContent=t('nativeError'); }
 finally{finished=true;clearInterval(timer);nativeBusy=false;$('nativeInstall').disabled=false;$('managerSelect').disabled=false;$('closeDialog').disabled=false;}
});
$('setupDialog').addEventListener('cancel',event=>{if(nativeBusy)event.preventDefault();});
$('downloadButton').addEventListener('click',()=>{
  if(!chosen().length || mobile())return;
  const script=currentScript();
  const windows=state.platform==='windows';
  const blob=new Blob([windows?'\ufeff':'',script],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob);const link=document.createElement('a');
  link.href=url;link.download=`appanvil-${state.platform}${['apt','scoop','chocolatey','dnf','pacman','snap'].includes(setupManager)?'-'+setupManager:''}-setup.${windows?'ps1':'sh'}`;
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);toast(t('downloadStarted'));
});
$('copyButton').addEventListener('click',async()=>{
  try {await navigator.clipboard.writeText($('scriptPreview').textContent);toast(t('copySuccess'));}
  catch (_) {$('scriptPreview').closest('details').open=true;$('scriptPreview').focus();toast(t('copyFallback'));}
});
$('themeButton').addEventListener('click',()=>{
  const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;
  try {localStorage.setItem('ceskacan-theme',theme);} catch (_) {}
  updateThemeLabel();
});
$('languageButton').addEventListener('click',()=>{
  clearRecommendations();state.locale=state.locale==='tr'?'en':'tr';const url=new URL(location.href);url.searchParams.set('lang',state.locale);history.replaceState(null,'',url.href);
  renderCopy();renderCategories();renderCatalog();renderSelection();if($('setupDialog').open)populateDialog();save();
});
document.addEventListener('keydown',event=>{
  const editing=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
  if((event.key==='/' && !editing)||((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k')){
    if($('setupDialog').open||$('appDetails').open||$('shareDialog').open)return;event.preventDefault();$('searchInput').focus();
  }
  if(event.key==='Escape' && editing && document.activeElement===$('searchInput'))resetFilters();
});
updatePlatform();
previewShare();
void initInventory();
void initUpdates();
// Explicit CI mode is checked in Rust. Normal app sessions are not terminated.
if(typeof nativeInvoke==='function' && Number($('studioAppCount').textContent)===APPS.length && $('catalog').childElementCount>0)void nativeInvoke('smoke_ready').catch(()=>{});
