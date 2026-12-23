// Atelier Shorts : tout se passe sur l'appareil, la vidéo n'est envoyée nulle part
let sh='ext',sp='',sf=null,moments=[],sorties9=[],expo=null,son=null,dls=null;
window.claude?.use?.('downloads').then(x=>dls=x).catch(()=>{});
const sv=$('sv'),sc=$('sc'),mn=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`,attendre=(o,e)=>new Promise((r,j)=>{o.addEventListener(e,r,{once:true});o.addEventListener('error',()=>j(o.error),{once:true})});
const lire9=()=>({a:+$('sa').value,b:+$('sb9').value});
function dShorts(){
  document.querySelectorAll('[data-sh]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.sh===sh));$('se').hidden=sh!=='ext';$('sm').hidden=sh!=='mini';
  const P=all('projets'),o=p=>option(p.id,p.titre),L=P.filter(p=>p.st===3&&rub(p)!=='shorts').sort((a,b)=>(a.date||'')>(b.date||'')?-1:1).slice(0,60);
  if(sp&&!L.some(p=>p.id===sp)&&S.projets[sp])L.unshift({...S.projets[sp],id:sp});
  if(document.activeElement!==$('ss')){$('ss').innerHTML=option('','Aucune')+L.map(o).join('');$('ss').value=sp;if(!$('ss').value)sp=''}
  listeLogos('lg');dMini(P)}
$('ss').onchange=()=>sp=$('ss').value;
$('sf').onchange=async e=>{const f=e.target.files[0];if(!f)return;sf=f;moments=[];if(sv.src)URL.revokeObjectURL(sv.src);sv.src=URL.createObjectURL(f);$('sq').textContent='Ouverture…';
  try{await attendre(sv,'loadedmetadata')}catch{$('sq').textContent='Ce format ne se lit pas dans ce navigateur. Exporte ta vidéo en MP4 (H.264).';return}
  if(!isFinite(sv.duration)){sv.currentTime=1e7;await attendre(sv,'seeked');sv.currentTime=0}
  const d=sv.duration;for(const i of['sa','sb9'])$(i).max=d;$('sa').value=0;$('sb9').value=Math.min(d,+$('sd').value);$('sw').hidden=false;$('sq').textContent=`${f.name}, ${mn(d)}. Elle reste sur ton appareil.`;bornes();dMom();boucle()};
function bornes(){const{a,b}=lire9();$('st9').textContent=`De ${mn(a)} à ${mn(b)}, soit ${Math.round(b-a)} secondes`}
$('sa').oninput=()=>{const l=+$('sd').value;if(+$('sb9').value<=+$('sa').value+1||+$('sb9').value-$('sa').value>180)$('sb9').value=+$('sa').value+l;sv.currentTime=+$('sa').value;bornes()};
$('sb9').oninput=()=>{if(+$('sb9').value<=+$('sa').value+1)$('sa').value=Math.max(0,$('sb9').value-1);sv.currentTime=+$('sb9').value;bornes()};
$('sd').onchange=()=>{$('sb9').value=Math.min(sv.duration||0,+$('sa').value+ +$('sd').value);moments=[];dMom();bornes()};
const dMom=()=>$('sl').innerHTML=moments.map((m,i)=>`<button class="b" data-mom="${i}">${mn(m.a)} à ${mn(m.b)}</button>`).join('')+(moments.length>1?`<button class="b p" data-mom="tous">Créer les ${moments.length} Shorts</button>`:'');
$('sl').onclick=async e=>{const i=e.target.dataset.mom;if(i==null||expo)return;
  if(i==='tous'){for(const m of moments){if(!await exporter(m.a,m.b))break}return}
  const m=moments[i];$('sa').value=m.a;$('sb9').value=m.b;bornes();sv.currentTime=m.a;sv.play()};
// Repère les passages où le son monte : cris, rires, réactions
$('sg').onclick=async()=>{
  if(!sf)return;if(sf.size>4e8){$('si').textContent='Vidéo trop lourde pour l\'écoute automatique (plus de 400 Mo). Choisis le passage à la main.';return}
  $('sg').disabled=true;$('si').textContent='J\'écoute la vidéo…';
  try{const A=await new OfflineAudioContext(1,1,16000).decodeAudioData(await sf.arrayBuffer()),d=A.getChannelData(0),pas=A.sampleRate/4|0,n=d.length/pas|0,R=new Float32Array(n);
    for(let i=0;i<n;i++){let s=0;for(let j=i*pas;j<(i+1)*pas;j+=2)s+=d[j]*d[j];R[i]=Math.sqrt(s/pas*2)}
    moments=trouver(R,+$('sd').value,A.duration);$('si').textContent=moments.length?'Les passages où ça bouge le plus, d\'après le son. Écoute-les avant de choisir.':'Rien ne ressort. Choisis le passage à la main.';dMom()}
  catch{$('si').textContent='Je n\'arrive pas à lire le son de cette vidéo. Choisis le passage à la main.'}$('sg').disabled=false};
function trouver(R,l,duree){
  const w=l*4|0,n=R.length;if(n<=w)return[{a:0,b:duree}];const t=[...R].sort((a,b)=>a-b),med=t[n>>1]||1e-4,sc=[];
  let s=0;const x=i=>Math.max(0,R[i]/med-1.3);for(let i=0;i<n;i++){s+=x(i);if(i>=w)s-=x(i-w);if(i>=w-1)sc.push([s,i-w+1])}
  const o=[];for(const[v,i]of sc.sort((a,b)=>b[0]-a[0])){if(v<=0||o.length>4)break;if(o.every(m=>Math.abs(m-i)>=w))o.push(i)}
  return o.map(i=>{let k=i;for(let j=Math.max(0,i-6);j<=i;j++)if(R[j]<R[k])k=j;return{a:k/4,b:Math.min(duree,k/4+l)}}).sort((a,b)=>a.a-b.a)}
// Image verticale
const flou=document.createElement('canvas');flou.width=36;flou.height=64;
function lignes(c,t,w){const L=[];let l='';for(const m of t.split(/\s+/)){const x=l?l+' '+m:m;if(l&&c.measureText(x).width>w){L.push(l);l=m}else l=x}if(l)L.push(l);return L}
function texte9(c,t,W,y,s){if(!t)return;c.font=`600 ${s}px Fredoka,Figtree,sans-serif`;c.textAlign='center';c.lineJoin='round';lignes(c,t,W*.86).slice(0,3).forEach((l,i)=>{c.lineWidth=s*.24;c.strokeStyle='#10190c';c.strokeText(l,W/2,y+i*s*1.12);c.fillStyle='#fff';c.fillText(l,W/2,y+i*s*1.12)})}
function image9(c,W,H){
  const w=sv.videoWidth,h=sv.videoHeight;if(!w)return;const r=W/H;
  if($('sk').value==='entier'&&w/h>r){const f=flou.getContext('2d'),q=h*r;f.drawImage(sv,(w-q)/2,0,q,h,0,0,36,64);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(flou,0,0,W,H);c.fillStyle='#0009';c.fillRect(0,0,W,H);const z=W*h/w;c.drawImage(sv,0,(H-z)/2,W,z)}
  else if(w/h>r){const q=h*r;c.drawImage(sv,(w-q)*$('sx').value,0,q,h,0,0,W,H)}
  else{const q=w/r;c.drawImage(sv,0,(h-q)/2,w,q,0,0,W,H)}
  if($('lw').checked)poser(c,logoImg($('lg').value),W,H,$('lc').value,W*.24,.75);
  texte9(c,$('s1').value.trim(),W,H*.13,W*.085);texte9(c,$('s2').value.trim(),W,H*.8,W*.058)}
// Écran avec le logo en grand, au début ou à la fin
function carte9(c,W,H,x){const i=logoImg($('lg').value);if(!i)return image9(c,W,H);const f=flou.getContext('2d'),w=sv.videoWidth,h=sv.videoHeight,q=Math.min(w,h*9/16);if(w)f.drawImage(sv,(w-q)/2,0,q,h,0,0,36,64);c.imageSmoothingQuality='high';c.drawImage(flou,0,0,W,H);c.fillStyle='#000a';c.fillRect(0,0,W,H);
  const e=1-(1-Math.min(1,x*3))**3,k=Math.min(W*.66/i.width,H*.4/i.height)*(.7+.3*e);c.save();c.globalAlpha=e;c.drawImage(i,(W-i.width*k)/2,(H-i.height*k)/2,i.width*k,i.height*k);c.restore()}
let vuC=0;const avecL=k=>$(k).checked&&!!logoImg($('lg').value);
$('lg').onchange=()=>{$('lg').dataset.v=$('lg').value};for(const k of['ld','lz'])$(k).onchange=()=>{if(avecL(k))vuC=Date.now()};
let tourne=0;function boucle(){if(tourne)return;const f=()=>{if(vue!=='shorts'||sh!=='ext'||!sf){tourne=0;return}const xc=(Date.now()-vuC)/1500;if(!expo){xc<1?carte9(sc.getContext('2d'),sc.width,sc.height,xc):image9(sc.getContext('2d'),sc.width,sc.height)}const{b}=lire9();if(!expo&&!sv.paused&&sv.currentTime>=b&&sv.currentTime<b+.6)sv.pause();tourne=requestAnimationFrame(f)};tourne=requestAnimationFrame(f)}
$('sp9').onclick=()=>{sv.currentTime=lire9().a;sv.play()};
$('so').onclick=()=>{const{a,b}=lire9();exporter(a,b)};$('sn').onclick=()=>expo?.arret?.();
async function exporter(a,b){
  const M=['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm','video/mp4'].find(x=>window.MediaRecorder?.isTypeSupported(x));
  if(!M||!sc.captureStream){$('si').textContent='Ce navigateur ne sait pas fabriquer de vidéo. Essaie avec Chrome.';return false}
  const deb=avecL('ld')?1.5:0,ter=avecL('lz')?2:0,tot=Math.min(b-a,179-deb-ter)+deb+ter;b=a+tot-deb-ter;expo={};$('so').disabled=true;$('sn').hidden=false;const c=sc.getContext('2d'),W0=sc.width;sc.width=720;sc.height=1280;
  try{
    if(!son){const x=new AudioContext,s=x.createMediaElementSource(sv),g=x.createGain(),d=x.createMediaStreamDestination();s.connect(g).connect(x.destination);s.connect(d);son={x,g,d}}
    await son.x.resume();son.g.gain.value=0;sv.pause();const vu=attendre(sv,'seeked');sv.currentTime=a;await vu;image9(c,720,1280);
    const R=new MediaRecorder(new MediaStream([...sc.captureStream(30).getVideoTracks(),...son.d.stream.getAudioTracks()]),{mimeType:M,videoBitsPerSecond:8e6}),q=[];R.ondataavailable=e=>e.data.size&&q.push(e.data);
    const fin=attendre(R,'stop');let ok=true;expo.arret=()=>{ok=false;if(R.state!=='inactive')R.stop()};const pc=t=>$('si').textContent=`Fabrication : ${Math.min(100,Math.round(t/tot*100))} %. Garde cet onglet ouvert.`,ecran=(d,t0)=>new Promise(r=>{const z=performance.now(),f=()=>{const t=(performance.now()-z)/1000;if(R.state==='inactive'||t>=d)return r();carte9(c,720,1280,t/d);pc(t0+t);setTimeout(f,33)};f()});
    R.start(500);if(deb)await ecran(deb,0);if(ok)await sv.play();
    await new Promise(r=>{const f=()=>{if(R.state==='inactive')return r();image9(c,720,1280);pc(deb+sv.currentTime-a);if(sv.currentTime>=b||sv.ended)return r();setTimeout(f,document.hidden?250:33)};f()});
    sv.pause();if(ok&&ter)await ecran(ter,tot-ter);if(R.state!=='inactive')R.stop();await fin;if(!ok){$('si').textContent='Arrêté.';return false}
    const blob=new Blob(q,{type:M.split(';')[0]}),ext=M.includes('mp4')?'mp4':'webm';sorties9.unshift({blob,u:URL.createObjectURL(blob),ext,a,b,t:$('s1').value.trim()||'Short',src:sp});$('si').textContent='C\'est prêt, regarde plus bas.';dRes();return true}
  catch{$('si').textContent='La fabrication a échoué. Essaie un passage plus court.';return false}
  finally{if(son)son.g.gain.value=1;expo=null;$('so').disabled=false;$('sn').hidden=true;boucle()}}
function dRes(){$('sr').innerHTML=sorties9.map((r,i)=>`<article class="tu"><video src="${r.u}" controls playsinline></video><h3>${E(r.t)}</h3><p>${mn(r.a)} à ${mn(r.b)}, ${(r.blob.size/1e6).toFixed(1)} Mo, ${r.ext.toUpperCase()}</p><footer><button class="b p" data-res="g|${i}">Enregistrer</button><button class="b" data-res="p|${i}">Créer le projet</button></footer></article>`).join('')}
$('sr').onclick=e=>{const d=e.target.dataset.res;if(!d)return;const[k,i]=d.split('|'),r=sorties9[i];
  if(k==='g')garder(`${propre(r.t)}.${r.ext}`,r.blob);
  else{const o=S.projets[r.src];fiche('projets',null,{titre:r.t==='Short'?'':r.t,rub:'shorts',st:2,txt:(o?`Tiré de « ${o.titre} »`:'Extrait')+`, de ${mn(r.a)} à ${mn(r.b)}.`})}};
const propre=t=>(t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w -]/g,'').trim()||'fourmi').slice(0,60);
async function garder(nom,blob){
  if(!dls&&!window.claude){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nom;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);return say('Fichier enregistré dans tes téléchargements.')}
  if(!dls)return say('L\'enregistrement de fichiers n\'est pas encore activé sur cette page.');
  try{await dls.save({filename:nom,data:blob});say('Fichier enregistré.')}catch(e){if(e?.code!=='declined')say('Enregistrement impossible ici. Essaie depuis un ordinateur.')}}
