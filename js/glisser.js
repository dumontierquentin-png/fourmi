// Glisser-déposer à la souris et au doigt (appui long)
let gl=null,gt=0,gm=0;
const finGl=()=>{if(!gl)return;clearTimeout(gl.t);gl.f?.remove();document.querySelectorAll('.cible').forEach(x=>x.classList.remove('cible'));document.documentElement.classList.remove('glisse');clearTimeout(gm);gl=null};
function prendre(){
  if(!gl)return;const r=gl.el.getBoundingClientRect(),f=gl.el.cloneNode(true);gl.on=1;gl.dx=Math.min(gl.x-r.x,140);gl.dy=Math.min(gl.y-r.y,60);
  f.className+=' fantome';f.removeAttribute('data-drag');f.style.width=Math.max(120,Math.min(r.width,280))+'px';document.body.append(f);gl.f=f;
  document.documentElement.classList.add('glisse');navigator.vibrate?.(15);suivre();requestAnimationFrame(defiler)}
function suivre(){
  gl.f.style.transform=`translate(${gl.x-gl.dx}px,${gl.y-gl.dy}px) rotate(2deg)`;
  const u=document.elementFromPoint(gl.x,gl.y),t=u?.closest('[data-drop]'),m=u?.closest('[data-mois]');
  if(t!==gl.c){gl.c?.classList.remove('cible');gl.c=t;t?.classList.add('cible')}
  if(m!==gl.m){gl.m=m;clearTimeout(gm);if(m){const tour=()=>{if(gl?.m===m){mv(+m.dataset.mois);gm=setTimeout(tour,900)}};gm=setTimeout(tour,500)}}}
function defiler(){if(!gl?.on)return;const h=innerHeight,v=gl.y<110?gl.y-110:gl.y>h-90?gl.y-h+90:0;if(v){scrollBy(0,v/6);suivre()}requestAnimationFrame(defiler)}
document.addEventListener('pointerdown',e=>{
  if(e.button||!e.isPrimary)return;const el=e.target.closest('[data-drag]');if(!el||e.target.closest('a,input,select,button:not(.j):not(.tp)'))return;
  gl={el,k:el.dataset.drag,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,doigt:e.pointerType!=='mouse'};if(gl.doigt)gl.t=setTimeout(prendre,300)});
document.addEventListener('pointermove',e=>{
  if(!gl||!e.isPrimary)return;gl.x=e.clientX;gl.y=e.clientY;
  if(gl.on)suivre();else if(Math.hypot(gl.x-gl.x0,gl.y-gl.y0)>(gl.doigt?10:6))gl.doigt?finGl():prendre()});
document.addEventListener('pointerup',()=>{
  if(!gl)return;const{on,c,k}=gl;finGl();if(!on)return;gt=Date.now();const cible=c?.isConnected?c.dataset.drop:null;if(cible)deposer(k.split('|'),cible.split('|'))});
document.addEventListener('pointercancel',finGl);
document.addEventListener('touchmove',e=>{if(gl?.on)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(gl?.doigt)e.preventDefault()});
document.addEventListener('dragstart',e=>{if(e.target.closest?.('[data-drag]'))e.preventDefault()});
document.addEventListener('click',e=>{if(Date.now()-gt<80){e.stopPropagation();e.preventDefault()}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')finGl()});
function deposer([q,id,k],[z,v]){
  if(z==='st')return etape(id,+v);
  const p=S.projets[id],c=KK[+k];if(!p||p[c]===v)return;
  if(put('projets',id,{...p,[c]:v})){cj=v;cal();say(`${EV[+k]} déplacé au ${day(v)}.`,()=>put('projets',id,p))}}
