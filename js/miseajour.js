// Prévient sur l'accueil quand une version plus récente est en ligne
const numero=h=>h.match(/id="ver"[^>]*><small>Version ([\d.]+)</)?.[1],ici=numero($('ver').outerHTML);
const plusRecent=(a,b)=>{const x=a.split('.'),y=b.split('.');for(let i=0;i<3;i++){const d=(+x[i]||0)-(+y[i]||0);if(d)return d>0}return false};
let vue9=0,tard='',sur=false;
// La page est relue en ligne sans passer par la mémoire du navigateur, qui garde au passage la version fraîche
async function enLigne(){const r=await fetch(location.pathname+location.search,{cache:'reload'});return r.ok?numero(await r.text()):null}
async function guetter(){if(window.claude||Date.now()-vue9<6e5)return;vue9=Date.now();
  try{const n=await enLigne();if(!n||n===tard||!plusRecent(n,ici))return;
    sur=false;$('mat').textContent=`Version ${n}. Tes projets et tes réglages restent en place.`;$('maj').dataset.n=n;$('maj').hidden=false}
  catch{vue9=0}} // hors ligne : on réessaiera
$('man').onclick=()=>{tard=$('maj').dataset.n;$('maj').hidden=true};
$('mao').onclick=async()=>{
  if(expo)return say('Un Short est en cours de fabrication. Attends qu\'il soit fini.');
  if(sorties9.length&&!sur){sur=true;$('mat').textContent='Tes Shorts fabriqués et pas encore enregistrés seront perdus. Touche encore « Mettre à jour » pour continuer.';return}
  $('mao').disabled=true;
  try{const n=await enLigne();if(n&&plusRecent(n,ici)){location.reload();return}say('La nouvelle version n\'est pas encore prête. Réessaie dans quelques minutes.')}
  catch{say('Pas de connexion. Réessaie quand tu auras internet.')}
  $('mao').disabled=false};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)guetter()});
guetter();
