const fs=require('fs'),events=JSON.parse(fs.readFileSync(process.argv[2])).traceEvents
const by={}
for(const e of events)if(e.dur&&e.ph==='X'){
 const t=by[e.name]??={n:0,max:0,sum:0,slow:0};t.n++;t.max=Math.max(t.max,e.dur);t.sum+=e.dur;t.slow+=e.dur>50000
}
for(const [k,t] of Object.entries(by).sort((a,b)=>b[1].sum-a[1].sum).slice(0,25))console.log(k,t.n,Math.round(t.sum/1000),Math.round(t.max/1000),t.slow)
