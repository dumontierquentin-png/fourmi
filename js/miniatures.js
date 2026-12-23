// Titres à comparer et miniatures
let mp='',mimg=null,mv9=null,choix=0,mvus=[];
const mvid=document.createElement('video');mvid.muted=true;mvid.playsInline=true;mvid.preload='auto';
const mini=p=>S.minis[p.id]?.i||(vrai&&p.st>1?fausse(p):'');
const FM={};let decor=null;{const i=new Image;i.onload=()=>{decor=i;if(vrai&&vue==='projets')draw()};i.src='hero.jpg'}
function fausse(p){if(FM[p.id])return FM[p.id];if(!decor)return'';const c=document.createElement('canvas');c.width=320;c.height=180;peindre(c.getContext('2d'),320,180,{img:decor,txt:p.titre.split(/[:,?]/)[0],coul:coulC(p.rub),s:p.id.length+p.titre.length&3?p.titre.length%3:0});try{return FM[p.id]=c.toDataURL('image/jpeg',.7)}catch{return''}}
const couvre=(c,i,x,y,w,h)=>{const a=i.videoWidth||i.width,b=i.videoHeight||i.height,r=Math.max(w/a,h/b),p=w/r,q=h/r;c.drawImage(i,(a-p)/2,(b-q)*(i===decor?.72:.5),p,q,x,y,w,h)};
function gros(c,t,x,y,w,h,o={}){if(!t)return;let s=h*.62,L;for(;s>8;s*=.93){c.font=`600 ${s}px Fredoka,Figtree,sans-serif`;L=lignes(c,t,w);if(L.length*s*1.02<=h&&L.every(l=>c.measureText(l).width<=w))break}
  c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';const y0=y+(h-L.length*s*1.02)/2+s*.55;L.forEach((l,i)=>{if(o.b){c.lineWidth=s*.2;c.strokeStyle=o.b;c.strokeText(l,x,y0+i*s*1.02)}c.fillStyle=o.c||'#fff';c.fillText(l,x,y0+i*s*1.02)});c.textBaseline='alphabetic'}
function peindre(c,W,H,{img,txt,coul,s,lo,pos,fi}){
  const cl=sombre(coul)?'#fff':'#1c1408';c.save();
  if(s===0){couvre(c,img,0,0,W,H);const g=c.createLinearGradient(0,0,W*.75,0);g.addColorStop(0,coul);g.addColorStop(.45,coul+'d0');g.addColorStop(1,coul+'00');c.fillStyle=g;c.fillRect(0,0,W,H);gros(c,txt,W*.05,H*.1,W*.56,H*.8,{c:'#fff',b:'#10190c'})}
  else if(s===1){couvre(c,img,0,0,W,H);c.fillStyle=coul;c.beginPath();c.moveTo(0,H*.7);c.lineTo(W,H*.58);c.lineTo(W,H);c.lineTo(0,H);c.fill();gros(c,txt,W*.05,H*.68,W*(lo&&pos==='bd'?.7:.9),H*.29,{c:cl});c.lineWidth=H*.03;c.strokeStyle='#fff';c.strokeRect(0,0,W,H)}
  else{c.fillStyle=coul;c.fillRect(0,0,W,H);c.fillStyle='#ffffff22';for(let i=-2;i<9;i++){c.beginPath();c.moveTo(i*W*.14,H);c.lineTo(i*W*.14+W*.07,H);c.lineTo(i*W*.14+W*.27,0);c.lineTo(i*W*.14+W*.2,0);c.fill()}
    c.save();c.beginPath();c.arc(W*.73,H*.5,H*.44,0,7);c.clip();couvre(c,img,W*.73-H*.44,H*.06,H*.88,H*.88);c.restore();c.lineWidth=H*.035;c.strokeStyle='#fff';c.beginPath();c.arc(W*.73,H*.5,H*.44,0,7);c.stroke();gros(c,txt,W*.04,H*.08,W*.42,H*.84,{c:'#fff',b:'#10190c'})}
  c.restore();poser(c,lo,W,H,pos,H*(fi?.2:.3),fi?.6:1)}
function dMini(P){
  const L=P.filter(p=>p.st<3).sort((a,b)=>b.st-a.st);if(mp&&S.projets[mp]&&!L.some(p=>p.id===mp))L.unshift({...S.projets[mp],id:mp});
  if(document.activeElement!==$('mp')){$('mp').innerHTML=option('','Aucun projet')+L.map(p=>option(p.id,p.titre)).join('');$('mp').value=mp;if(!$('mp').value)mp=''}
  if(mv9!==mp){mv9=mp;const p=S.projets[mp];['A','B','C'].forEach((k,i)=>$('m'+k).value=p?.tv?.[i]||(i?'':p?.titre||''));$('mt').value=(p?.titre||'').split(/[:,?]/)[0];$('mc9').value=coulC(p?rub(p):'review');titres()}listeLogos('lm');dMin3()}
$('mp').onchange=()=>{mp=$('mp').value;draw()};
function titres(){['A','B','C'].forEach(k=>{const n=$('m'+k).value.length;$('n'+k).textContent=n?`${n} sur 100${n>70?', risque d\'être coupé':''}`:''})}
$('mz').oninput=e=>{if(/^m[ABC]$/.test(e.target.id))titres()};
$('mz').onclick=e=>{const k=e.target.dataset.titre;if(!k)return;const p=S.projets[mp],t=$('m'+k).value.trim();if(!p)return say('Choisis d\'abord un projet.');if(!t)return;if(put('projets',mp,{...p,titre:t,tv:['A','B','C'].map(x=>$('m'+x).value.trim())}))say('Titre choisi pour ce projet.',()=>put('projets',mp,p))};
$('mf').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('mi').textContent='Je regarde…';mvus=[];
  try{if(f.type.startsWith('image/')){mimg=await createImageBitmap(f);$('mb').hidden=true;$('mi').textContent=''}
    else{if(mvid.src)URL.revokeObjectURL(mvid.src);const m=attendre(mvid,'loadeddata');mvid.src=URL.createObjectURL(f);await m;const d=mvid.duration;$('mr').max=d;const T0=[];
      for(let i=0;i<14;i++){await allerA(d*(i+.5)/14);T0.push({t:mvid.currentTime,n:note(),c:copie(200)});$('mi').textContent=`Je cherche les images nettes : ${Math.round((i+1)/14*100)} %`}
      mvus=T0.sort((a,b)=>b.n-a.n).slice(0,6).sort((a,b)=>a.t-b.t);$('mb').hidden=false;$('mi').textContent='Les six images les plus nettes et colorées. Choisis, ou cherche avec le curseur.';const b=[...T0].sort((a,b)=>b.n-a.n)[0];await prendreI(b.t)}
    $('mg').innerHTML='';mvus.forEach((v,i)=>{const b=document.createElement('button');b.className='vi';b.setAttribute('aria-label','Image à '+mn(v.t));b.append(v.c);b.onclick=()=>prendreI(v.t);$('mg').append(b)});dMin3()}
  catch{$('mi').textContent='Ce fichier ne se lit pas ici. Essaie en MP4, JPEG ou PNG.'}};
