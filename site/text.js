// Shared by the build script and the page, so both split words the same way.
(function(g){
const STOP=new Set("a about above after again against all also am an and any are as at be because been before being below between both but by can cannot could did do does doing down during each few for from further had has have having he her here hers him his how i if in into is it its itself let may me might more most must my no nor not now of off on once one only or other our out over own same shall she should so some such than that the thee their them then there these they this those thou through thus thy to too under unto up upon us very was we were what when where whether which while who whom whose why will with would yet you your ye hath doth upon said say says things thing men man".split(" "));
function stem(w){
  if(w.length<4)return w;
  w=w.replace(/ies$/,"y").replace(/(ss|sh|ch|x)es$/,"$1").replace(/([^su])s$/,"$1");
  w=w.replace(/(ational|ation|ative|ating|ated|ate)$/,(m,_,o)=>o>2?"at":m);
  w=w.replace(/(fulness|ousness|iveness)$/,m=>({fulness:"ful",ousness:"ous",iveness:"ive"})[m]);
  w=w.replace(/(ments?|ness|ingly|edly|ing|ed|ly|ity|ism|ist|er|or|al|e)$/,(m,_,o)=>o>3?"":m);
  w=w.replace(/([bdfgmnprt])\1$/,"$1").replace(/y$/,"i");
  return w;
}
function terms(s){return (s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']s\b/g,"").match(/[a-z]{2,}/g)||[]).filter(w=>!STOP.has(w)).map(stem)}
function shard(t){let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;return h%40}
g.TX={terms,stem,shard,SHARDS:40,CHUNK:300};
})(typeof globalThis!=="undefined"?globalThis:this);
