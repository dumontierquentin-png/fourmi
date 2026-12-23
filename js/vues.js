// Affichage des onglets : seul l'onglet ouvert est redessiné
const VW=['accueil','calendrier','projets','shorts','tutos','reglages'];
const pastille=k=>`<i class="pt" style="background:${coulC(k)}"></i>`;
const option=(v,t)=>`<option value="${E(v)}">${E(t)}</option>`;
const actifs=()=>all('projets').map(p=>({...p,rub:rub(p)}));

function draw(){
  if(fc&&!cats().some(c=>c[0]===fc))fc='';
  ({accueil:dAccueil,calendrier:cal,projets:dProjets,shorts:dShorts,tutos:dTutos,reglages(){}})[vue]();
  $('demo').hidden=!vrai;look();
}

function dAccueil(){
  const P=actifs(),C=cats(),os=oc&&C.some(c=>c[0]===oc)?subs(oc):[];if(!os.length)oc=null;
  $('loges').innerHTML=C.map(([k,c])=>{const x=P.filter(p=>p.rub===k&&p.st<3).length;
    return `<button class="loge" data-rub="${E(k)}" title="${E(c.nom)}" style="--cc:${coulC(k)}"${subs(k).length?` aria-expanded="${oc===k}"`:''}>${ico(c.ico)}<strong>${E(c.nom)}</strong><span>${x?x+' en cours':'Rien en cours'}</span></button>`}).join('')
    +(C.length<MAX?`<button class="loge plus" data-new="cats" aria-label="Ajouter une catégorie">${ico('plus')}<strong>Ajouter</strong></button>`:'');
  const sg=oc+os.join('|');$('subs').hidden=!oc;document.querySelector('.hero').classList.toggle('ouvert',!!oc);
  if($('subs').dataset.k!==sg){$('subs').dataset.k=sg;
    $('subs').innerHTML=oc?os.map((x,i)=>`<button class="sb" data-go="${E(oc)}" data-sub="${E(x)}" style="--cc:${coulC(oc)};animation-delay:${i*50}ms">${E(x)}<small>${P.filter(p=>p.rub===oc&&same(p.sub,x)).length||'vide'}</small></button>`).join('')
      +`<button class="sb" data-go="${E(oc)}" data-sub="" style="--cc:${coulC(oc)};animation-delay:${os.length*50}ms">Tout</button>`:''}
  size();
  const td=iso(new Date),nx=P.filter(p=>p.st<3&&p.date).sort((a,b)=>a.date<b.date?-1:1);
  const li=(p,t)=>`<button class="row" data-ed="projets" data-id="${E(p.id)}">${pastille(p.rub)}<span>${E(p.titre)}</span><small class="soft">${t}</small></button>`;
  $('next').innerHTML=[...nx.filter(p=>p.date>=td),...nx.filter(p=>p.date<td)].slice(0,5).map(p=>li(p,`${E(ST[p.st])}, ${day(p.date)}`)).join('')||'<p class="soft">Donne une date à un projet et il apparaîtra ici.</p>';
  $('idees').innerHTML=P.filter(p=>!p.st).sort((a,b)=>(b.maj||0)-(a.maj||0)).slice(0,5).map(p=>li(p,E(nomP(p)))).join('')||'<p class="soft">Tes projets à l\'étape Idée apparaîtront ici.</p>';
  // La fourmi s'habille selon le dernier projet qui a bougé
  const d=P.filter(p=>p.maj).sort((a,b)=>b.maj-a.maj)[0]||nx[0];$('grande').className='scene av t'+(d?d.st:1);
  $('faux').hidden=!vrai;$('vraies').hidden=!!vrai;if(vrai)fauxStats();
}

function carte(p,i){
  const d=[];if(i&&i<3&&p[DK[i]])d.push(`${ST[i]} le ${day(p[DK[i]])}`);if(p.date)d.push(`${i===3?'Publié':'Sortie prévue'} le ${day(p.date)}`);
  const m=mini(p);
  return `<article class="c" data-drag="p|${E(p.id)}">${m?`<img src="${E(m)}" alt="" draggable="false">`:''}<span class="tag">${pastille(p.rub)}${E(nomP(p))}</span><h3>${E(p.titre)}</h3>${p.txt?`<p class="soft">${E(p.txt)}</p>`:''}${d.map(x=>`<small>${x}</small>`).join('<br>')}
  <footer><button class="b" data-ed="projets" data-id="${E(p.id)}">Modifier</button>${i?`<button class="b" data-mv="-1" data-id="${E(p.id)}" aria-label="Revenir à ${ST[i-1]}">←</button>`:''}${i<3?`<button class="b" data-mv="1" data-id="${E(p.id)}" aria-label="Passer à ${ST[i+1]}">→</button>`:''}${i===2?`<button class="b" data-mini="${E(p.id)}">Titre et miniature</button>`:''}${i===3&&p.rub!=='shorts'?`<button class="b" data-short="${E(p.id)}">Tirer un Short</button>`:''}</footer></article>`}

