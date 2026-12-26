const fs=require("fs"),S=__dirname+"/../site/",m=JSON.parse(fs.readFileSync(S+"meta.json"));
for(const d of process.argv.slice(2).map(Number)){const p=JSON.parse(fs.readFileSync(S+`p/${Math.floor(d/300)}.json`))[d%300];console.log(`\n#${d} ${m.works[p[0]].t} — ${p[1]}\n${p[2]}`)}
