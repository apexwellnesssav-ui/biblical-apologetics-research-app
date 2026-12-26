// Turns the downloaded public-domain texts into site/p (passages), site/i (search index), site/meta.json, site/kjv.
const fs=require("fs"),path=require("path");require("../site/text.js");
const SRC=process.argv[2],OUT=path.join(__dirname,"../site");
const F="Early church",M="Medieval",R="Reformation",N="Modern (to 1930s)";
// [title, author, year, era, tradition, stance a=apologist h=minority/heterodox c=critic, source]
const G=(id)=>({pg:id}),H=(...f)=>({hcf:f});
const W=[
["First Apology","Justin Martyr","c. 155",F,"Early church","a",H("Justin Martyr/The First Apology.html")],
["Second Apology","Justin Martyr","c. 155",F,"Early church","a",H("Justin Martyr/The Second Apology.html")],
["Dialogue with Trypho","Justin Martyr","c. 160",F,"Early church","a",H("Justin Martyr/Dialogue with Trypho.html")],
["Epistle to Diognetus","Unknown author","2nd century",F,"Early church","a",H("Epistle to Diognetus/The Epistle to Diognetus.html")],
["A Plea for the Christians","Athenagoras of Athens","c. 177",F,"Early church","a",H("Athenagoras of Athens/A Plea For the Christians.html")],
["On the Resurrection of the Dead","Athenagoras of Athens","c. 177",F,"Early church","a",H("Athenagoras of Athens/On the Resurrection of the Dead.html")],
["Against Heresies, Books 3–5","Irenaeus","c. 180",F,"Early church","a",H(...[3,4,5].map(n=>`Irenaeus/Irenaeus Against Heresies Book ${n}.html`))],
["Apology","Tertullian","c. 197",F,"Early church","a",H("Tertullian/The Apology.html")],
["The Prescription Against Heretics","Tertullian","c. 200",F,"Early church","a",H("Tertullian/The Prescription Against Heretics.html")],
["On the Resurrection of the Flesh","Tertullian","c. 208",F,"Early church","a",H("Tertullian/On the Resurrection of the Flesh.html")],
["Octavius","Minucius Felix","c. 200",F,"Early church","a",H("Marcus Minucius Felix/The Octavius of Minucius Felix.html")],
["Against Celsus","Origen of Alexandria","c. 248",F,"Early church","a",H(...[1,2,3,4,5,6,7,8].map(n=>`Origen of Alexandria/Against Celsus/Book ${n}.html`))],
["On the Incarnation of the Word","Athanasius of Alexandria","c. 318",F,"Early church","a",H("Athanasius of Alexandria/On the Incarnation of the Word.html")],
["The Great Catechism","Gregory of Nyssa","c. 385",F,"Early church","a",H("Gregory of Nyssa/The Great Catechism.html")],
["Apocriticus","Macarius Magnes","c. 400",F,"Early church","a",H("Macarius Magnes/Apocriticus/English Translation.html")],
["Confessions","Augustine of Hippo","c. 400",F,"Early church","a",H(...Array.from({length:13},(_,i)=>`Augustine of Hippo/Confessions/Book ${i+1}.html`))],
["Enchiridion on Faith, Hope and Love","Augustine of Hippo","c. 421",F,"Early church","a",H("Augustine of Hippo/The Enchiridion.html")],
["The City of God","Augustine of Hippo","c. 426",F,"Early church","a",{pg:[45304,45305]}],
["Exposition of the Orthodox Faith, Book 1","John of Damascus","c. 743",M,"Eastern Orthodox","a",H("John Damascene/An Exact Exposition of the Orthodox Faith/Book 1.html")],
["Summa Theologica, Part I","Thomas Aquinas","c. 1268",M,"Catholic","a",G(17611)],
["Summa Theologica, Part III","Thomas Aquinas","c. 1273",M,"Catholic","a",G(19950)],
["Commentary on Genesis, Vol. 1","Martin Luther","1535–1545",R,"Lutheran","a",G(48193)],
["Institutes of the Christian Religion","John Calvin","1559",R,"Reformed","a",{pg:[45001,64392]}],
["Pensées","Blaise Pascal","1670",R,"Catholic","a",{pg:"Pascal-s-Pens-es_18269"}],
["Theodicy","G. W. Leibniz","1710",N,"Lutheran","a",G(17147)],
["The Trial of the Witnesses of the Resurrection","Thomas Sherlock","1729",N,"Anglican","a",G(5608)],
["The Analogy of Religion","Joseph Butler","1736",N,"Anglican","a",G(53346)],
["Evidences of Christianity","William Paley","1794",N,"Anglican","a",G(14780)],
["The Development of Christian Doctrine","John Henry Newman","1845",N,"Catholic","a",G(35110)],
["A Grammar of Assent","John Henry Newman","1870",N,"Catholic","a",G(34022)],
["The Heavenly Father","Ernest Naville","1865",N,"Reformed","a",G(18168)],
["What Is Darwinism?","Charles Hodge","1874",N,"Reformed","a",G(19192)],
["Fables of Infidelity and Facts of Faith","Robert Patterson","1875",N,"Reformed","a",G(19566)],
["The Lost Gospel and Its Contents","Michael F. Sadler","1876",N,"Anglican","a",G(17626)],
["Theism","Robert Flint","1877",N,"Reformed","a",G(45850)],
["Inspiration: Its Nature and Extent","Edward Hoare","1877",N,"Anglican","a",G(52151)],
["The Basis of Early Christian Theism","Lawrence Thomas Cole","1898",N,"Anglican","a",G(24328)],
["The Books of the New Testament","Leighton Pullan","1901",N,"Anglican","a",G(22459)],
["The Atonement and the Modern Mind","James Denney","1903",N,"Reformed","a",G(24757)],
["Heretics","G. K. Chesterton","1905",N,"Catholic","a",{pg:"Heretics_470"}],
["Orthodoxy","G. K. Chesterton","1908",N,"Catholic","a",{pg:"Orthodoxy_130"}],
["The Everlasting Man","G. K. Chesterton","1925",N,"Catholic","a",{pg:"The-Everlasting-Man_65688"}],
["Theism and Humanism","Arthur James Balfour","1915",N,"Anglican","a",G(57773)],
["The Historical Evidence for the Virgin Birth","Vincent Taylor","1920",N,"Methodist","a",G(54858)],
["The Scriptural Doctrine of Immortality","James Challis","1880",N,"Minority view","h",G(27237)],
["The Canon of the Bible","Samuel Davidson","1877",N,"Critical scholarship","h",G(30132)],
["The Will to Believe","William James","1897",N,"Pragmatist","h",G(26659)],
["Miracles and Supernatural Religion","James Morris Whiton","1903",N,"Liberal Protestant","h",G(26397)],
["Love’s Final Victory (universal salvation)","“Horatio,” an orthodox minister","c. 1900",N,"Universalist","h",G(9969)],
["Arguments of Celsus, Porphyry and Julian","Celsus, Porphyry and Julian (trans. Thomas Taylor)","2nd–4th century",F,"Pagan critics","c",G(37696)],
["An Enquiry Concerning Human Understanding","David Hume","1748",N,"Skeptic","c",G(9662)],
["Dialogues Concerning Natural Religion","David Hume","1779",N,"Skeptic","c",G(4583)],
["The Age of Reason","Thomas Paine","1794",N,"Deist","c",G(3743)],
["The Life of Jesus","Ernest Renan","1863",N,"Critical scholarship","c",G(16581)],
["When Were Our Gospels Written?","Charles Bradlaugh","1867",N,"Atheist","c",G(36267)],
["Lectures, Vol. 1","Robert G. Ingersoll","1870s–1890s",N,"Agnostic","c",G(8140)],
["A Candid Examination of Theism","George John Romanes","1878",N,"Skeptic","c",G(19003)],
["Science and Christian Tradition","T. H. Huxley","1894",N,"Agnostic","c",G(15905)],
["The Christ","John E. Remsburg","1909",N,"Skeptic","c",G(46986)],
["Theism or Atheism","Chapman Cohen","1921",N,"Atheist","c",G(25291)],
["The Mistakes of Jesus","William Floyd","1932",N,"Skeptic","c",G(22955)],
];
const HEAD=/^(BOOK|CHAPTER|CHAP\.?|SECTION|SECT\.?|PART|LECTURE|QUESTION|LETTER|ARGUMENT|ESSAY|DISCOURSE|APPENDIX|PREFACE|INTRODUCTION|CONCLUSION)\b/i;
const caps=s=>{const l=s.replace(/[^A-Za-z]/g,"");return l.length>3&&l.replace(/[^A-Z]/g,"").length/l.length>.85};
const nice=s=>{s=s.replace(/[=_*]/g,"").replace(/\(\d+\)|\[\d+\]/g,"").replace(/\s+/g," ").replace(/[.\s—-]+$/,"").trim();return caps(s)?s.toLowerCase().replace(/(^|[\s(“"—-])([a-z])/g,(m,a,b)=>a+b.toUpperCase()).replace(/\b(Of|The|And|In|To|A|On|By|For|With|From|Is|Or)\b/g,(m,_,o)=>o?m.toLowerCase():m).replace(/\b[IVXLC]+\b/gi,m=>/^(I|II|III|IV|V|VI|VII|VIII|IX|X{1,3}|X?X?X(I|II|III|IV|V|VI|VII|VIII|IX)|XL|L|C)$/i.test(m)&&m.length>1?m.toUpperCase():m):s};
function readPG(id){
  const d=typeof id==="number"?`${SRC}/g_${id}`:`${SRC}/g_${id}`,n=String(id).match(/\d+$/)[0];
  let s;for(const [f,e] of [[`${n}-0.txt`,"utf8"],[`${n}.txt`,"latin1"],[`${n}-8.txt`,"latin1"]]){const p=path.join(d,f);if(fs.existsSync(p)&&fs.statSync(p).size>1000){s=fs.readFileSync(p,e);break}}
  s=s.replace(/^\ufeff/,"").replace(/\r/g,"");
  const a=s.search(/\*\*\* ?START OF/i),z=s.search(/\*\*\* ?END OF|\nEnd of (the )?Project Gutenberg/i);
  if(a>=0)s=s.slice(s.indexOf("\n",a)+1,z>a?z:undefined);else{const b=s.search(/\*END\*?.*SMALL PRINT|\*END THE SMALL PRINT/i);if(b>0)s=s.slice(s.indexOf("\n",b)+1)}
  const e2=s.search(/\nEnd of (the )?Project Gutenberg/i);if(e2>0)s=s.slice(0,e2);
  const out=[];let pend=null,book="";
  for(let b of s.split(/\n\s*\n+/)){
    const raw=b.trim();if(!raw)continue;const ls=raw.split("\n");
    let t=ls.map(x=>x.trim()).join(" ").replace(/\s+/g," ");
    if(/^\*[\s*]*$|^\[Illustration|project gutenberg|transcriber/i.test(t))continue;
    const m=t.match(/^\w+ ARTICLE \[(.+?)\]$/);if(m){pend=m[1];continue}
    if(pend){out.push(["h",pend+": "+t.replace(/[.]$/,"")]);pend=null;continue}
    if(ls.length>3&&ls.filter(x=>/\.{4,}|\s{3,}\d+$|\s\.\s\.\s/.test(x)).length>ls.length/3)continue; // contents tables
    const it=t.match(/^\d+\. _([^_]+)_\.?$/);
    if(it||(t.length<110&&(HEAD.test(t)||caps(t))&&!/^["“]/.test(t))){const h=it?it[1].replace(/\.$/,""):nice(t);
      if(/^argument$/i.test(h))continue;if(/^book\b/i.test(h)&&h.length<30){book=h;out.push(["h",h])}else out.push(["h",(book?book+": ":"")+h]);continue}
    t=t.replace(/_([^_]+)_/g,"$1").replace(/=([^=]+)=/g,"$1").replace(/--/g,"—").replace(/\[(\d+|\w)\]|\((\d{1,3})\)(?=[\s,.;:”"]|$)/g,"").replace(/\{\d+\}/g,"");
    out.push(["p",t]);
  }return out;
}
const ENT={nbsp:" ",amp:"&",lt:"<",gt:">",quot:'"',mdash:"—",ndash:"–",lsquo:"‘",rsquo:"’",ldquo:"“",rdquo:"”",hellip:"…",aelig:"æ",AElig:"Æ",sect:"§"};
function readH(fs_){
  const out=[];for(const f of fs_){
    let s=fs.readFileSync(`${SRC}/hcf/${f}`,"utf8");
    if(/chatgpt/i.test(s.slice(0,3000)))throw Error("machine translation: "+f);
    s=s.replace(/<section class="notes">[\s\S]*$/,"").replace(/<sup>[\s\S]*?<\/sup>/g,"").replace(/<blockquote>\s*Date[\s\S]*?<\/blockquote>/,"");
    const bk=f.match(/Book (\d+)/);const pre=fs_.length>1&&bk?`Book ${bk[1]}, `:"";
    s=s.replace(/<h1>[\s\S]*?<\/h1>/,"").replace(/^(\s*<article[^>]*>\s*)<i>Translated by[\s\S]*?<br\s*\/?>\s*<br\s*\/?>/,"$1");
    if(/Apocriticus/.test(f)){const k=s.search(/<h\d>[^<]*BOOK/i);if(k>0)s=s.slice(k)}
    s=s.replace(/<h\d[^>]*>([\s\S]*?)<\/h\d>/g,"\n\n@@H$1\n\n").replace(/<br\s*\/?>\s*<br\s*\/?>|<\/?p[^>]*>/gi,"\n\n").replace(/<br\s*\/?>/g," ").replace(/<[^>]+>/g,"").replace(/&(\w+);/g,(m,e)=>ENT[e]??m).replace(/&#(\d+);/g,(m,n)=>String.fromCodePoint(+n));
    if(pre)out.push(["h",pre.replace(", ","")]);
    for(const b of s.split(/\n\s*\n+/)){const t=b.replace(/\s+/g," ").trim();if(!t)continue;
      if(t.startsWith("@@H"))out.push(["h",pre+nice(t.slice(3)).slice(0,120)]);else out.push(["p",t])}
  }return out;
}
const MAX=1300,P=[],meta=[];
W.forEach((w,wi)=>{
  const o=w[6],bl=o.hcf?readH(o.hcf):[].concat(o.pg).flatMap(readPG);
  let head="",cur="",ch="",start=P.length;
  const flush=()=>{const t=cur.trim();if(t.length>140)P.push([wi,ch,t]);else if(t&&P.length>start&&P[P.length-1][1]===ch)P[P.length-1][2]+="\n"+t;cur=""};
  for(const [k,t0] of bl){
    if(k==="h"){flush();head=t0.slice(0,140);continue}
    for(let t of t0.length>MAX?t0.match(/[\s\S]{1,1100}(?:[.?!;:][”"’')]*\s|$)|[\s\S]{1,1100}/g):[t0]){
      if(cur&&cur.length+t.length>MAX)flush();
      if(!cur)ch=head;cur+=(cur?"\n":"")+t.trim();
    }
  }flush();
  const src=o.pg?[].concat(o.pg).map(x=>"https://www.gutenberg.org/ebooks/"+String(x).match(/\d+$/)[0]):["https://github.com/HistoricalChristianFaith/Writings-Database"];
  meta.push({t:w[0],a:w[1],y:w[2],e:w[3],d:w[4],s:w[5],from:start,n:P.length-start,src});
});
for(const d of ["p","i"]){fs.rmSync(`${OUT}/${d}`,{recursive:true,force:true});fs.mkdirSync(`${OUT}/${d}`)}
const lines=a=>"[\n"+a.map(x=>JSON.stringify(x)).join(",\n")+"\n]";
for(let i=0;i<P.length;i+=TX.CHUNK)fs.writeFileSync(`${OUT}/p/${i/TX.CHUNK}.json`,lines(P.slice(i,i+TX.CHUNK)));
const idx=new Map(),len=[];
P.forEach((p,i)=>{const tf=new Map(),ts=TX.terms(p[2]).concat(TX.terms(p[1]),TX.terms(p[1]));len.push(ts.length);for(const t of ts)tf.set(t,(tf.get(t)||0)+1);for(const [t,n] of tf){let a=idx.get(t);if(!a)idx.set(t,a=[0]);a.push(i-a[0],Math.min(n,9));a[0]=i}});
const sh=Array.from({length:TX.SHARDS},()=>[]);
for(const [t,a] of idx){if(a.length>P.length*.7)continue;a.shift();sh[TX.shard(t)].push([t,...a])}
sh.forEach((s,i)=>fs.writeFileSync(`${OUT}/i/${i}.json`,lines(s)));
fs.writeFileSync(`${OUT}/meta.json`,JSON.stringify({n:P.length,avg:len.reduce((a,b)=>a+b)/len.length,len,works:meta}));
for(const [src,out] of [["bible_tree","kjv"],["bsb","bsb"]]){
  const b=JSON.parse(fs.readFileSync(`${SRC}/${src}.json`));
  fs.writeFileSync(`${OUT}/${out}.json`,lines(b.books.map(b=>[b.name,b.chapters.map(c=>{const a=[];for(const v of c.verses)a[v.verse-1]=v.text;return Array.from(a,t=>t||"")})])));
}
const ex=JSON.parse(fs.readFileSync(__dirname+"/example.json"));
ex.src=ex.src.map(([w,q])=>{const i=P.findIndex(p=>W[p[0]][0].startsWith(w)&&p[2].replace(/\s+/g," ").includes(q));if(i<0)throw Error("example source not found: "+w+" / "+q);return i});
ex.a=ex.a.join("\n");ex.b=ex.b.join("\n");fs.writeFileSync(`${OUT}/example.json`,JSON.stringify(ex));
console.log(P.length,"passages",meta.map(m=>`${m.t}:${m.n}`).join(" | "));
