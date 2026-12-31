import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=file=>JSON.parse(readFileSync(new URL(file,import.meta.url),'utf8'))
const w=read('worker-002-n8n.json')
const params=name=>w.nodes.find(n=>n.name===name).parameters
const call=(name,json)=>new Function('$input',params(name).jsCode)({first:()=>({json})})
const sample=JSON.parse(params('Sample Worker 002 output').jsonOutput)
const digest=changes=>call('Build price and restock digest',{...sample,...changes})[0].json
test('two signals for one SKU',()=>assert.deepEqual(digest({}).alerts.map(a=>a.signals),[['restock','drop']]))
test('quiet baseline and incomplete checks',()=>{
 assert.equal(digest({changes:[]}).hasChanges,false)
 assert.equal(digest({changes:[]}).needsReview,false)
 for(const patch of [{capped:true},{delivered:1},{issues:[{status:'review'}]}])assert.ok(digest(patch).needsReview)
 assert.throws(()=>digest({changes:null}))
})
test('opt in, request body and product limit',()=>{
 const gate=json=>call('Require explicit opt in',json)
 const config=JSON.parse(params('Configure live watchlist').jsonOutput)
 assert.equal(w.active,false)
 assert.deepEqual(gate(config),[])
 assert.deepEqual(gate({...config,enabled:true}),[{json:read('watchlist.json')}])
 assert.throws(()=>gate({...config,enabled:true,products:Array(21).fill(config.products[0])}))
 assert.ok(w.nodes.every(n=>!n.credentials))
})
