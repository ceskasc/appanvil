import {APPS} from './catalog.mjs';
import {exportWorkspace,importWorkspace} from './workspace.mjs';
import {shareLink} from './share.mjs';
const entries=[
 {id:'web-dev-windows',platform:'windows',title:{tr:'Web geliştirici',en:'Web developer'},description:{tr:'Kod, Git ve JavaScript araçları',en:'Code, Git and JavaScript tools'},ids:['vscode','git','gh','bun','deno'],author:'AppAnvil'},
 {id:'creative-linux',platform:'linux',title:{tr:'Tasarım ve medya',en:'Design and media'},description:{tr:'Görsel tasarım ve video üretimi',en:'Visual design and video creation'},ids:['gimp','inkscape','blender','kdenlive','audacity'],author:'AppAnvil'},
 {id:'terminal-macos',platform:'macos',title:{tr:'Terminal araçları',en:'Terminal toolkit'},description:{tr:'Arama, dosya ve kaynak kodu araçları',en:'Search, file and source-code tools'},ids:['git','jq','ripgrep','fzf','bat','neovim'],author:'AppAnvil'},
 {id:'student-linux',platform:'linux',title:{tr:'Öğrenci çalışma ortamı',en:'Student workspace'},description:{tr:'Belgeler, kaynaklar ve öğrenme',en:'Documents, references and learning'},ids:['libreoffice','zotero','anki','okular','kstars'],author:'AppAnvil'}
];
export function galleryEntries(apps=APPS){
 return entries.map(entry=>{
  const valid=importWorkspace(apps,exportWorkspace(apps,entry.platform,entry.ids));
  return {...entry,ids:valid.ids,link:shareLink(apps,valid.platform,valid.ids)};
 });
}
export function submissionUrl(link){
 const url=new URL('https://github.com/ceskasc/appanvil/issues/new');
 url.searchParams.set('template','workspace.yml');
 url.searchParams.set('title','Workspace submission: ');
 if(link)url.searchParams.set('body','Workspace link: '+link);
 return url.href;
}
