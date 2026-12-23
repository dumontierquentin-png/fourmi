// Catégories, tutos et petites fonctions communes
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ic=p=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={clap:['Clap','<rect x="6" y="18" width="36" height="24" rx="3"/><path d="M6 18L40 8M14 16l5-6M25 13l5-6"/>'],etoile:['Étoile','<path d="M24 6l5.5 11.5L42 19l-9 9 2 13-11-6-11 6 2-13-9-9 12.500-1.500z"/>'],boite:['Carton','<path d="M6 16l18-8 18 8v18l-18 8-18-8zM6 16l18 8 18-8M24 24v18M15 12l18 8"/>'],tel:['Téléphone','<rect x="13" y="5" width="22" height="38" rx="4"/><path d="M21 18l8 5-8 5z"/>'],carte:['Cartes','<rect x="18" y="8" width="22" height="31" rx="3" transform="rotate(10 29 23)"/><path d="M15 12L8 14l6 28 13-2"/>'],pousse:['Plante','<path d="M24 42V20M24 26C10 26 8 16 8 10c10 0 16 5 16 16zM24 20c0-9 6-13 16-13 0 9-5 15-16 15M14 42h20"/>'],ciseaux:['Ciseaux','<circle cx="13" cy="36" r="6"/><circle cx="35" cy="36" r="6"/><path d="M17 31L33 7M31 31L15 7"/>'],micro:['Micro','<rect x="17" y="5" width="14" height="24" rx="7"/><path d="M10 23c0 18 28 18 28 0M24 37v7"/>'],coeur:['Cœur','<path d="M24 41C4 27 6 9 16 9c5 0 8 5 8 8 0-3 3-8 8-8 10 0 12 18-8 32z"/>'],plus:['Plus','<path d="M24 9v30M9 24h30"/>']};
const DEF={review:{nom:'Review',ico:'etoile',ord:0,coul:'#e2a01f'},unboxing:{nom:'Unboxing',ico:'boite',ord:1,coul:'#d9483b'},shorts:{nom:'Shorts',ico:'tel',ord:2,coul:'#2f8fb0'}};
const OLD={films:'review',collection:'unboxing',creation:'shorts'},MAX=12;
const cats=()=>Object.entries({...DEF,...S.cats}).filter(([,c])=>!c.off).sort((a,b)=>a[1].ord-b[1].ord);
const rub=p=>OLD[p.rub]||p.rub,nomC=k=>cats().find(c=>c[0]===k)?.[1].nom||'Sans catégorie';
const ico=k=>ic((IC[k]||IC.etoile)[1]);
const same=(a,b)=>(a||'').toLowerCase()===(b||'').toLowerCase();
const subs=k=>{const o=[];[...(cats().find(c=>c[0]===k)?.[1].subs||[]),...all('projets').filter(p=>rub(p)===k).map(p=>p.sub)].forEach(x=>{if(x&&!o.some(y=>same(x,y)))o.push(x)});return o.sort((a,b)=>a.localeCompare(b,'fr'))};
const nomP=p=>nomC(rub(p))+(p.sub?', '+p.sub:'');
const DK=['','dt','dm','date'];let fc='',fsub='',oc=null;
const ST=['Idée','Tournage','Montage','Publié'];
const CAT=['Nouveau projet','Premiere Pro','Son et voix','Podcast vidéo','Image et lumière','Miniatures'];
const Y='https://www.youtube.com/watch?v=';
const T=[
[-1,'Les 17 plans d\'un unboxing','Du colis fermé à la première utilisation, avec les angles à filmer. Pensé pour la pub, mais la liste sert à tous.','Unboxing, article','2026','https://influee.co/ch-fr/blog/unboxing-video-ad-angle','unboxing'],
[-1,'Pokémon : comprendre ses cartes','Raretés et types de cartes, pour bien commenter une ouverture.','Unboxing, vidéo','2021',Y+'s1L8pBIHChk','unboxing'],
[-1,'Ouverture des Tin Box Pokémon 2026','Un exemple récent en français, à regarder pour le rythme.','Unboxing, exemple','2026',Y+'XnbE6lEjUuc','unboxing'],
[-1,'Pokémon 30 ans, version Short','Un exemple d\'ouverture en vertical : coffret Mew et UPC Noctali.','Shorts, exemple','2026','https://www.youtube.com/shorts/e-oD54lKLFA','shorts'],
[-1,'Faire une vidéo sur un film ou une série','Recherche, plan et script, étape par étape.','Review, cours','','https://cursa.app/fr/page/comment-faire-une-video-de-films-et-de-series','review'],
[-1,'Une critique de film décortiquée','Accroche, deux ou trois arguments, une réserve : un exemple commenté.','Review, article','2026','https://un-ou-une.fr/cinema/critique-de-film-exemple/','review'],
[-1,'Écrire un script qui accroche','Une structure par type de vidéo, dont la review de produit.','Review, article','','https://sepia-digicom.fr/ecrire-script-videos-youtube/','review'],
[-1,'Des Shorts qui marchent','Durée, accroche et montage.','Shorts, article','2026','https://www.creative-edits.fr/blog-articles/comment-faire-des-shorts-youtube','shorts'],
[-1,'Tirer des Shorts d\'une vidéo longue','Trouver le bon moment, recadrer en vertical, sous-titrer.','Shorts, article','2026','https://novacut.ai/guides/fr/youtube-shorts-editor','shorts'],
[-1,'Programmer ses Shorts','Trois méthodes, sur ordinateur et sur téléphone.','Shorts, article','2026','https://socialk.it/fr/blog/schedule-youtube-shorts','shorts'],
[-1,'Ce qui marche sur YouTube en France','Thèmes et formats qui montent, dont les Shorts sans paroles.','Tendance, article','2026','https://www.plage-web.fr/tendances-youtube-france/',''],
[-1,'Où en est le marché Pokémon','Pour choisir quoi ouvrir. Blog d\'un site spécialisé dans les cartes.','Tendance, article','2026','https://www.cardsnpacks.com/blog/evolution-marche-pokemon-tcg-2026/','unboxing'],
[0,'Montage pas à pas, version 2024','Une vidéo montée de A à Z, pour débuter.','Vidéo','2024','https://youtu.be/Ah7HmtqOQEk'],
[0,'Tutoriels Premiere Pro 2026','Une playlist de tutos courts : couper, texte, musique, recadrage, export.','Playlist','2026','https://www.youtube.com/playlist?list=PLfh5ZdTo-jyarDiIfNGM_FZAUFCJnxX8b'],
[0,'Faire son premier montage','Le guide écrit à garder ouvert à côté du logiciel, jusqu\'à l\'export YouTube.','Article','2026','https://charles-edward.fr/comment-faire-un-montage-video-avec-premiere-pro-tuto-debutant/'],
[0,'Comprendre et utiliser Premiere Pro','Tour complet du logiciel, étape par étape.','Vidéo','2022',Y+'0ibs90_woSs'],
[0,'La chaîne Tuto Premiere','Kévin Mendiboure, réalisateur et monteur : Premiere Pro, After Effects, DaVinci Resolve.','Chaîne','','https://www.youtube.com/c/tutopremiere'],
[1,'Supprimer un bruit de fond et mixer','Niveaux, nettoyage par IA et chaîne d\'effets pour la voix.','Article','2026','https://www.ecoledesvideastes.com/blog/ameliorer-son-video-premiere-pro'],
[1,'Améliorer le son de ta voix','Égaliseur et compresseur pour une voix plus ample.','Vidéo','2024',Y+'MQPzEchdD0s'],
[1,'Enregistrer et améliorer une voix off','Matériel, logiciel et réglages.','Vidéo','2020',Y+'GOo5m-QJxVg'],
[2,'Le podcast sur YouTube','La page officielle : ajouter un podcast et le faire connaître.','Officiel','','https://www.youtube.com/intl/fr_ALL/creators/podcasts/'],
[2,'Créer un podcast dans Studio','La marche à suivre de l\'aide YouTube.','Officiel','','https://support.google.com/youtube/answer/12751636?hl=fr'],
[2,'Podcast vidéo : le guide complet','Matériel, enregistrement et publication.','Article','2026','https://www.podlight.fr/comment-creer-un-podcast-video/'],
[2,'Multicam facile et rapide','Monter un entretien filmé à une ou deux caméras.','Vidéo','2022',Y+'z3TFl7kk1eI'],
[2,'Le montage multi-caméra','Comment ça marche dans Premiere Pro.','Vidéo','2023',Y+'2oOLn9VMwNI'],
[3,'Un éclairage pro pour YouTube','Un setup complet, sans dépenser une fortune.','Vidéo','2025',Y+'BZmE6bBEXgA'],
[3,'Les meilleures lumières pas chères','Des lampes conseillées, du débutant au pro.','Vidéo','2023',Y+'0O_JnmGu2i8'],
[3,'Quel éclairage pour filmer chez soi','Trois règles et des budgets de 0 à 200 €. Site spécialisé en ring lights.','Article','2026','https://ringlight.fr/guides/eclairage-pour-filmer/'],
[3,'Quel matériel pour ses vidéos','Que choisir selon son budget, dans quel ordre.','Article','2026','https://apprendrelavideo.fr/materiel-realiser-videos-youtube/'],
[4,'Faire une miniature avec Canva','Méthode rapide avec un outil gratuit.','Vidéo','2026',Y+'ZeNFJv_ddhM'],
[4,'8 formats de miniatures qui font cliquer','Des modèles à refaire sur Photoshop ou Canva.','Vidéo','2024',Y+'NJhAqpN74SM'],
[4,'Un rendu Photoshop sur Canva','Pour des miniatures plus travaillées.','Vidéo','2023',Y+'8HQf041wOuc']
].map(a=>({id:'t'+a[5].replace(/\W/g,'').slice(-14),cat:CAT[a[0]+1],...(a[0]<0?{rub:a[6]}:{}),titre:a[1],desc:a[2],type:a[3],an:a[4],url:a[5]}));
const EV=['','Tournage','Montage','Sortie prévue','Publié'],KK=['','dt','dm','date','date'];
const hex=(c,d)=>/^#[0-9a-f]{6}$/i.test(c)?c:d;
const coulC=k=>{const c=cats().find(x=>x[0]===k)?.[1];return hex(c?.coul,DEF[k]?.coul||'#6f9a3a')};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let vue='accueil',toutPub=false; // onglet ouvert, colonne Publié dépliée
