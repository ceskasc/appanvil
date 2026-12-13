import {PRESETS,presetIds} from './workspace.mjs';
const TERMS=Object.freeze({
 daily:['daily','browser','internet','günlük','tarayıcı'],
 work:['office','work','productivity','ofis','iş','üretkenlik'],
 developer:['developer','coding','code','programming','software','yazılım','kod','geliştirme','programlama'],
 gaming:['gaming','games','game','oyun'],
 design:['design','designer','graphic','graphics','tasarım','grafik'],
 student:['student','study','school','öğrenci','okul','ders'],
 privacy:['privacy','security','gizlilik','güvenlik'],
 creator:['creator','video','audio','editing','content','içerik','ses','montaj']
});
export function recommendWorkspace(apps,platform,query){
 if(typeof query!=='string'||query.length>500)throw Error('Use a description of at most 500 characters');
 const tokens=new Set(query.toLocaleLowerCase('tr').normalize('NFKC').split(/[^\p{L}\p{N}]+/u).filter(Boolean));
 const ranked=Object.keys(PRESETS).map(profile=>({profile,score:TERMS[profile].filter(term=>tokens.has(term)).length})).filter(row=>row.score>0).sort((a,b)=>b.score-a.score);
 const profiles=ranked.slice(0,3).map(r=>r.profile);
 return {profiles,ids:[...new Set(profiles.flatMap(profile=>presetIds(apps,platform,profile)))]};
}
