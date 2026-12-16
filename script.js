document.documentElement.classList.add('js');
const eventAt=Date.parse('2027-05-15T10:00:00-06:00');
function tick(){let diff=Math.max(0,Math.floor((eventAt-Date.now())/1000));for(const [id,n] of [['days',Math.floor(diff/86400)],['hours',Math.floor(diff/3600)%24],['mins',Math.floor(diff/60)%60],['secs',diff%60]])document.getElementById(id).textContent=String(n).padStart(2,'0');if(!diff){const s=document.getElementById('status');s.hidden=false;s.textContent='¡Llegó la fecha de nuestra boda!';}}
tick();setInterval(tick,1000);
const dialog=document.querySelector('#lightbox'),large=document.querySelector('#large');document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{large.src=b.dataset.photo;if(dialog.showModal)dialog.showModal();else window.open(b.dataset.photo,'_blank','noopener')}));dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
