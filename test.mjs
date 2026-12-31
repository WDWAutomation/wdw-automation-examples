import {test} from 'node:test'
import assert from 'node:assert/strict'
import {actors,run,selectPackage} from './run.mjs'
for(const id of Object.keys(actors))test(id+' preview and simulated request',async()=>{
 const {input}=await run(id,false,()=>assert.fail())
 const mock=async(url,o)=>{assert.ok(url.endsWith(actors[id]+'/run-sync-get-dataset-items'));assert.deepEqual(JSON.parse(o.body),input);assert.equal(o.headers.Authorization,'Bearer example');return {ok:true,json:async()=>[]}}
 assert.deepEqual(await run(id,true,mock,'example'),[])
})
test('packaging and duplicate protection',()=>{
 const x={sku:'B',packaging:'cut tape'},a=[{sku:'A',packaging:'reel'},x]
 assert.equal(selectPackage(a,'B','cut tape'),x)
 assert.throws(()=>selectPackage(a,'A','cut tape'))
 assert.throws(()=>selectPackage([...a,x],'B','cut tape'))
})
