// Sauvegarde : toutes les données dans un fichier, à recharger ici ou sur un autre appareil
const objet=x=>!!x&&typeof x==='object'&&!Array.isArray(x),texte=x=>x==null||typeof x==='string';
// Les vraies données, même pendant la démonstration
function contenu(){const d=JSON.parse(JSON.stringify({...S,...vrai}));delete d.reglages.demo;return{appli:'fourmi-du-net',format:1,date:new Date().toISOString(),donnees:d,photo}}
const pret=()=>ready||(say('Une seconde, tes données chargent encore.'),false);
async function sauvegarder(){if(!pret())return;
  const nom=`fourmi-sauvegarde-${iso(new Date)}.json`,f=new File([JSON.stringify(contenu())],nom,{type:'application/json'});
  // Sur iPhone, l'appli installée gère mal les téléchargements : on passe par le menu Partager
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
  if(ios&&!window.claude&&navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});return say('Vérifie que le fichier est bien là où tu l\'as rangé.')}catch(e){if(e?.name==='AbortError')return say('Sauvegarde annulée.')}
  garder(nom,f)}

// Contrôle complet du fichier avant de toucher à quoi que ce soit
const VALIDE={projets:p=>typeof p.titre==='string'&&[0,1,2,3].includes(p.st)&&['rub','sub','txt','dt','dm','date'].every(k=>texte(p[k])),
  cats:c=>typeof c.nom==='string'&&(c.subs==null||Array.isArray(c.subs)&&c.subs.every(x=>typeof x==='string')),
  tutos:t=>['titre','url','cat','desc'].every(k=>texte(t[k])),
  sorties:s=>s.items==null||Array.isArray(s.items)&&s.items.every(x=>objet(x)&&typeof x.d==='string'&&typeof x.t==='string'),
  minis:m=>texte(m.i),logos:l=>typeof l.img==='string'&&texte(l.nom)};
function ouvrirSauvegarde(t){let x;try{x=JSON.parse(t.replace(/^\ufeff/,''))}catch{throw 'Ce fichier n\'est pas une sauvegarde de la fourmi, ou il est abîmé.'}
  if(!objet(x)||x.appli!=='fourmi-du-net'||!objet(x.donnees))throw 'Ce fichier n\'est pas une sauvegarde de la fourmi.';
  if(x.format!==1)throw 'Cette sauvegarde vient d\'une version plus récente. Ferme l\'appli, rouvre-la et réessaie.';
  const d={};for(const c of COL){const v=x.donnees[c]??{};if(!objet(v)||!Object.values(v).every(o=>objet(o)&&(VALIDE[c]?.(o)??true)))throw 'Cette sauvegarde est abîmée. Rien n\'a été changé.';d[c]=v}
  delete d.reglages.demo;
  return{date:x.date,donnees:d,photo:/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(x.photo||'')?x.photo:null}}
function resume(d){const n=c=>Object.keys(d[c]).length,s=Object.values(d.sorties).reduce((a,y)=>a+(y.items?.length||0),0);
  return[[n('projets'),'projet'],[s,'ancienne vidéo','anciennes vidéos'],[n('tutos'),'tuto ajouté','tutos ajoutés'],[n('logos'),'logo']].filter(x=>x[0]).map(([k,a,b])=>`${k} ${k>1?b||a+'s':a}`).join(', ')||'aucun projet'}

// Remplace tout, ou rien si l'enregistrement est refusé
function remettre({donnees:d,photo:ph}){
  const PH='fourmi-photo';
  if(!db){let a,b;try{a=localStorage.getItem(LS);b=localStorage.getItem(PH);localStorage.removeItem(PH);localStorage.setItem(LS,JSON.stringify({...loc,...d}));if(ph)localStorage.setItem(PH,ph)}
    catch(e){try{localStorage.removeItem(PH);if(a==null)localStorage.removeItem(LS);else localStorage.setItem(LS,a);if(b!=null)localStorage.setItem(PH,b)}catch{}echec(e);return false}}
  else try{ph?localStorage.setItem(PH,ph):localStorage.removeItem(PH)}catch{}
  demo(false);photo=ph;
  for(const c of COL){const ids=new Set([...Object.keys(S[c]),...Object.keys(d[c])]);S[c]=d[c];if(db)ids.forEach(i=>push(c,i))}
  fc=fsub='';oc=null;draw();return true}

let attente9=null;
$('svg').onclick=sauvegarder;
$('ecs').onclick=()=>{$('ech').close();sauvegarder()};$('ecx').onclick=()=>$('ech').close();
$('svf').onchange=async e=>{const f=e.target.files[0];if(!f)return;
  try{if(!pret())return;if(f.size>3e7)throw 'Ce fichier est trop gros pour être une sauvegarde de la fourmi.';
    const x=ouvrirSauvegarde(await f.text());
    // Le verrou a pu se refermer pendant le choix du fichier
    while(document.documentElement.classList.contains('lk'))await new Promise(r=>setTimeout(r,300));
    attente9=x;const j=new Date(x.date);
    $('sa1').textContent=`Dans le fichier${isNaN(j)?'':', du '+j.toLocaleString('fr-CH',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})} : ${resume(x.donnees)}.`;
    $('sa2').textContent=`Dans l'appli en ce moment : ${resume({...S,...vrai})}. Tout sera remplacé.`;$('sav').showModal()}
  catch(m){say(typeof m==='string'?m:'Ce fichier ne s\'ouvre pas.')}
  finally{e.target.value=''}};
$('sax').onclick=()=>$('sav').close();$('sav').onclose=()=>attente9=null;
$('sao').onclick=()=>{const x=attente9,av=contenu();$('sav').close();if(x&&remettre(x))say('Sauvegarde rechargée.',()=>{if(remettre(av))say('Tout est revenu comme avant.')})};
