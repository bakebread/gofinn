(() => {
 const filters=document.querySelector('.filters'), rows=[...document.querySelectorAll('.menu-row')], readout=document.querySelector('.readout');
 filters.hidden=false;
 filters.addEventListener('click', e=>{
   const b=e.target.closest('button'); if(!b)return;
   for(const btn of filters.querySelectorAll('button')) btn.setAttribute('aria-pressed',String(btn===b));
   let shown=0;
   for(const row of rows){row.hidden=b.dataset.filter!=='all'&&b.dataset.filter!==row.dataset.category;if(!row.hidden)shown++}
   readout.textContent=shown===1?'1 item shown.':shown+' items shown.';
 });
})();
