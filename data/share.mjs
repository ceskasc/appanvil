import {exportWorkspace,importWorkspace} from './workspace.mjs';
export const SHARE_BASE='https://ceskasc.github.io/appanvil/';
const MAX_FRAGMENT=8192;
export function shareLink(apps,platform,ids){
 const workspace=JSON.parse(exportWorkspace(apps,platform,ids));
 const url=new URL(SHARE_BASE);
 url.hash='workspace='+encodeURIComponent(JSON.stringify(workspace));
 if(url.hash.length>MAX_FRAGMENT)throw Error('Workspace too large for a share link');
 return url.href;
}
export function readShare(apps,fragment){
 if(typeof fragment!=='string'||fragment.length>MAX_FRAGMENT||!fragment.startsWith('#workspace='))throw Error('Invalid share link');
 return importWorkspace(apps,decodeURIComponent(fragment.slice('#workspace='.length)));
}
