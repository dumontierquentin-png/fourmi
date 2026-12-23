// Envoi en direct : les deux applis sont ouvertes, et l'une remplace les données de l'autre.
// Le serveur public de PeerJS met seulement les deux appareils en relation. Rien n'y est stocké,
// et tout ce qui passe est chiffré avec le code de liaison.
const LIEN='fourmi-lien',ALPHA='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sans I, O, 0 ni 1, trop faciles à confondre
const mobile=/Android|iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
const AUTRE=mobile?'ton ordi':'ton téléphone';
// lie9 : {code, role, lie, vu}. « vu » est l'empreinte des données au dernier envoi réussi
let lie9=null,poste=null,cles=null,etat9='',envoi9=false,echouer=null,retard=2000,relance=null,cache9=0;
try{lie9=JSON.parse(G(LIEN))}catch{}

const garderLien=l=>{lie9=l;return P0(LIEN,l&&JSON.stringify(l))};
const alea=()=>b64(crypto.getRandomValues(new Uint8Array(16)));
const nouveauCode=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(n=>ALPHA[n%32]).join('');
const joli=c=>c.match(/.{4}/g).join(' ');
async function empreinte(c){return b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([c.donnees,c.photo]))))}
const vide=c=>!c.photo&&COL.every(k=>k==='reglages'||!Object.keys(c.donnees[k]).length);

async function deriver(code){
  const id='fourmi-'+(await hash(code,btoa('fourmi-adresse'))).replace(/[^A-Za-z0-9]/g,'');
  const cle=await crypto.subtle.importKey('raw',un(await hash(code,btoa('fourmi-secret'))),'AES-GCM',false,['encrypt','decrypt']);
  return{id,cle}}
async function chiffrer(cle,o){const iv=crypto.getRandomValues(new Uint8Array(12));
  return{iv,x:new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},cle,new TextEncoder().encode(JSON.stringify(o))))}}
async function dechiffrer(cle,m){
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(m.iv)},cle,new Uint8Array(m.x))))}

// La bibliothèque n'est chargée que si on se sert de l'envoi en direct
let biblio=null;
const charger=()=>biblio??=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='js/peerjs.min.js?v=1.5.5';s.onload=ok;s.onerror=()=>{biblio=null;s.remove();ko('reseau')};document.head.append(s)});

// Se met à l'écoute, et y revient tout seul après une coupure
function raccrocher(){clearTimeout(relance);poste?.destroy();poste=null;etat9=''}
function replanifier(){clearTimeout(relance);relance=setTimeout(ecouter,retard);retard=Math.min(retard*2,60000)}
async function ecouter(){
  clearTimeout(relance);const l=lie9;if(!l)return;
  if(poste&&!poste.destroyed){if(poste.disconnected)poste.reconnect();return}
  try{await charger();const c=await deriver(l.code);if(lie9?.code!==l.code||poste&&!poste.destroyed)return;cles=c}
  catch{etat9='coupe';dDirect();return replanifier()}
  const p=poste=new Peer(`${cles.id}-${l.role}`,{debug:0,...window.fourmiPeer});
  const actuel=()=>p===poste;
  p.on('open',()=>{if(actuel()){etat9='pret';retard=2000;dDirect()}});
  p.on('connection',c=>recevoir(c,cles.cle));
  p.on('error',e=>{if(actuel()&&e.type==='peer-unavailable')echouer?.('absent')});
  for(const ev of['disconnected','close'])p.on(ev,()=>{if(actuel()){etat9='coupe';dDirect();replanifier()}})}
async function posteOuvert(){
  ecouter();
  for(let i=0;i<60;i++){if(poste?.open)return poste;await new Promise(r=>setTimeout(r,200))}
  throw 'reseau'}

// Côté qui envoie : l'autre donne un défi, on répond avec les données, il dit ce qu'il en a fait
async function dialogue(type,contenuTexte){
  const p=await posteOuvert(),{id,cle}=cles,n=alea();
  return new Promise((ok,ko)=>{
    const c=p.connect(`${id}-${lie9.role==='a'?'b':'a'}`,{reliable:true});
    let fini=false,t;
    const fin=(f,v)=>{if(fini)return;fini=true;clearTimeout(t);echouer=null;c.close();f(v)};
    const delai=(ms,m)=>{clearTimeout(t);t=setTimeout(()=>fin(ko,m),ms)};
    delai(25000,'chemin');echouer=m=>fin(ko,m);
    c.on('data',async d=>{
      let m;try{m=await dechiffrer(cle,d)}catch{return fin(ko,'chemin')}
      if(m.defi){delai(60000,'coupe');return c.send(await chiffrer(cle,{defi:m.defi,n,type,contenu:contenuTexte}))}
      if(m.n!==n)return;
      if(m.r==='question'){delai(180000,'coupe');return say(`Réponds à la question affichée sur ${AUTRE}.`)}
      m.r==='ok'?fin(ok):fin(ko,m.r)});
    c.on('close',()=>fin(ko,'coupe'));c.on('error',()=>fin(ko,'chemin'))})}

const POURQUOI={
  reseau:'Pas de connexion pour l\'instant. Vérifie internet et réessaie. Sinon, la sauvegarde par fichier marche toujours.',
  absent:`Je ne trouve pas ${AUTRE}. Ouvre la fourmi dessus, puis réessaie.`,
  chemin:'Les deux appareils n\'arrivent pas à se parler. Mets-les sur le même wifi et réessaie.',
  coupe:`La connexion s'est coupée. Regarde sur ${AUTRE} si c'est arrivé, sinon réessaie.`,
  verrou:`Déverrouille d'abord la fourmi sur ${AUTRE}, puis réessaie.`,
  occupe:`Ferme la fenêtre ouverte dans la fourmi sur ${AUTRE}, puis réessaie.`,
  version:'Mets la fourmi à jour sur les deux appareils, puis réessaie.',
  non:`Envoi refusé sur ${AUTRE}. Rien n'a changé.`,
  echec:`Pas enregistré sur ${AUTRE} : rien n'y a changé.`};