// Vidéo publiée en petit
function tuile(p){const m=mini(p);return `<article class="tuile" data-drag="p|${E(p.id)}"><button class="tp" data-ed="projets" data-id="${E(p.id)}">${m?`<img src="${E(m)}" alt="" draggable="false">`:`<span class="vide" style="background:${coulC(p.rub)}">${ico(cats().find(c=>c[0]===p.rub)?.[1].ico)}</span>`}<strong>${E(p.titre)}</strong><small class="soft">${pastille(p.rub)}${p.date?new Date(p.date+'T00:00').toLocaleDateString('fr-CH',{day:'numeric',month:'short',year:'2-digit'}):E(nomC(p.rub))}</small></button>${p.rub!=='shorts'?`<button class="ts" data-short="${E(p.id)}">Tirer un Short</button>`:''}</article>`}

function dProjets(){
  const P=actifs(),C=cats(),q=$('qp').value;
  $('fr').innerHTML=option('','Toutes les catégories')+C.map(([k,c])=>option(k,c.nom)).join('');$('fr').value=fc;$('mc').hidden=!fc;
  const FS=fc?subs(fc):[];$('fs').hidden=!FS.length;$('fs').innerHTML=option('','Toutes les sous-catégories')+FS.map(x=>option(x,x)).join('');fsub=FS.find(x=>same(x,fsub))||'';$('fs').value=fsub;
  let grand=false;$('kan').innerHTML=ST.map((s,i)=>{
    const L=P.filter(p=>p.st===i&&(!fc||p.rub===fc)&&(!fsub||same(p.sub,fsub))&&hit(q,p.titre,p.txt,p.sub));
    if(i===3)L.sort((a,b)=>(a.date||'')>(b.date||'')?-1:1);else L.sort((a,b)=>nomP(a).localeCompare(nomP(b),'fr')||((a[DK[i]]||a.date||'9')<(b[DK[i]]||b.date||'9')?-1:1));
    const t=`<h3><svg class="t${i}" viewBox="-60 -170 1100 1760" aria-hidden="true"><use href="#fourmi"/></svg><span>${s}</span><span class="soft">${L.length}</span></h3>`;
    if(i<3||L.length<3)return `<div class="col" data-drop="st|${i}">${t}${L.map(p=>carte(p,i)).join('')||'<small class="soft">Glisse un projet ici.</small>'}</div>`;
    grand=true;const g=X=>`<div class="tuiles">${X.map(tuile).join('')}</div>`;let c;
    if(!toutPub)c=g(L.slice(0,12))+(L.length>12?`<button class="b" data-tout="1">Voir les ${L.length} vidéos par mois</button>`:'');
    else{const M={};L.forEach(p=>(M[(p.date||'').slice(0,7)]??=[]).push(p));c='<button class="b" data-tout="0">Voir seulement les dernières</button>'+Object.entries(M).map(([m,X])=>`<h4>${m?new Date(m+'-01T00:00').toLocaleDateString('fr-CH',{month:'long',year:'numeric'}):'Sans date'}</h4>${g(X)}`).join('')}
    return `<div class="col pub" data-drop="st|3">${t}${c}</div>`}).join('');$('kan').classList.toggle('trois',grand);
}

