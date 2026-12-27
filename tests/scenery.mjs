// Run with node tests/scenery.mjs from the project root. No browser or network needed.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const source = readFileSync('template.html', 'utf8')
const section = (a, b) => {
  const start = source.indexOf(a), end = source.indexOf(b, start)
  assert.ok(start >= 0 && end > start, a)
  return source.slice(start, end)
}
const context = {
  document: {
    documentElement: {dataset: {theme:'white'}},
    createElement: () => ({dataset:{}, children:[], setAttribute(){}, append(x){this.children.push(x)},remove(){this.parentNode=null}})
  },
  Image: class {},
  active:'10007080', H:3600000,
  sunTimes: () => [360,1080,720],
  sceneBox10: () => box,
  Date: class extends Date {static now(){return time}}
}
let time, current
const box = {querySelector(){return null},insertBefore(layer){current=layer;layer.parentNode=this}}
runInNewContext(section('const breaks10=', 'function note10(') +
  section('function pictures11(', ' const stills10=') +
  'this.days=Object.keys(notes10)',context)
assert.equal(context.days.length,15)
for (const name of [...context.days,'sat','sun','break','friend']) {
  for (const light of [true,false]) for (const night of [true,false]) {
    const layers=context.pictures11(name,light,night,2027)
    assert.equal(layers.length,6)
    for (const str of layers.slice(0,4)) {
      if(name!=='friend') assert.ok(str.length>0,name)
      assert.doesNotMatch(str,/NaN|undefined|https?:|<script|<image/)
    }
  }
}
function check(date, expected, theme='white'){
  time=Date.parse(date+'+08:00')
  context.document.documentElement.dataset.theme=theme
  context.decorate11()
  assert.equal(current?.parentNode ? current.dataset.scene : null,expected)
  const prior=current
  context.decorate11()
  assert.equal(current,prior)
}
check('2026-12-25T12:00','聖誕節')
check('2026-12-26T12:00','break')
check('2026-12-31T23:59','跨年夜')
check('2027-01-01T00:00','元旦')
check('2027-01-09T10:00','sat')
check('2027-01-10T10:00','sun')
check('2027-01-11T10:00','friend')
check('2027-01-11T10:00',null,'classic')
check('2027-08-08T13:29','父親節')
check('2027-08-08T13:30','七夕')
console.log('Seasonal art, priorities, reuse and rollover passed')