const raison=e=>POURQUOI[e]||POURQUOI.coupe;

async function envoyer(){
  if(envoi9||!pret())return;
  envoi9=true;dDirect();
  try{const c=contenu(),e=await empreinte(c);
    await dialogue('envoi',JSON.stringify(c));
    garderLien({...lie9,vu:e});say(`C'est arrivé sur ${AUTRE}.`)}
  catch(e){say(raison(e))}
  envoi9=false;dDirect()}

// Côté qui reçoit
function recevoir(c,cle){
  const defi=alea();let vu=false;
  c.on('open',async()=>c.send(await chiffrer(cle,{defi})));
  c.on('data',async d=>{
    if(vu)return;vu=true;
    let m;try{m=await dechiffrer(cle,d);if(m.defi!==defi)throw 0}catch{return c.close()}
    const dire=async r=>{const x=await chiffrer(cle,{r,n:m.n});if(c.open)c.send(x)};
    if(m.type==='lien'){garderLien({...lie9,lie:true});say(`C'est relié avec ${AUTRE}.`);dDirect();return dire('ok')}
    if(m.type!=='envoi')return dire('version');
    if(document.documentElement.classList.contains('lk'))return dire('verrou');
    if(!ready||envoi9||document.querySelector('dialog[open]'))return dire('occupe');
    let x;try{x=ouvrirSauvegarde(m.contenu)}catch{return dire('version')}
    const ici=contenu(),e=await empreinte(ici);
    // Des changements jamais envoyés seraient perdus : on demande avant
    if(!vide(ici)&&e!==lie9.vu&&e!==await empreinte(x)){dire('question');if(!await demander(x))return dire('non')}
    const av=contenu();
    if(!remettre(x))return dire('echec');
    garderLien({...lie9,lie:true,vu:await empreinte(contenu())});dDirect();
    say(`Reçu de ${AUTRE} : ${resume(x.donnees)}.`,()=>{if(remettre(av))say('Tout est revenu comme avant.')});
    dire('ok')})}
function demander(x){return new Promise(ok=>{
  $('re1').textContent=`Ce qui arrive de ${AUTRE} : ${resume(x.donnees)}.`;
  $('re2').textContent=`Ce qu'il y a ici : ${resume(contenu().donnees)}, avec des changements jamais envoyés. Ils seront remplacés.`;
  let oui=false;$('reo').onclick=()=>{oui=true;$('rec').close()};$('rex').onclick=()=>$('rec').close();
  $('rec').onclose=()=>ok(oui);$('rec').showModal()})}

// Relier les deux appareils, une seule fois
$('dco').onclick=()=>{raccrocher();if(!garderLien({code:nouveauCode(),role:'a'})){lie9=null;say('Ton navigateur refuse de garder le code.')}dDirect();ecouter()};
$('dfo').onsubmit=async e=>{
  e.preventDefault();if(envoi9)return;
  const code=$('dci').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(code.length!==12||[...code].some(x=>!ALPHA.includes(x)))return say('Le code fait 12 caractères. Vérifie-le sur l\'autre appareil.');
  raccrocher();lie9={code,role:'b'};envoi9=true;dDirect();
  try{await dialogue('lien');
    if(!garderLien({...lie9,lie:true}))throw 'memoire';
    $('dci').value='';say(`C'est relié avec ${AUTRE}.`)}
  catch(x){raccrocher();lie9=null;
    say(x==='absent'?`Je ne trouve pas ${AUTRE}. Vérifie le code, et laisse-le affiché dessus.`:x==='memoire'?'Ton navigateur refuse de garder le code.':raison(x))}
  envoi9=false;dDirect()};
$('dde').onclick=()=>{if(envoi9)return;raccrocher();garderLien(null);dDirect();say('Les appareils ne sont plus reliés. Tes données restent sur chacun.')};
$('den').onclick=$('dac').onclick=envoyer;

function dDirect(){
  const l=lie9,relie=!!l?.lie;
  $('dli').hidden=!!l&&!(l.role==='b'&&!relie);$('dat').hidden=!l||relie||l.role==='b';$('dok').hidden=!relie;$('daz').hidden=!relie;
  if(l&&!relie)$('dcd').textContent=joli(l.code);
  $('dre').disabled=$('dco').disabled=envoi9;$('dre').textContent=envoi9?'Je cherche…':'Relier';
  for(const b of['den','dac']){$(b).disabled=envoi9;$(b).textContent=envoi9?'Envoi en cours…':`Envoyer vers ${mobile?'mon ordi':'mon téléphone'}`}
  $('det').textContent=etat9==='pret'?'Prêt à envoyer et à recevoir.':etat9==='coupe'?'Pas de connexion pour l\'instant, je réessaie tout seul.':'Connexion en cours…';
  $('dan').hidden=!l||l.role==='b'&&!relie;$('dde').textContent=relie?'Ne plus relier':'Annuler'}

// Au retour sur l'appli, la connexion a pu mourir sans prévenir
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){cache9=Date.now();return}
  if(!lie9||envoi9)return;retard=2000;
  if(poste?.open&&Date.now()-cache9>20000)poste.disconnect();
  ecouter()});
addEventListener('online',()=>{retard=2000;ecouter()});
if(window.claude)document.querySelector('[data-rt=direct]').hidden=true;else{dDirect();ecouter()}
