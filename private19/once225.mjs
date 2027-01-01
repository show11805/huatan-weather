export function counts(log){
 let samples=0,rainSamples=0,observed=0
 for(const x of Object.values(log)){
  const n=Object.keys(x.points).length
  samples+=n
  rainSamples+=Object.keys(x.rain||{}).length
  if(n)observed++
 }
 return {samples,rainSamples,observed}
}
export function checkReceipt(receipt,q,saved){
 if(!receipt?.ok||!receipt.audit?.saved||!receipt.audit.done||!saved)throw Error('Archive incomplete')
 if(!q.samples&&!q.rainSamples&&receipt.audit.eligible)throw Error('Insufficient comparable coverage')
}
