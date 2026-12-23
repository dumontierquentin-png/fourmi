// Lecture et enregistrement des données
const COL=['projets','tutos','vus','cats','sorties','reglages','minis','logos'],FIXE=c=>c==='reglages'||c==='logos',S={};COL.forEach(c=>S[c]={});
let db=null,ready=false,cat='',dk=null,undo=null,tm;
const LS='fourmiliere';let loc={},vrai=null; // vrai : les vraies données, mises de côté pendant la démonstration
const lput=()=>{try{localStorage.setItem(LS,JSON.stringify({...loc,...S,...vrai}));return true}catch(e){echec(e);return false}};
// Enregistrement refusé : une fenêtre, car le petit message passerait derrière une fiche ouverte
const plein=e=>e?.name==='QuotaExceededError'||e?.name==='NS_ERROR_DOM_QUOTA_REACHED';
function echec(e){$('ect').textContent=plein(e)?"Il n'y a plus de place pour cette appli dans ton navigateur. Retire un logo ou de vieux projets, puis réessaie.":"Ton navigateur empêche l'appli d'enregistrer. Vérifie que tu n'es pas en navigation privée, puis réessaie.";if(!$('ech').open)$('ech').showModal()}
const pend={},run={};
const say=(t,u,l)=>{$('tt').textContent=t;$('tu').textContent=l||'Annuler';$('tu').hidden=!u;undo=u;$('toast').hidden=false;clearTimeout(tm);tm=setTimeout(()=>$('toast').hidden=true,7000)};
$('tu').onclick=()=>{$('toast').hidden=true;undo?.()};
async function push(c,id){const k=c+'/'+id;pend[k]=1;if(run[k])return;run[k]=1;
 try{while(pend[k]){pend[k]=0;const v=(vrai?.[c]||S[c])[id];if(v)await db.doc(k).set({...v});else await db.doc(k).delete()}}
 catch(e){say("Pas enregistré : tu n'as peut-être pas le droit de modifier cette page.")}
 delete pend[k];delete run[k]}
function put(c,id,v){if(!ready){say('Une seconde, tes données chargent encore.');return false}
 const av=S[c][id],mettre=x=>{if(x)S[c][id]=x;else delete S[c][id];if(c==='reglages'&&id==='demo')demo(x?.on)};
 mettre(v);if(vrai&&!FIXE(c)){draw();return true}
 let ok=true;if(db)push(c,id);else if(!(ok=lput()))mettre(av); // refusé : l'écran montre ce qui est vraiment enregistré
 draw();return ok}
function del(c,id,msg){const v=S[c][id];if(v&&put(c,id,null))say(msg,()=>put(c,id,v))}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const all=c=>Object.entries(S[c]).map(([id,v])=>({...v,id}));
const day=s=>s?new Date(s+'T00:00').toLocaleDateString('fr-CH',{day:'numeric',month:'long'}):'';
const hit=(q,...f)=>f.join(' ').toLowerCase().includes(q.trim().toLowerCase());
