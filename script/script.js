/* Portafolio Pip-Boy — JS funcional + startup animation */
const items = [
  {id:1,name:'Nuestra web/Negocio',cat:'web',desc:'Sitio de nuestro negocio en el que puedes conocer mas sobre mi y mi equipo.',weight:3,value:999,link:'https://edmatech.com/index.html'},
  /*{id:2,name:'Mini-RPG',cat:'game',desc:'Juego 2D en JavaScript con sistema de inventario y misiones.',weight:6,value:600,link:'#'},
  {id:3,name:'Branding Kawaii',cat:'design',desc:'Identidad visual estilo anime kawaii para regalo.',weight:2,value:300,link:'#'},
  {id:4,name:'Plugin SEO',cat:'web',desc:'Herramienta que mejora meta-tags y estructura para SEO.',weight:4,value:380,link:'#'},
  {id:5,name:'Mockups UI',cat:'design',desc:'Colección de mockups para aplicaciones móviles.',weight:2,value:200,link:'#'} */
];
const clickSound = new Audio('https://www.myinstants.com/media/sounds/click.mp3');

document.querySelectorAll('.menu-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{

    // 🔊 sonido
    clickSound.currentTime = 0;
    clickSound.play();

    // ⚡ glitch
    const frame = document.getElementById('pipframe');
    frame.classList.remove('glitch');
    void frame.offsetWidth;
    frame.classList.add('glitch');

    // 🔁 cambio de tabs animado
    const current = document.querySelector('.tab-panel.active');
    const nextId = btn.dataset.tab;
    const next = document.getElementById(nextId);

    if(current === next) return;

    document.querySelectorAll('.menu-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');

    current.classList.add('exit');

    setTimeout(()=>{
      current.hidden = true;
      current.classList.remove('active','exit');

      next.hidden = false;
      next.classList.add('enter');

      void next.offsetWidth;
      next.classList.add('active');
      next.classList.remove('enter');

      // ✨ animación en cascada
      const elements = next.querySelectorAll('h2, p, li, .card, .skill');

      elements.forEach((el, i)=>{
        el.style.opacity = 0;
        el.style.transform = 'translateY(10px)';

        setTimeout(()=>{
          el.style.transition = 'all 0.3s ease';
          el.style.opacity = 1;
          el.style.transform = 'translateY(0)';
        }, i * 60);
      });

    }, 250);
  });
});

/* Elements */
const listEl = document.getElementById('list');
const gridEl = document.getElementById('grid');
const q = document.getElementById('q');
const filter = document.getElementById('filter');
const carryEl = document.getElementById('carry');
const modal = document.getElementById('modal');
const mTitle = document.getElementById('mTitle');
const mDesc = document.getElementById('mDesc');
const mWeight = document.getElementById('mWeight');
const mValue = document.getElementById('mValue');
const visitLink = document.getElementById('visitLink');
const closeModalBtn = document.getElementById('closeModal');
const startup = document.getElementById('startup');
const startupBar = document.getElementById('startupBar');

/* Render list */
function renderList(data){
  listEl.innerHTML = '';
  data.forEach(it=>{
    const el = document.createElement('div');
    el.className='list-item';
    el.tabIndex=0;
    el.textContent = it.name;
    el.onclick = ()=> openDetail(it);
    el.onkeydown = (e)=> { if(e.key==='Enter') openDetail(it); };
    listEl.appendChild(el);
  });
}

/* Render grid */
function renderGrid(data){
  gridEl.innerHTML = '';
  if(!data || data.length===0){
    gridEl.innerHTML = '<div style="color:var(--muted)">No hay proyectos.</div>';
    return;
  }
  data.forEach(it=>{
    const card = document.createElement('article');
    card.className='card';
    card.innerHTML = `<h3>${it.name}</h3><div class="meta">${it.cat.toUpperCase()} • Peso ${it.weight} • $${it.value}</div><p style="color:var(--muted);margin-top:8px">${it.desc}</p>`;
    card.onclick = ()=> openDetail(it);
    gridEl.appendChild(card);
  });
}

/* Modal detail */
function openDetail(it){
  mTitle.textContent = it.name;
  mDesc.textContent = it.desc;
  mWeight.textContent = it.weight;
  mValue.textContent = '$'+it.value;
  visitLink.href = it.link || '#';
  modal.style.display = 'flex'; setTimeout(()=> modal.classList.add('active'), 10);
  modal.setAttribute('aria-hidden','false');
}
function closeModal(){ modal.style.display='none'; modal.setAttribute('aria-hidden','true'); }
closeModalBtn.onclick = closeModal;
modal.onclick = (e)=> { if(e.target===modal) closeModal(); }
window.addEventListener('keydown', e=> { if(e.key==='Escape') closeModal(); });

/* Filters */
function applyFilters(){
  const qv = q.value.trim().toLowerCase();
  const fv = filter.value;
  let out = items.filter(i => fv==='all' || i.cat===fv);
  if(qv) out = out.filter(i => i.name.toLowerCase().includes(qv) || i.desc.toLowerCase().includes(qv));
  renderList(out);
  renderGrid(out);
  recomputeCarry(out);
}

/* Carry weight demo */
function recomputeCarry(data){
  const total = data.reduce((s,i)=>s+i.weight,0);
  carryEl.textContent = `LVL ${total}`;
}



/* Contact form (demo) */
document.getElementById('sendBtn')?.addEventListener('click', ()=>{
  const name = document.getElementById('cname').value.trim();
  const mail = document.getElementById('cemail').value.trim();
  const msg = document.getElementById('cmsg').value.trim();
  const status = document.getElementById('formStatus');
  if(!name||!mail||!msg){ status.textContent = 'Por favor completa todos los campos.'; return; }
  status.textContent = 'Mensaje simulado enviado. ¡Gracias! (configura tu backend para envío real)';
});

/* Startup animation (simulate boot) */
function runStartup(cb){
  let pct = 0;
  startupBar.style.width = '0%';
  startup.style.display = 'flex';
  startup.setAttribute('aria-hidden','false');
  const t = setInterval(()=> {
    pct += Math.random() * 14; // random-ish progress
    if(pct > 100) pct = 100;
    startupBar.style.width = pct + '%';
    if(pct >= 100){
      clearInterval(t);
      setTimeout(()=>{
        startup.style.display = 'none';
        startup.setAttribute('aria-hidden','true');
        cb && cb();
      }, 350);
    }
  }, 140);
}

/* Init */
applyFilters();
q.addEventListener('input', applyFilters);
filter.addEventListener('change', applyFilters);

/* Run startup then reveal UI (and slightly focus) */
runStartup(()=> {
  // small focus hint
  document.querySelector('.menu-btn.active')?.focus();
});
clickSound.volume = 0.4;
clickSound.play().catch(()=>{});
