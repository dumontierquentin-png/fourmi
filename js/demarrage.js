// Navigation et lancement
function go(){const v=VW.includes(location.hash.slice(1))?location.hash.slice(1):'accueil';vue=v;VW.forEach(x=>$('v-'+x).hidden=x!==v);
  document.querySelectorAll('nav a').forEach(a=>{const n=a.parentNode;if(a.hash==='#'+v){a.setAttribute('aria-current','page');n.scrollTo(a.offsetLeft-n.clientWidth/2+a.offsetWidth/2,0)}else a.removeAttribute('aria-current')});
  if(v!=='shorts')sv.pause();draw();if(v==='shorts'&&sf)boucle();scrollTo(0,0)}
addEventListener('hashchange',go);
go();
