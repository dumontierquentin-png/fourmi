// Un an d'exemples, gardés à part des vraies données
function demo(on){
  on=!!on;if(on===!!vrai)return;
  if(on){vrai={};const X=exemples();COL.forEach(c=>{if(!FIXE(c)){vrai[c]=S[c];S[c]=X[c]||{}}})}
  else{const v=vrai;vrai=null;for(const c in v)S[c]=v[c]}
  fc=fsub='';oc=null;toutPub=false}
function exemples(){
  let g=7;const al=()=>(g=g*16807%2147483647)/2147483647,un=a=>a[Math.floor(al()*a.length)];
  const J=n=>{const d=new Date;d.setDate(d.getDate()+n);return iso(d)},X={projets:{},cats:{},tutos:{},vus:{},sorties:{},minis:{}};
  X.cats={review:{...DEF.review,subs:['Koh-Lanta','Films','Séries']},unboxing:{...DEF.unboxing,subs:['Pokémon','Funko Pop','Colis']},shorts:{...DEF.shorts,subs:['Extraits','Astuces']},hortis:{nom:'Hortis',ico:'pousse',ord:3,coul:'#5f9a34',subs:['Potager','Balades']},crea:{nom:'Création',ico:'ciseaux',ord:4,coul:'#a8508a',subs:['Déco']}};
  const M=[['review','Koh-Lanta',n=>`Koh-Lanta, épisode ${n%14+1} : mon débrief`],['unboxing','Pokémon',()=>un(['J\'ouvre 10 boosters Pokémon','Un display Pokémon entier','Le coffret que tout le monde veut','36 boosters, une seule brillante ?','Ma collection Pokémon, classeur par classeur','Boosters d\'occasion : bonne idée ?','Duel de boosters avec un abonné'])],['review','Films',()=>un(['Mes 5 Ghibli préférés','Ce film m\'a fait pleurer','Trois films d\'horreur pour l\'automne','Le film que personne n\'a vu','Avant et après : les remakes','Ma soirée ciné parfaite'])],['unboxing','Funko Pop',()=>un(['Mes nouvelles Funko Pop','La Funko mystère à 20 francs','Je range 80 Funko Pop','Top 10 de mes Funko'])],['hortis','Potager',()=>un(['Mes semis de tomates','Le potager en juin','Sauver une plante assoiffée','Récolte surprise'])],['review','Séries',()=>un(['La série que j\'ai finie en deux jours','Faut-il regarder la suite ?','Trois séries courtes pour l\'hiver','La fin m\'a énervée'])],['crea','Déco',()=>un(['Une lampe avec trois fois rien','Déco d\'automne à petit prix','Je refais mon étagère à collection','Couronne de Noël facile'])],['hortis','Balades',()=>un(['Une heure à regarder des fourmis','Les champignons de ma forêt','Balade après la pluie'])],['unboxing','Colis',()=>un(['J\'ouvre vos colis','Le colis du mois','Un colis venu du Japon'])]];
  const H=['La carte brillante en 20 secondes','Le meilleur moment de l\'épisode','Avant, après : l\'étagère','Une fourmi porte une feuille','Trois boosters, un cri','L\'astuce pour ranger ses cartes','Ce plan m\'a pris deux heures','Semer sans se salir'];
  const N=['','','Penser à la musique libre de droits.','Filmer en plan de dessus.','Bien annoncer les spoilers.','Répondre aux commentaires de la dernière vidéo.'];
  let n=0;const vu={},add=(rub,sub,titre,st,d,p)=>{vu[titre]=(vu[titre]||0)+1;if(vu[titre]>1)titre+=`, partie ${vu[titre]}`;X.projets['x'+n++]={rub,sub,titre,st,txt:st<3?un(N):'',dt:'',dm:'',date:'',maj:Date.now()+d*864e5-n,...p}};
  for(let s=52,i=0;s>0;s--){
    const a=M[i++%M.length],k=-s*7+Math.floor(al()*2);add(a[0],a[1],a[2](i),3,k,{date:J(k),dt:J(k-6),dm:J(k-3)});
    if(al()>.35){const b=M[(i+3)%M.length],q=k+3;if(q<0)add(b[0],b[1],b[2](i+5),3,q,{date:J(q),dt:J(q-5),dm:J(q-2)})}
    if(al()>.3){const q=k+5;if(q<0)add('shorts',al()>.3?'Extraits':'Astuces',un(H),3,q,{date:J(q),dt:'',dm:J(q-1)})}}
  add('unboxing','Pokémon','Ouverture spéciale fêtes',2,-1,{dt:J(-3),dm:J(0),date:J(2)});add('review','Koh-Lanta','Mon bilan de la saison',2,-2,{dt:J(-2),dm:J(1),date:J(5)});add('shorts','Extraits','Le cri du dernier booster',2,-2,{dm:J(1),date:J(3)});
  add('crea','Déco','Un sapin en livres',1,-2,{dt:J(2),date:J(9)});add('review','Films','Mes films de l\'année',1,-3,{dt:J(4),date:J(12)});add('unboxing','Funko Pop','Funko : le bilan de l\'année',1,-3,{dt:J(6),date:J(16)});add('hortis','Balades','La forêt sous la neige',1,-4,{dt:J(9),date:J(19)});
  [['review','Séries','Une série par pays'],['unboxing','Pokémon','Boosters japonais contre français'],['hortis','Potager','Planifier son potager en janvier'],['shorts','Astuces','Ranger 100 cartes en 30 secondes'],['crea','Déco','Un présentoir à Funko maison'],['review','Koh-Lanta','Les plus grosses trahisons'],['unboxing','Colis','Échange de colis avec une autre chaîne']].forEach((a,i)=>add(...a,0,-5-i));
  T.slice(0,30).forEach((t,i)=>{if(i%3===0)X.vus[t.id]={vu:1}});
  X.tutos.x1={titre:'Exemple : un tuto ajouté à la main',url:'https://www.youtube.com/',cat:CAT[1],desc:'Voilà à quoi ressemble un lien ajouté.'};return X}
function fauxStats(){
  const V=[210,260,240,390,350,420,610,540,580,760,820,980],m=Math.max(...V),d=new Date;
  $('fb').innerHTML=V.map((v,i)=>{const x=new Date(d.getFullYear(),d.getMonth()-11+i,1);return `<div title="${v} vues"><i style="height:${v/m*100}%"></i><small>${x.toLocaleDateString('fr-CH',{month:'narrow'})}</small></div>`}).join('')}
