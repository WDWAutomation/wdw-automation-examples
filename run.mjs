import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
export const actors={'001':'wdw-uk-tenders','002':'wdw-price-watch','003':'wdw-datasheet-ranges','004':'wdw-part-cross-reference','006':'wdw-supplier-shortlist'}
export function selectPackage(rows,sku,pack){
 const matched=rows.filter(x=>x.sku===sku&&x.packaging===pack)
 if(!sku||!pack||matched.length!==1)throw Error('Review required. Expected one exact SKU and packaging match.')
 return matched[0]
}
export async function run(id,live=false,send=fetch,token=process.env.APIFY_TOKEN){
 if(!Object.hasOwn(actors,id))throw Error('Choose 001, 002, 003, 004 or 006.')
 const input=JSON.parse(await readFile(new URL(id+'-input.json',import.meta.url),'utf8'))
 if(!live)return {preview:true,actor:actors[id],input}
 if(!token)throw Error('Set APIFY_TOKEN privately first.')
 const response=await send('https://api.apify.com/v2/acts/wdw_automation~'+actors[id]+'/run-sync-get-dataset-items',{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(input),signal:AbortSignal.timeout(310000)})
 if(!response.ok)throw Error('Apify HTTP '+response.status+'. Check run history before retrying.')
 return response.json()
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [, ,id,flag]=process.argv
 if(id==='package'){
 const rows=[{sku:'296-23770-2-ND',packaging:'reel'},{sku:'296-23770-1-ND',packaging:'cut tape'}]
 console.log(selectPackage(rows,'296-23770-1-ND','cut tape'))
 }else console.log(JSON.stringify(await run(id,flag==='--live'),null,2))
}
