// Datos de la web: teléfono, horario y carta se cambian aquí.
const TEL='624 42 66 18', MAPA='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Jícara Taberna de Belmonte, C. Ramón y Cajal 4B, Belmonte, Cuenca');
// Horario de la ficha de Google (28-12-2026). 0 = domingo
const HORAS={1:[],2:[],3:[['12:30','16:30'],['20:00','23:00']],4:[['12:30','16:30'],['20:30','23:00']],5:[['12:30','16:30'],['20:30','23:30']],6:[['12:30','16:30'],['20:00','23:30']],0:[['12:00','16:30']]};
const DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
// PROVISIONAL: nombres sacados de opiniones y redes. Formato: ['Plato','12,50 €']
const CARTA=[ // cada bloque es una página del cuaderno
  [{t:'Para empezar',p:[['Gilda',''],['Caldo de la casa',''],['Croquetas','']]}],
  [{t:'De la cocina',p:[['Bacalao','']]},{t:'De postre',p:[['Flan','']]}]
];
const LOGO='<svg viewBox="40 20 580 225" role="img" aria-label="Jícara" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M108 30C104 90 106 150 96 195C90 225 66 232 64 208C62 180 120 165 172 128C166 145 158 168 170 170C186 172 200 152 212 140C222 127 238 124 244 134C236 121 214 132 211 149C208 170 226 174 242 166C254 160 262 154 272 146C290 120 318 124 314 132C300 118 268 146 276 164C284 178 312 150 318 130C312 150 310 170 324 168C342 164 352 140 360 126C362 140 376 132 386 134C380 150 378 168 392 168C410 166 418 146 432 134C446 122 466 126 462 132C446 118 416 146 424 164C432 178 460 150 466 130C460 150 458 168 474 166C510 160 540 156 610 158M184 88L204 60"/></svg>';
const $=s=>document.querySelectorAll(s);
$('[data-logo]').forEach(e=>e.innerHTML=LOGO);
$('[data-tel]').forEach(e=>e.href='tel:+34'+TEL.replace(/ /g,''));
$('[data-mapa]').forEach(e=>{e.href=MAPA;e.target='_blank';e.rel='noopener'});
$('[data-carta]').forEach(e=>e.innerHTML=CARTA.map(h=>`<div class="pagina">${h.map(g=>`<h3>${g.t}</h3><ul>${g.p.map(([n,c])=>`<li><span>${n}</span><span>${c||'– €'}</span></li>`).join('')}</ul>`).join('')}</div>`).join(''));
$('[data-horas]').forEach(e=>e.innerHTML=[3,4,5,6,0,1,2].map(d=>`<div><dt>${DIAS[d]}</dt><dd>${HORAS[d].map(t=>`<span>${t.join(' a ')}</span>`).join('')||'Cerrado'}</dd></div>`).join(''));
{ // abierto / cerrado, en hora de España
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), h=p.hour+':'+p.minute;
  const ya=HORAS[d].find(t=>h>=t[0]&&h<t[1]); let txt;
  if(ya) txt='Abierto ahora, hasta las '+ya[1];
  else for(let i=0;i<8&&!txt;i++){const k=(d+i)%7,t=HORAS[k].find(t=>i||t[0]>h); if(t) txt='Cerrado ahora. Abrimos '+(i==0?'hoy':i==1?'mañana':'el '+DIAS[k].toLowerCase())+' a las '+t[0]}
  $('[data-estado]').forEach(e=>e.textContent=txt);
}
