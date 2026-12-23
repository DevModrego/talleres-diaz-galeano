const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const paths={
 phone:'M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 3-5 2Q5 18 3 7q-1-4 2-4Z',
 calendar:'M3 5h18v16H3z M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5',
 pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13ZM9 9a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
 clock:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 6v6l4 2',
 wa:'M4 17a9.5 9.5 0 1 1 3.5 3.5L2 22z M8 7l2 3-1 1q1 3 4 4l1-2 3 2q-1 4-6 1T8 7Z',
 car:'M3 11l3-7h12l3 7v9h-3v-2H6v2H3zM3 11h18M6 14h2m8 0h2M2 9h2m16 0h2',
 paint:'M3 2h10l-2 6H5zM8 8v3M3 11h13v4h-5l-2 7H5l2-7H3zM19 11l3-1m-3 3h3m-3 2 3 1',
 tool:'M21 5a6 6 0 0 1-7 8L6 21a2.5 2.5 0 0 1-3-4l8-8a6 6 0 0 1 8-7l-4 4 3 2z',
 bag:'M3 5a2 2 0 1 0 4 0 2 2 0 0 0-4 0M3 10l4 9h8l4 3M7 10l3 6h6l6 4M12 8a5 5 0 1 0 10 0 5 5 0 1 0-10 0',
 light:'M14 4Q4 4 2 12q2 8 12 8Q18 12 14 4ZM18 6h4m-3 4h3m-3 4h3m-4 4h4'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
all('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i));
function preview(msg){
 panel.innerHTML='<h3>Vista previa</h3><p></p><small>Demo · El mensaje no se ha enviado.</small>';
 panel.querySelector('p').textContent='Hola, Talleres Díaz-Galeano. '+msg;
}
const services=[
 ['paint','Chapa y pintura','Reparamos golpes, arañazos y abolladuras. Igualamos el tono de la pintura con el de tu coche.'],
 ['tool','Mecánica rápida','Cambios de aceite y filtros, revisión de frenos y mantenimiento del día a día.'],
 ['bag','Kit de airbags','Revisión del sistema de airbags y valoración del kit que necesita tu vehículo.'],
 ['light','Pulido de faros','Eliminamos la capa opaca de los faros para recuperar su transparencia.']
];
for(const [key,name,desc] of services){
 $('#services').insertAdjacentHTML('beforeend','<article>'+icon(key)+'<h3>'+name+'</h3><p>'+desc+'</p><button data-book="Presupuesto" data-service="'+name+'">Pedir presupuesto</button></article>');
}
const modal=$('dialog'), panel=$('#panel');
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()};
const dateES=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Madrid'});
function book(type,service){
 const cita=type==='Cita';
 panel.innerHTML='<h3>Pedir '+type.toLowerCase()+'</h3><form><label>Servicio<select name="servicio">'+services.map(s=>'<option>'+s[1]+'</option>').join('')+'<option>Otra consulta</option></select></label><label>Marca y modelo<input name="auto" placeholder="Ej. Seat León" maxlength="70" required></label>'+
 (cita?'<label>Fecha preferida<input type="date" name="fecha" min="'+dateES()+'" required></label><label>Hora preferida<input name="hora" type="time" min="07:00" max="19:00" required></label>':'')+
 '<label>¿Qué necesita tu coche?<textarea name="nota" rows="2" maxlength="400"></textarea></label><small>Simulación sin envío. Usa datos de ejemplo.</small><p role="alert"></p><button>'+icon('wa')+'Ver mensaje</button></form>';
 if(service)$('select').value=service;
 $('form').onsubmit=e=>{
  e.preventDefault();
  const {servicio,auto,fecha,hora,nota}=Object.fromEntries(new FormData(e.target));
  if(!auto.trim()){ $('[role=alert]').textContent='Escribe el modelo de tu coche.';return }
  if(cita&&fecha+'T'+hora<=dateES()+'T'+new Date().toLocaleTimeString('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit'})){ $('[role=alert]').textContent='Elige una fecha y hora futuras.';return }
  preview('Quisiera pedir '+type.toLowerCase()+' para '+servicio+' ('+auto.trim()+')'+(cita?' el '+fecha.split('-').reverse().join('/')+' a las '+hora:'')+'. '+nota.trim());
 };
 modal.showModal();
}
all('[data-book]').forEach(b=>b.onclick=()=>book(b.dataset.book,b.dataset.service));
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
for(const c of catalogo){
 const card=document.createElement('article');
 const foto='<img src="'+esc(c.foto)+'" alt="'+esc(c.modelo)+'">';
 const titulo='<strong>'+Number(c.precio).toLocaleString('de-DE')+' €</strong><h3>'+esc(c.modelo)+'</h3>';
 const note=c.ejemplo?'<small>Foto de referencia y datos técnicos de ejemplo.</small>':'';
 card.innerHTML=foto+'<div class="info">'+titulo+'<p>'+esc(c.año)+' · '+esc(c.detalles)+'</p><p>'+note+'</p><button>Ver ficha</button></div>';
 card.querySelector('button').onclick=()=>{
  panel.innerHTML=foto+titulo+'<p>Año · '+esc(c.año)+'</p><p>'+note+'</p><p>'+esc(c.detalles)+'</p><button>'+icon('wa')+'Consultar disponibilidad</button>';
  panel.querySelector('button').onclick=()=>preview('Me interesa el '+c.modelo+' de '+c.año+'. ¿Sigue disponible?');
  modal.showModal();
 };
 $('#cars').append(card);
}
if(!catalogo.length)$('#cars').textContent='Ahora mismo no hay coches disponibles.';
$('#compare input').oninput=e=>$('#compare').style.setProperty('--x',e.target.value+'%');
const photos=['hero','paint','motor'];
let slide=0;
function show(n){
 slide=(n+photos.length)%photos.length;
 $('.photo').style.backgroundImage='url('+photos[slide]+'.webp)';
 all('#dots button').forEach((b,i)=>b.classList.toggle('on',i===slide));
}
photos.forEach((p,i)=>{const b=document.createElement('button');b.ariaLabel=['Carrocería','Pintura','Mecánica'][i];b.onclick=()=>show(i);$('#dots').append(b)});
$('.slides>button').onclick=()=>show(slide-1);$('.slides>button+button').onclick=()=>show(slide+1);show(0);
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
const links=all('nav a');
function highlight(){
 const active=innerHeight+scrollY>=document.body.scrollHeight-4?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<=120).at(-1);
 links.forEach(a=>a.classList.toggle('active',a===active));
}
addEventListener('scroll',highlight,{passive:true});highlight();