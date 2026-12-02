'use strict';
(() => {
 const q=(s,p=document)=>p.querySelector(s), all=(s,p=document)=>[...p.querySelectorAll(s)];
 const select=q('#sector-choice');
 if(select){
   const sectors=all('.sector'), status=q('#selector-status');
   const show=(id,write)=>{
     const picked=sectors.find(s=>s.dataset.sector===id)||sectors[0];
     if(!picked)return;
     select.value=picked.dataset.sector;
     for(const s of sectors)s.hidden=s!==picked;
     status.textContent='8 website previews for '+picked.getAttribute('aria-label')+'.';
     if(write)history.replaceState(null,'','#'+picked.dataset.sector);
   };
   show(location.hash.slice(1),false);
   select.addEventListener('change',()=>show(select.value,true));
   window.addEventListener('hashchange',()=>show(location.hash.slice(1),false));
 }
 const rail=q('.rail');
 if(rail){
   const shots=all('.slide',rail), links=all('[data-slide]'), prev=q('[data-prev]'), next=q('[data-next]'), live=q('.live');let index=0;
   prev.hidden=next.hidden=false;
   const state=(i)=>{index=Math.max(0,Math.min(shots.length-1,i));for(const [j,l] of links.entries())l.setAttribute('aria-current',String(j===index));prev.disabled=index===0;next.disabled=index===shots.length-1;live.textContent='Example '+(index+1)+' of '+shots.length;};
   const go=(i)=>{state(i);rail.scrollTo({left:rail.clientWidth*index,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
   for(const [i,l] of links.entries())l.addEventListener('click',e=>{e.preventDefault();go(i)});
   prev.addEventListener('click',()=>go(index-1));next.addEventListener('click',()=>go(index+1));
   rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1))}});
   let tid;
   rail.addEventListener('scroll',()=>{clearTimeout(tid);tid=setTimeout(()=>state(Math.round(rail.scrollLeft/rail.clientWidth)),110)});
   state(0);
 }
 const orbit=q('.orbital');
 if(orbit){
   const nav=all('[data-orbit]',orbit), panels=all('.orb-panel'), grid=q('.orbit-grid'), center=q('.orbit-center');
   const selectOrbit=(i)=>{for(const [j,l] of nav.entries())l.setAttribute('aria-current',String(i===j));for(const [j,p] of panels.entries())p.classList.toggle('is-active',i===j);grid.style.transform='rotate('+(-18+i*57)+'deg)';center.style.transform='rotate('+(-i*11)+'deg)'};
   for(const [i,l] of nav.entries())l.addEventListener('click',()=>selectOrbit(i));
   selectOrbit(0);
 }
 const weight=q('[data-weight]');
 if(weight){const apply=()=>document.body.style.setProperty('--test-weight',String(Math.max(400,Math.min(850,+weight.value))));weight.addEventListener('input',apply);apply();}
})();
