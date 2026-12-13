import {mkdir,writeFile} from 'node:fs/promises';
import {deflateSync} from 'node:zlib';
const be32=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b;};
function crc32(bytes){let crc=0xffffffff;for(const byte of bytes){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return (crc^0xffffffff)>>>0;}
function chunk(type,data){const body=Buffer.concat([Buffer.from(type),data]);return Buffer.concat([be32(data.length),body,be32(crc32(body))]);}
function render(size){
 const header=Buffer.alloc(13);header.writeUInt32BE(size,0);header.writeUInt32BE(size,4);header[8]=8;header[9]=6;
 const rows=Buffer.alloc(size*(size*4+1));
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const p=y*(size*4+1)+1+x*4,xx=x*64/size,yy=y*64/size;
  const corner=Math.max(0,10-xx,xx-53)**2+Math.max(0,10-yy,yy-53)**2;
  const mark=(yy>=19&&yy<=27&&xx>=10&&xx<=54)||(yy>=28&&yy<=38&&xx>=24&&xx<=43)||(yy>=39&&yy<=45&&xx>=17&&xx<=50);
  const rgb=mark?[232,240,255]:[39,72,197];rows.set([...rgb,corner>100?0:255],p);
 }
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',deflateSync(rows)),chunk('IEND',Buffer.alloc(0))]);
}
const folder=new URL('../src-tauri/icons/',import.meta.url);
await mkdir(folder,{recursive:true});
const images=Object.fromEntries([32,64,128,256,512].map(n=>[n,render(n)]));
const names={'32x32.png':32,'icon.png':64,'128x128.png':128,'128x128@2x.png':256,'512x512.png':512};
for(const [name,size] of Object.entries(names))await writeFile(new URL(name,folder),images[size]);
const icoHeader=Buffer.alloc(22);icoHeader.writeUInt16LE(1,2);icoHeader.writeUInt16LE(1,4);icoHeader.writeUInt16LE(1,10);icoHeader.writeUInt16LE(32,12);icoHeader.writeUInt32LE(images[256].length,14);icoHeader.writeUInt32LE(22,18);
await writeFile(new URL('icon.ico',folder),Buffer.concat([icoHeader,images[256]]));
const icnsParts=[[32,'icp5'],[64,'icp6'],[128,'ic07'],[256,'ic08'],[512,'ic09']].map(([size,type])=>Buffer.concat([Buffer.from(type),be32(images[size].length+8),images[size]]));
await writeFile(new URL('icon.icns',folder),Buffer.concat([Buffer.from('icns'),be32(8+icnsParts.reduce((n,b)=>n+b.length,0)),...icnsParts]));
console.log('Generated original AppAnvil desktop PNG, ICO and ICNS icons.');
