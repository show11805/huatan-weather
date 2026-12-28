import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
if(!process.argv[2])throw Error('Provide the website output directory')
for(const test of ['test-filter21.mjs','test-trust29.mjs','test-rain24.mjs','test-change272.mjs','test-copy283.mjs']){
 const child=spawnSync(process.execPath,[fileURLToPath(new URL(test,import.meta.url)),resolve(process.argv[2])],{stdio:'inherit'})
 if(child.status!==0)throw Error('發布前檢查未通過，停止發布 · '+test)
}