const allerA=async t=>{if(Math.abs(mvid.currentTime-t)<.01)return;const s=attendre(mvid,'seeked');mvid.currentTime=t;await s};
const copie=w=>{const c=document.createElement('canvas');c.width=w;c.height=Math.round(w*9/16);couvre(c.getContext('2d'),mvid,0,0,c.width,c.height);return c};
function note(){const c=copie(96),d=c.getContext('2d').getImageData(0,0,96,54).data;let n=0,l=0,s=0;const g=i=>d[i]*.3+d[i+1]*.6+d[i+2]*.1;for(let y=1;y<53;y++)for(let x=1;x<95;x++){const i=(y*96+x)*4,v=g(i);n+=Math.abs(4*v-g(i-4)-g(i+4)-g(i-384)-g(i+384));l+=v;s+=Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])}const k=4888;return n/k+s/k*.4-Math.abs(l/k-125)*.35}
async function prendreI(t){await allerA(t);$('mr').value=t;mimg=await createImageBitmap(copie(1280));dMin3()}
let mtm;$('mr').oninput=()=>{clearTimeout(mtm);mtm=setTimeout(()=>prendreI(+$('mr').value),120)};
function reglM(){return{img:mimg||decor,txt:$('mt').value.trim(),coul:hex($('mc9').value,'#2f5a17'),lo:logoImg($('lm').value),pos:$('lq').value,fi:$('lt').value==='f'}}
function dMin3(){if(vue!=='shorts'||sh!=='mini')return;const o=reglM();if(!o.img)return;[0,1,2].forEach(s=>{const c=$('v'+s);peindre(c.getContext('2d'),c.width,c.height,{...o,s});c.parentNode.setAttribute('aria-pressed',s===choix)});$('mex').hidden=!!mimg}
$('mt').oninput=$('mc9').oninput=$('lq').onchange=$('lt').onchange=dMin3;$('lm').onchange=()=>{$('lm').dataset.v=$('lm').value;dMin3()};
$('mvv').onclick=e=>{const b=e.target.closest('[data-v3]');if(b){choix=+b.dataset.v3;dMin3()}};
const grande=(W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;peindre(c.getContext('2d'),W,H,{...reglM(),s:choix});return c};
$('mk').onclick=()=>{const p=S.projets[mp];if(!p)return say('Choisis d\'abord un projet.');const o=S.minis[mp]||null;if(put('minis',mp,{i:grande(320,180).toDataURL('image/jpeg',.72)}))say('Miniature gardée sur la carte du projet.',()=>put('minis',mp,o))};
$('ml').onclick=()=>grande(1280,720).toBlob(b=>garder(propre($('mt').value)+' miniature.jpg',b),'image/jpeg',.92);
document.fonts?.ready.then(()=>{for(const k in FM)delete FM[k];dMin3()});
