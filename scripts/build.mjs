import './audit-catalog.mjs';
import {mkdir,rm,cp,readFile,writeFile,stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import {APPS} from '../data/catalog.mjs';
import {catalogDocument} from '../data/catalog-api.mjs';

const root=resolve(import.meta.dirname,'..');
for(const app of APPS){
  if(!app.icon.startsWith('assets/apps/'))throw new Error('Icon must be self-hosted: '+app.id);
  await stat(resolve(root,app.icon));
  for(const platform of ['android','ios']){
    if(!app[platform])continue;
    const url=new URL(app[platform]);
    if(url.protocol!=='https:'||url.hostname!==(platform==='android'?'play.google.com':'apps.apple.com'))throw new Error('Unexpected store URL: '+app.id);
  }
}
const html=await readFile(resolve(root,'index.html'),'utf8');
for(const match of html.matchAll(/(?:src|href)="\.\/([^"?#]+)(?:[?#][^"]*)?"/g))await stat(resolve(root,match[1]));
await rm(resolve(root,'dist'),{recursive:true,force:true});
await mkdir(resolve(root,'dist'),{recursive:true});
for(const file of ['index.html','styles.css','app.js','inventory-ui.js','updates-ui.js','theme.js','favicon.svg','robots.txt','sitemap.xml','google9e69b66fd0980f27.html','404.html','assets','data']){
  await cp(resolve(root,file),resolve(root,'dist',file),{recursive:true});
}
await mkdir(resolve(root,'dist/api/v1'),{recursive:true});
await writeFile(resolve(root,'dist/api/v1/catalog.json'),JSON.stringify(catalogDocument(APPS),null,2)+'\n');
const packageMeta=JSON.parse(await readFile(resolve(root,'package.json'),'utf8'));
const commit=/^[0-9a-f]{40}$/.test(process.env.GITHUB_SHA||'')?process.env.GITHUB_SHA:null;
await writeFile(resolve(root,'dist/api/v1/build.json'),JSON.stringify({version:packageMeta.version,commit,appCount:APPS.length},null,2)+'\n');
await writeFile(resolve(root,'dist/.nojekyll'),'');
console.log(`Built AppAnvil: ${APPS.length} applications, local assets and five platforms.`);