function dTutos(){
  const X=[...T,...all('tutos').map(t=>({...t,type:'Ajouté',mine:1}))];
  $('cats').innerHTML=['',...CAT].map(c=>`<button class="b" data-cat="${c}" aria-pressed="${c===cat}">${c||'Tout'}</button>`).join('');
  $('tl').innerHTML=CAT.filter(c=>!cat||c===cat).map(c=>{const L=X.filter(t=>t.cat===c&&hit($('qt').value,t.titre,t.desc,c));
    return L.length?`<h3 class="gt">${c}</h3><div class="tl">${L.map(t=>`<article class="tu"><span class="tag">${E(t.type)}${t.an?', '+E(t.an):''}</span><h3>${/^https:\/\//.test(t.url)?`<a href="${E(t.url)}" target="_blank" rel="noopener">${E(t.titre)}</a>`:E(t.titre)}</h3><p>${E(t.desc)}</p><footer>${t.rub!=null&&!t.mine?`<button class="b" data-idee="${E(t.rub)}">Lancer un projet</button>`:''}<button class="b" data-vu="${E(t.id)}" aria-pressed="${!!S.vus[t.id]}">${S.vus[t.id]?'Vu':'Marquer comme vu'}</button>${t.mine?`<button class="b" data-ed="tutos" data-id="${E(t.id)}">Modifier</button>`:''}</footer></article>`).join('')}</div>`:''}).join('')||'<p class="soft">Aucun tuto ne correspond.</p>';
}

// Changer d'étape : flèches, glisser-déposer
function etape(id,st){
  const p=S.projets[id],k=DK[st];if(!p||p.st===st)return;const nw=st>p.st&&k&&(!p[k]||st===3&&p[k]>iso(new Date));
  if(!put('projets',id,{...p,st,maj:Date.now(),...(nw?{[k]:iso(new Date)}:{})}))return;
  if(st===3)confettis();
  say(nw?`${ST[st]} noté aujourd'hui dans le calendrier.`:`« ${p.titre} » : ${ST[st]}.`,nw?()=>fiche('projets',id):()=>put('projets',id,p),nw?'Changer la date':'Annuler');
}
function confettis(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const c=['#e43d3c','#ffc531','#8fbf3f','#2f8fb0','#f6efe2'],o=document.createElement('div');o.className='cf';document.body.append(o);
  for(let i=0;i<70;i++){const e=document.createElement('i');e.style.background=c[i%5];e.style.left=50+(Math.random()-.5)*30+'%';o.append(e);
    e.animate([{transform:'none',opacity:1},{transform:`translate(${(Math.random()-.5)*90}vw,${-20-Math.random()*50}vh) rotate(${Math.random()*500}deg)`,opacity:1,offset:.35,easing:'ease-in'},{transform:`translate(${(Math.random()-.5)*110}vw,50vh) rotate(${Math.random()*1200}deg)`,opacity:0}],{duration:1800+Math.random()*1200,easing:'ease-out',fill:'forwards'})}
  setTimeout(()=>o.remove(),3200);
}

const aller=v=>{location.hash==='#'+v?draw():location.hash=v};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.new)fiche(d.new,null,d.new==='cats'?{}:d.new==='projets'?{rub:fc||cats()[0]?.[0],sub:fsub}:{cat:cat||CAT[0]});
  else if(d.ed)fiche(d.ed,d.id);
  else if(d.mv)etape(d.id,S.projets[d.id].st+ +d.mv);
  else if(d.rub){if(subs(d.rub).length){oc=oc===d.rub?null:d.rub;draw()}else{fc=d.rub;fsub='';aller('projets')}}
  else if(d.go){fc=d.go;fsub=d.sub;oc=null;aller('projets')}
  else if('idee'in d)fiche('projets',null,{rub:d.idee||cats()[0]?.[0]});
  else if(d.tout){toutPub=d.tout==='1';draw()}
  else if(d.logos){rt='logos';aller('reglages')}
  else if(d.lx){const o=S.logos[d.lx];if(put('logos',d.lx,null))say('Logo retiré.',()=>put('logos',d.lx,o))}
  else if(d.lp){const o=S.logos[d.lp];put('logos',d.lp,{...o,ord:-Date.now()})}
  else if(d.mini){sh='mini';mp=d.mini;aller('shorts')}
  else if(d.short){sh='ext';sp=d.short;aller('shorts')}
  else if(d.sh){sh=d.sh;draw()}
  else if(d.jour){cj=d.jour;if(cj.slice(0,7)!==iso(cmo).slice(0,7))cmo=new Date(cj+'T00:00');draw()}
  else if(d.rt){rt=d.rt;look()}
  else if(d.set)setL(d.set,d.v);
  else if(d.vm)verrou(d.vm);
  else if(d.xs){const[y,i]=d.xs.split('|'),o=S.sorties[y],it=o.items.filter((_,n)=>n!=i);if(put('sorties',y,{items:it}))say('Vidéo retirée du calendrier.',()=>put('sorties',y,o))}
  else if('cat'in d){cat=d.cat;draw()}
  else if(d.vu)put('vus',d.vu,S.vus[d.vu]?null:{vu:1})});
$('mc').onclick=()=>fiche('cats',fc,cats().find(c=>c[0]===fc)[1]);
$('qp').oninput=$('qt').oninput=()=>draw();
$('fr').oninput=()=>{fc=$('fr').value;fsub='';draw()};$('fs').oninput=()=>{fsub=$('fs').value;draw()};
$('dstop').onclick=()=>put('reglages','demo',{on:0});
$('dgo').onclick=()=>{put('reglages','demo',{on:vrai?0:1});if(vrai)aller('accueil')};

let TB=1;
function size(){const L=$('loges'),n=L.children.length,W=L.clientWidth,H=L.clientHeight,g=W<500?8:14;if(!W)return;let d=0,c=1;
 for(let k=n;k;k--){const q=Math.ceil(n/k),x=Math.min((W-g*(k-1))/k,(H-g*(q-1))/q,176)*TB;if(x>d+.5){d=x;c=k}}
 c=Math.ceil(n/Math.ceil(n/c));d=Math.floor(d);L.style.setProperty('--d',d+'px');L.style.setProperty('--e',g+'px');L.style.paddingInline=Math.max(0,Math.floor((W-c*d-(c-1)*g)/2)-1)+'px';L.className=d<78?'s xs':d<118?'s':''}
new ResizeObserver(size).observe($('loges'));
addEventListener('pointermove',e=>{const p=document.querySelector('.scene .pu'),b=p.getBoundingClientRect();if(!b.width)return;const x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,l=Math.hypot(x,y)||1,k=Math.min(l/4,46);p.style.transform=`translate(${x/l*k}px,${y/l*k}px)`},{passive:true});
