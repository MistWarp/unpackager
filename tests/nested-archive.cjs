const fs=require('fs'),vm=require('vm'),assert=require('assert');
const JSZip=require('../dependencies/jszip.min.js');
const context={JSZip,TextDecoder,Uint8Array,ArrayBuffer,Blob,console};
vm.runInNewContext(fs.readFileSync(require('path').join(__dirname, '../unpackager.js'),'utf8'),context);
(async()=>{
 const zip=new JSZip();zip.file('nested/project.json','{"targets":[]}');zip.file('nested/'+ 'a'.repeat(32)+'.svg','<svg/>');zip.file('nested/unrelated.txt','discard');zip.file('outer.txt','discard');
 const result=await context.unpackage(await zip.generateAsync({type:'uint8array'}));
 const output=await JSZip.loadAsync(result.data);assert.equal(result.type,'sb3');assert(output.file('project.json'));assert(output.file('a'.repeat(32)+'.svg'));assert(!output.file('unrelated.txt'));assert(!output.file('outer.txt'));console.log('Nested archive extraction passed');
})().catch(e=>{console.error(e);process.exitCode=1;});
