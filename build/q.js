require("../site/text.js");const fs=require("fs"),S=__dirname+"/../site/";const m=JSON.parse(fs.readFileSync(S+"meta.json"));
const [,,stance,...q]=process.argv;const sc=new Map();
for(const t of new Set(TX.terms(q.join(" ")))){const r=JSON.parse(fs.readFileSync(S+`i/${TX.shard(t)}.json`)).find(x=>x[0]===t);if(!r)continue;const df=(r.length-1)/2,idf=Math.log(1+(m.n-df+.5)/(df+.5));let d=0;for(let i=1;i<r.length;i+=2){d+=r[i];const f=r[i+1];sc.set(d,(sc.get(d)||0)+idf*f*2.2/(f+1.2*(.25+.75*m.len[d]/m.avg)))}}
const wk=d=>m.works.find(w=>d>=w.from&&d<w.from+w.n);
[...sc].filter(([d])=>stance==="*"||wk(d).s===stance).sort((a,b)=>b[1]-a[1]).slice(0,9).forEach(([d,s])=>{const p=JSON.parse(fs.readFileSync(S+`p/${Math.floor(d/300)}.json`))[d%300];console.log(`\n#${d} ${s.toFixed(1)} ${wk(d).a}, ${wk(d).t} — ${p[1]}\n${p[2].slice(0,+process.env.L||500)}`)});
