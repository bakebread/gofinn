'use strict';
const film=document.querySelector('#filmplay'), scene=document.querySelector('#scene'), status=document.querySelector('#filmstatus');
if(film && scene && status){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let timer=0;
 const stop=()=>{clearTimeout(timer);scene.classList.remove('playing');film.textContent='Play motion study';status.textContent='Still frame. No audio.'};
 film.addEventListener('click',()=>{
  if(reduced.matches){status.textContent='Reduced motion is on. Read the three chapters below.';return}
  if(scene.classList.contains('playing')){stop();return}
  scene.classList.add('playing');film.textContent='Stop motion study';status.textContent='Playing an original, silent 4-second motion study.';timer=setTimeout(stop,4150)
 });
 reduced.addEventListener('change',stop);
}
const pip=document.querySelector('#piptap'), talk=document.querySelector('#piptalk');
if(pip && talk){
 let i=0;const lines=['“Slow cup. Look, no one makes their best decisions before a cuppa.”','“Salt bowl. Put something good in the middle and give everyone a spoon.”','“Ridge vessel. It makes even supermarket flowers look like you planned ahead.”'];
 pip.addEventListener('click',()=>{talk.textContent=lines[i++%lines.length];const pup=document.querySelector('.pip');pup.classList.remove('spot');requestAnimationFrame(()=>pup.classList.add('spot'))});
}
const slider=document.querySelector('#angle'), obj=document.querySelector('#cube'), angle=document.querySelector('#angleval');
if(slider && obj && angle){
 const update=()=>{const n=Number(slider.value);if(!Number.isFinite(n))return;obj.style.setProperty('--angle',n+'deg');angle.value=n+'°';slider.setAttribute('aria-valuetext',n+' degrees')};
 slider.addEventListener('input',update);update();
}
