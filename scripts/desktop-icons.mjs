import {mkdir,writeFile} from 'node:fs/promises';
import {deflateSync} from 'node:zlib';
const size=64;
const be32=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b;};
function crc32(bytes){let crc=0xffffffff;for(const byte of bytes){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return (crc^0xffffffff)>>>0;}
function chunk(type,data){const body=Buffer.concat([Buffer.from(type),data]);return Buffer.concat([be32(data.length),body,be32(crc32(body))]);}
const header=Buffer.alloc(13);header.writeUInt32BE(size,0);header.writeUInt32BE(size,4);header[8]=8;header[9]=6;
const rows=Buffer.alloc(size*(size*4+1));
for(let y=0;y<size;y++)for(let x=0;x<size;x++){
 const p=y*(size*4+1)+1+x*4;
 const corner=Math.max(0,10-x,x-53)**2+Math.max(0,10-y,y-53)**2;
 const mark=(y>=19&&y<=27&&x>=10&&x<=54)||(y>=28&&y<=38&&x>=24&&x<=43)||(y>=39&&y<=45&&x>=17&&x<=50);
 const rgb=mark?[232,240,255]:[39,72,197];rows.set([...rgb,corner>100?0:255],p);
}
const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',deflateSync(rows)),chunk('IEND',Buffer.alloc(0))]);
const icoHeader=Buffer.alloc(22);icoHeader.writeUInt16LE(1,2);icoHeader.writeUInt16LE(1,4);icoHeader[6]=size;icoHeader[7]=size;icoHeader.writeUInt16LE(1,10);icoHeader.writeUInt16LE(32,12);icoHeader.writeUInt32LE(png.length,14);icoHeader.writeUInt32LE(22,18);
const folder=new URL('../src-tauri/icons/',import.meta.url);
await mkdir(folder,{recursive:true});await writeFile(new URL('icon.png',folder),png);await writeFile(new URL('icon.ico',folder),Buffer.concat([icoHeader,png]));
console.log('Generated original AppAnvil desktop PNG and ICO icons.');
