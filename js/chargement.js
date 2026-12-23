// Premier chargement, en dernier
try{loc=JSON.parse(localStorage.getItem(LS))||{}}catch{}
function local(){if(ready)return;ready=true;COL.forEach(c=>Object.assign(S[c],loc[c]));demo(S.reglages.demo?.on);$('es').textContent='Enregistré seulement dans ce navigateur.';draw()}
const slow=setTimeout(local,10000);
(async()=>{let d=null;try{d=await window.claude?.use?.('db')}catch{}
 if(!d){clearTimeout(slow);local();return}
 const got={};
 COL.forEach(c=>d.collection(c).onSnapshot(s=>{const n={};s.docs.forEach(x=>n[x.id]=x.data());
  for(const k in pend)if(k.startsWith(c+'/')){const i=k.slice(c.length+1);if(S[c][i])n[i]=S[c][i];else delete n[i]}
  if(!db){if(!s.metadata?.fromCache)got[c]=n;
   if(COL.every(k=>got[k])){clearTimeout(slow);const mine=ready?JSON.parse(JSON.stringify(S)):loc;db=d;ready=true;COL.forEach(k=>{S[k]=got[k];for(const i in mine[k]||{})if(!S[k][i]){S[k][i]=mine[k][i];push(k,i)}});try{localStorage.removeItem(LS)}catch{}$('es').textContent='Tout est enregistré automatiquement.';demo(S.reglages.demo?.on);draw()}
  }else{if(vrai&&!FIXE(c))vrai[c]=n;else S[c]=n;if(c==='reglages')demo(n.demo?.on);draw()}},()=>{if(!db){clearTimeout(slow);local()}}))})();

const hot=window.claude?.hot;hot?.snapshot?.(()=>dk?{dk,v:{...vals(),...(dk.c==='projets'&&$('f-sub').value==='+'?{subn:$('f-subn').value}:{})}}:{});
hot?.ready?.(s=>{if(s?.dk)fiche(s.dk.c,s.dk.id,s.v)});
// Demande au navigateur de ne pas effacer les projets tout seul
if(!window.claude)navigator.storage?.persist?.().catch(()=>{});
