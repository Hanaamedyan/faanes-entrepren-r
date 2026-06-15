/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FAANES — Shared site script (nav, footer, motion)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const NAV_TREE = [
  {
    label:'Faaness Entreprenør', slug:'faanes',
    items:[
      {l:'Ansatte', href:'/tomrer/ansatte.html'},
      {l:'Tjenester', items:[
        {l:'Nybygg', href:'/tomrer/tjenester-nybygg.html'},
        {l:'Byggfornying', href:'/tomrer/tjenester-byggfornying.html'},
        {l:'Ombygging', href:'/tomrer/tjenester-ombygging.html'},
        {l:'Våtrom', href:'/tomrer/tjenester-vatrom.html'},
      ]},
      {l:'Kontakt', href:'/tomrer/kontakt.html'},
      {l:'Fakturainformasjon', href:'/tomrer/faktura.html'},
    ]
  },
  {
    label:'Rian Blikk', slug:'rian',
    items:[
      {l:'Om oss', href:'/blikkenslager/index.html'},
      {l:'Ansatte', href:'/blikkenslager/ansatte.html'},
      {l:'Tjenester', href:'/blikkenslager/tjenester.html'},
      {l:'Kontakt', href:'/blikkenslager/kontakt.html'},
      {l:'Fakturainformasjon', href:'/blikkenslager/faktura.html'},
    ]
  },
  {
    label:'Tindvik Maler', slug:'maler',
    items:[
      {l:'Om oss', href:'/maler/index.html'},
      {l:'Ansatte', href:'/maler/ansatte.html'},
      {l:'Tjenester', href:'/maler/tjenester.html'},
      {l:'Kontakt', href:'/maler/kontakt.html'},
      {l:'Fakturainformasjon', href:'/maler/faktura.html'},
    ]
  },
  {
    label:'Refit', slug:'refit',
    items:[
      {l:'Om Refit', href:'/refit/index.html'},
      {l:'Asbest', href:'/refit/asbest.html'},
      {l:'Referanseprosjekt', href:'/refit/referanseprosjekt.html'},
      {l:'Kontakt', href:'/refit/kontakt.html'},
      {l:'Fakturainformasjon', href:'/refit/faktura.html'},
    ]
  },
  {
    label:'Aktuelt', slug:'aktuelt',
    items:[
      {l:'Faaness Media', href:'/aktuelt/media.html'},
      {l:'Aktuelt i Faaness', href:'/aktuelt/aktuelt-i-faanes.html'},
    ]
  },
  {label:'Ledige stillinger', href:'/ledige-stillinger.html', slug:'jobb'},
  {label:'Priskalkulator', href:'/priskalkulator.html', slug:'pris'},
];

const LOGO_SVG = `<svg viewBox="0 0 362 100" xmlns="http://www.w3.org/2000/svg" aria-label="Faaness Entreprenør"><use href="/assets/logo-faanes.svg#root"/></svg>`;

function rel(href){
  // Each page sets window.BASE = './' or '../' before loading this script
  const base = (window.BASE || './');
  if(href.startsWith('/')) return base + href.slice(1);
  return href;
}

function buildNav(activeSlug){
  const items = NAV_TREE.map(it=>{
    const act = it.slug===activeSlug ? ' active' : '';
    if(it.items){
      const rendered = it.items.map(sub=>{
        if(sub.items){
          // nested submenu (flyout)
          const subItems = sub.items.map(ss=>`<a href="${rel(ss.href)}">${ss.l}</a>`).join('');
          return `<div class="nav-dd-it has-sub">
            <a href="javascript:void(0)" class="nav-dd-a">${sub.l}<svg class="chev-r" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9,6 15,12 9,18"/></svg></a>
            <div class="nav-dd-sub">${subItems}</div>
          </div>`;
        }
        return `<a href="${rel(sub.href)}">${sub.l}</a>`;
      }).join('');
      return `<div class="nav-it">
        <a class="nav-a${act}" href="javascript:void(0)">${it.label}<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6,9 12,15 18,9"/></svg></a>
        <div class="nav-dd">${rendered}</div>
      </div>`;
    }
    return `<div class="nav-it"><a class="nav-a${act}" href="${rel(it.href)}">${it.label}</a></div>`;
  }).join('');

  return `<nav class="nav" id="topnav">
    <a class="nav-l" href="${rel('/index.html')}">
      <img src="${rel('/assets/logo-faanes.svg')}" alt="Faaness Entreprenør" style="height:30px;width:auto;"/>
    </a>
    <div class="nav-c">
      ${items}
      <a href="tel:+4795946670" class="nav-cta">Ring · 959 46 670</a>
      <button class="burger" aria-label="Meny"><span></span><span></span><span></span></button>
    </div>
  </nav>`;
}

function buildMobile(){
  const blocks = NAV_TREE.map(it=>{
    if(it.items){
      const sub = it.items.map(s=>{
        if(s.items){
          const nested = s.items.map(ss=>`<a class="sub" href="${rel(ss.href)}">${ss.l}</a>`).join('');
          return `<h5>${s.l}</h5>${nested}`;
        }
        return `<a href="${rel(s.href)}">${s.l}</a>`;
      }).join('');
      return `<h4>${it.label}</h4>${sub}`;
    }
    return `<a href="${rel(it.href)}" style="font-size:1.6rem;">${it.label}</a>`;
  }).join('');
  return `<div class="mob" id="mob"><a href="tel:+4795946670" class="phone"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Ring · 959 46 670</a>${blocks}</div>`;
}

function buildFooter(){
  return `<footer>
    <div class="f-grid">
      <div class="f-brand-l">
        <img src="${rel('/assets/logo-faanes.svg')}" alt="Faaness Entreprenør" style="height:36px;width:auto;filter:invert(1);margin-bottom:18px;"/>
        <p class="f-tag">Bli med og bygge Trondheim. Med fokus på bærekraft, smarte løsninger og godt håndverk.</p>
        <div class="f-h" style="margin-top:24px;">Følg oss</div>
        <div class="f-social">
          <a href="https://www.instagram.com/faaness.entreprenor.as/" target="_blank" rel="noopener" aria-label="Instagram" class="f-soc">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="5" ry="5"/>
              <path d="M16 11.37a4 4 0 1 1-4.73-4.6 4 4 0 0 1 4.73 4.6z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
          </a>
          <a href="https://www.facebook.com/profile.php?id=100055957158333" target="_blank" rel="noopener" aria-label="Facebook" class="f-soc">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
        </div>
      </div>
      <div>
        <div class="f-h">Selskap</div>
        <div class="f-l">
          <a href="${rel('/tomrer/ansatte.html')}">Ansatte</a>
          <a href="${rel('/ledige-stillinger.html')}">Ledige stillinger</a>
          <a href="${rel('/aktuelt/aktuelt-i-faanes.html')}">Aktuelt</a>
          <a href="${rel('/aktuelt/media.html')}">Media</a>
        </div>
        <div class="f-h" style="margin-top:30px;">Avdelinger</div>
        <div class="f-l">
          <a href="${rel('/tomrer/ansatte.html')}">Faaness Entreprenør</a>
          <a href="${rel('/blikkenslager/index.html')}">Rian Blikk</a>
          <a href="${rel('/maler/index.html')}">Tindvik Maler</a>
          <a href="${rel('/refit/index.html')}">Refit</a>
        </div>
      </div>
      <div>
        <div class="f-h">Kontakt</div>
        <div class="f-l">
          <a href="tel:+4795946670"><b style="color:#F5F4F1;">Adm. leder</b><br/>Ingvild Winsnes Flølo<br/><span style="color:var(--green-3);">959 46 670</span></a>
          <a href="tel:+4795188495" style="margin-top:8px;"><b style="color:#F5F4F1;">Daglig leder</b><br/>Bastian Faaness<br/><span style="color:var(--green-3);">951 88 495</span></a>
          <a href="mailto:bastian@faaness.no" style="color:var(--green-3);margin-top:8px;">bastian@faaness.no</a>
        </div>
      </div>
      <div>
        <div class="f-h">Finn oss</div>
        <a href="https://www.google.com/maps/place/Fossegrenda+24,+7038+Trondheim" target="_blank" rel="noopener" class="f-map">
          <iframe src="https://www.openstreetmap.org/export/embed.html?bbox=10.3625%2C63.3725%2C10.3825%2C63.3825&amp;layer=mapnik&amp;marker=63.3775%2C10.3725" loading="lazy" title="Faaness lokasjon" tabindex="-1"></iframe>
          <div class="f-map-overlay">
            <div class="f-map-pin">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg>
            </div>
            <div class="f-map-lbl">
              <b>Fossegrenda 24</b>
              <small>7038 Trondheim ↗</small>
            </div>
          </div>
        </a>
      </div>
    </div>
    <div class="f-certs">
      <div class="f-cert"><img src="${rel('/assets/miljofyrtarn.png')}" alt="Miljøfyrtårn sertifisert"/></div>
      <div class="f-cert"><img src="${rel('/assets/merke-godkjent.svg')}" alt="Sentral godkjenning"/></div>
      <div class="f-cert invert"><img src="${rel('/assets/mestermerke.jpg')}" alt="Mester"/></div>
    </div>
    <div class="f-bot">
      <div>© 2026 FAANESS ENTREPRENØR AS · FOSSEGRENDA 24, 7038 TRONDHEIM</div>
      <a href="https://hanaamedyan.github.io/yamsas/" target="_blank" rel="noopener" class="yams-pill">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 24V14L0 0H6L12 8L18 0H24L12 14V24Z" fill="#C8A660" stroke="#C8A660" stroke-width="0.5" stroke-linejoin="round"/>
        </svg>
        <div class="yams-div"></div>
        <span class="yams-d"></span>
        <span class="yams-t"><b>YAMS</b> · WEBSITE SOLUTIONS</span>
      </a>
    </div>
  </footer>`;
}

// ━━━ Inject chrome ━━━
function injectChrome(activeSlug){
  document.body.insertAdjacentHTML('afterbegin',
    `<div class="cur-d"></div><div class="cur-r"></div>` +
    buildNav(activeSlug) +
    buildMobile()
  );
  document.body.insertAdjacentHTML('beforeend', buildFooter());
  initInteractions();
}

// ━━━ Interactions ━━━
const IS_TOUCH = matchMedia('(pointer:coarse)').matches || matchMedia('(hover:none)').matches;
const IS_REDUCED = matchMedia('(prefers-reduced-motion:reduce)').matches;

function initInteractions(){
  // Magnetic buttons — desktop only
  if(!IS_TOUCH){
    document.querySelectorAll('.btn-pri,.nav-cta').forEach(b=>{
      b.addEventListener('mousemove',e=>{
        const r=b.getBoundingClientRect();
        const x=(e.clientX-r.left-r.width/2)*.22;
        const y=(e.clientY-r.top-r.height/2)*.22;
        b.style.transform=`translate(${x}px,${y}px)`;
      });
      b.addEventListener('mouseleave',()=>{b.style.transform='';});
    });
  }

  // Solid nav on scroll
  const nav = document.querySelector('.nav');
  addEventListener('scroll',()=>{nav.classList.toggle('solid',scrollY>40);});

  // Mobile menu — event delegation for robustness
  const toggleMenu = (forceOpen)=>{
    const burger = document.querySelector('.burger');
    const mob = document.getElementById('mob');
    if(!burger || !mob) return;
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !mob.classList.contains('open');
    burger.classList.toggle('x', isOpen);
    mob.classList.toggle('open', isOpen);
    document.body.classList.toggle('no-scroll', isOpen);
    if(window.__lenis){ isOpen ? window.__lenis.stop() : window.__lenis.start(); }
  };
  document.addEventListener('click', e=>{
    if(e.target.closest('.burger')){ e.preventDefault(); toggleMenu(); return; }
    if(e.target.closest('.mob a')){ toggleMenu(false); }
  });
  // Clean up no-scroll if window resizes back to desktop
  addEventListener('resize',()=>{
    if(innerWidth>768){
      document.body.classList.remove('no-scroll');
      const mob = document.getElementById('mob');
      const burger = document.querySelector('.burger');
      if(mob) mob.classList.remove('open');
      if(burger) burger.classList.remove('x');
    }
  });

  // Click-toggle dropdowns (for keyboard / touch fallback)
  document.querySelectorAll('.nav-it').forEach(it=>{
    const a = it.querySelector('.nav-a');
    if(it.querySelector('.nav-dd')){
      a.addEventListener('click',e=>{
        e.preventDefault();
        document.querySelectorAll('.nav-it').forEach(o=>{if(o!==it)o.classList.remove('open');});
        it.classList.toggle('open');
      });
    }
  });
  document.addEventListener('click',e=>{
    if(!e.target.closest('.nav-it')) document.querySelectorAll('.nav-it.open').forEach(o=>o.classList.remove('open'));
  });

  // Reveal observer
  const io = new IntersectionObserver(ents=>{
    ents.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});
  },{threshold:.12,rootMargin:'0px 0px -80px 0px'});
  document.querySelectorAll('.rev').forEach(el=>io.observe(el));

  // Lenis (desktop only). Single RAF source — gsap.ticker if GSAP loaded, else own loop.
  if(window.Lenis && !IS_TOUCH && !IS_REDUCED){
    try{
      const lenis = new Lenis({lerp:.085,wheelMultiplier:.9,smoothWheel:true,syncTouch:false});
      window.__lenis = lenis;
      if(window.gsap && window.ScrollTrigger){
        gsap.registerPlugin(ScrollTrigger);
        lenis.on('scroll',ScrollTrigger.update);
        gsap.ticker.add(t=>lenis.raf(t*1000));
        gsap.ticker.lagSmoothing(0);
        if(document.querySelector('.hero-inner')){
          gsap.to('.hero-inner',{opacity:0,scale:.94,y:-50,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
          gsap.to('.hero-img',{scale:1.1,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
        }
      } else {
        function raf(t){lenis.raf(t);requestAnimationFrame(raf);}
        requestAnimationFrame(raf);
      }
    } catch(err){
      console.warn('Lenis init failed, using native scroll', err);
      document.documentElement.style.overflow='';
      document.body.style.overflow='';
    }
  }

  // Vanilla-Tilt — desktop only, lighter settings
  if(window.VanillaTilt && !IS_TOUCH && !IS_REDUCED){
    VanillaTilt.init(document.querySelectorAll('.card,.div-card,.k-card,.news-it'),{max:4,speed:600,glare:true,'max-glare':.15,perspective:1400,scale:1.01});
  }
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PRISKALKULATOR — multi-step with live estimate
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const CALC_CATEGORIES = {
  nybygg:{
    name:'Nybygg', unit:'kr/m²', base:32000,
    types:[
      {l:'Bolig (enkel standard)', mul:0.85, d:'Praktisk, ren standard'},
      {l:'Bolig (medium standard)', mul:1.00, d:'Vanlig kvalitetsnivå'},
      {l:'Bolig (høy standard)', mul:1.30, d:'Premium finish'},
      {l:'Hytte', mul:0.92, d:'Fritidsbolig'},
    ],
    size:{min:30, max:400, def:140, unit:'m²'}
  },
  byggfornying:{
    name:'Byggfornying', unit:'kr/m²', base:18000,
    types:[
      {l:'Etterisolering', mul:0.45, d:'Vegg/loft/grunn'},
      {l:'Bytte kledning', mul:0.65, d:'Inkl. impregnering'},
      {l:'Skifte vinduer', mul:0.55, d:'A-energiklasse'},
      {l:'Full fasadefornying', mul:1.00, d:'Alt over'},
    ],
    size:{min:20, max:300, def:120, unit:'m²'}
  },
  ombygging:{
    name:'Ombygging', unit:'kr/m²', base:24000,
    types:[
      {l:'Tilbygg', mul:1.00, d:'Utvidelse av eksisterende'},
      {l:'Påbygg', mul:1.15, d:'Etasje på toppen'},
      {l:'Garasje', mul:0.70, d:'Frittstående/integrert'},
      {l:'Carport', mul:0.42, d:'Bærekonstruksjon + tak'},
    ],
    size:{min:15, max:250, def:60, unit:'m²'}
  },
  vatrom:{
    name:'Våtrom', unit:'fastpris', base:0,
    types:[
      {l:'Lite bad (<5 m²)', mul:1, fix:185000, d:'WC, dusj, vask'},
      {l:'Standard bad (5–8 m²)', mul:1, fix:260000, d:'Komplett oppussing'},
      {l:'Stort bad (8–12 m²)', mul:1, fix:340000, d:'Med badekar/spa'},
      {l:'Vaskerom', mul:1, fix:120000, d:'Praktisk og rent'},
    ],
    size:{min:1, max:1, def:1, unit:''}
  },
  blikk:{
    name:'Blikk og tak', unit:'kr/m²', base:1850,
    types:[
      {l:'Stålplate-tak', mul:1.00, d:'Ny tekking'},
      {l:'Skifertekking', mul:1.85, d:'Tradisjonell skifer'},
      {l:'Renner og nedløp', mul:0.42, d:'Komplett system'},
      {l:'Beslag og detaljer', mul:0.62, d:'Skreddersydd'},
    ],
    size:{min:20, max:600, def:130, unit:'m²'}
  },
  maler:{
    name:'Maling', unit:'kr/m²', base:380,
    types:[
      {l:'Innvendig maling', mul:1.00, d:'Vegg + tak'},
      {l:'Utvendig maling', mul:1.45, d:'Inkl. forarbeid'},
      {l:'Tapetsering', mul:1.25, d:'Inkl. materialer'},
      {l:'Gulvlegging', mul:2.10, d:'Vinyl/parkett'},
    ],
    size:{min:10, max:400, def:80, unit:'m²'}
  }
};

function initCalc(){
  const root = document.getElementById('calc-root');
  if(!root) return;

  let state = {cat:null, type:null, size:null, name:'', tel:'', email:''};
  const steps = ['cat','type','size','contact','result'];
  let cur = 0;

  function paint(){
    const pct = ((cur+1)/steps.length)*100;
    let body = '';

    if(steps[cur]==='cat'){
      body = `<div class="calc-q">Hva trenger du <em>hjelp med?</em></div>
        <div class="calc-d">Velg kategori — vi gir deg et erfaringsbasert prisestimat.</div>
        <div class="calc-opts">${Object.entries(CALC_CATEGORIES).map(([k,v])=>`
          <button class="calc-opt${state.cat===k?' sel':''}" data-cat="${k}">
            <div class="calc-opt-h">${v.name}</div>
            <div class="calc-opt-d">${v.unit==='fastpris'?'Fastpris':v.unit}</div>
          </button>
        `).join('')}</div>`;
    }
    else if(steps[cur]==='type'){
      const cat = CALC_CATEGORIES[state.cat];
      body = `<div class="calc-q">Hvilken <em>type ${cat.name.toLowerCase()}?</em></div>
        <div class="calc-d">Vi tilpasser estimatet basert på prosjekttype.</div>
        <div class="calc-opts">${cat.types.map((t,i)=>`
          <button class="calc-opt${state.type===i?' sel':''}" data-type="${i}">
            <div class="calc-opt-h">${t.l}</div>
            <div class="calc-opt-d">${t.d}</div>
            ${t.fix?`<div class="calc-opt-p">fra ${(t.fix/1000).toFixed(0)}k</div>`:''}
          </button>
        `).join('')}</div>`;
    }
    else if(steps[cur]==='size'){
      const cat = CALC_CATEGORIES[state.cat];
      const sz = state.size ?? cat.size.def;
      const isFixed = cat.types[state.type].fix;
      if(isFixed){
        body = `<div class="calc-q">Når ønsker du <em>oppstart?</em></div>
          <div class="calc-d">Vi gir deg en indikasjon på hvor raskt vi kan starte.</div>
          <div class="calc-inp-grid single"><div class="calc-inp"><label>Ønsket oppstart</label><input type="month" id="ci-start"/></div></div>`;
      } else {
        body = `<div class="calc-q">Hvor <em>stort er prosjektet?</em></div>
          <div class="calc-d">Areal i ${cat.size.unit}. Estimatet justeres direkte.</div>
          <div class="calc-inp-grid single"><div class="calc-inp"><label>Areal (${cat.size.unit})</label><input type="number" id="ci-size" min="${cat.size.min}" max="${cat.size.max}" value="${sz}"/></div></div>`;
      }
    }
    else if(steps[cur]==='contact'){
      body = `<div class="calc-q">Få et <em>uforpliktende tilbud.</em></div>
        <div class="calc-d">Vi tar kontakt innen 24 timer på hverdager.</div>
        <div class="calc-inp-grid">
          <div class="calc-inp"><label>Navn</label><input type="text" id="ci-name" value="${state.name}" placeholder="For- og etternavn"/></div>
          <div class="calc-inp"><label>Telefon</label><input type="tel" id="ci-tel" value="${state.tel}" placeholder="00 00 00 00"/></div>
          <div class="calc-inp" style="grid-column:1/-1;"><label>E-post</label><input type="email" id="ci-email" value="${state.email}" placeholder="navn@epost.no"/></div>
        </div>`;
    }
    else if(steps[cur]==='result'){
      const cat = CALC_CATEGORIES[state.cat];
      const t = cat.types[state.type];
      const sz = state.size || cat.size.def;
      let total;
      if(t.fix){ total = t.fix; }
      else { total = Math.round(cat.base * t.mul * sz); }
      const vat = Math.round(total * 0.25);
      const grand = total + vat;
      body = `<div class="calc-q">Ditt <em>estimat.</em></div>
        <div class="calc-d">Basert på erfaringspriser fra tilsvarende prosjekter. Eksakt pris settes etter befaring.</div>
        <div class="calc-result">
          <div class="calc-result-l">Total inkl. mva</div>
          <div class="calc-result-v">${grand.toLocaleString('no-NO')} kr</div>
          <div class="calc-line"><span>${cat.name} · ${t.l}</span><b>${total.toLocaleString('no-NO')} kr</b></div>
          ${!t.fix?`<div class="calc-line"><span>Areal</span><b>${sz} ${cat.size.unit}</b></div>`:''}
          <div class="calc-line"><span>Mva 25%</span><b>${vat.toLocaleString('no-NO')} kr</b></div>
          <div class="calc-result-s">Vi sender en bekreftelse til <b>${state.email||'—'}</b> og tar kontakt på <b>${state.tel||'—'}</b>.</div>
        </div>`;
    }

    const nextLbl = cur === steps.length-1 ? 'Start på nytt' : (cur===steps.length-2?'Se estimat':'Neste');
    root.innerHTML = `<div class="calc">
      <div class="calc-bar">
        <div class="calc-bar-c">Steg ${cur+1} / ${steps.length}</div>
        <div class="calc-bar-d"><span style="width:${pct}%"></span></div>
      </div>
      <div class="calc-step active">
        ${body}
        <div class="calc-acts">
          ${cur>0?'<button class="calc-back" id="ci-back">← Tilbake</button>':'<span></span>'}
          ${cur<steps.length?`<button class="btn-pri" id="ci-next"><span>${nextLbl}</span><span class="btn-pri-i"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 5l7 7-7 7"/></svg></span></button>`:''}
        </div>
      </div>
    </div>`;

    initInteractionsPartial(root);

    root.querySelectorAll('.calc-opt').forEach(o=>{
      o.addEventListener('click',()=>{
        if(o.dataset.cat){ state.cat = o.dataset.cat; state.type=null; }
        if(o.dataset.type) state.type = parseInt(o.dataset.type);
        paint();
      });
    });
    const back = document.getElementById('ci-back');
    if(back) back.addEventListener('click',()=>{cur--;paint();});
    const next = document.getElementById('ci-next');
    if(next) next.addEventListener('click',()=>{
      if(steps[cur]==='cat' && !state.cat) return;
      if(steps[cur]==='type' && state.type===null) return;
      if(steps[cur]==='size'){
        const si = document.getElementById('ci-size');
        if(si) state.size = parseInt(si.value);
      }
      if(steps[cur]==='contact'){
        state.name = document.getElementById('ci-name').value;
        state.tel = document.getElementById('ci-tel').value;
        state.email = document.getElementById('ci-email').value;
      }
      if(cur===steps.length-1){
        state = {cat:null, type:null, size:null, name:'', tel:'', email:''};
        cur=0;
      } else cur++;
      paint();
    });
  }

  function initInteractionsPartial(scope){
    const ring = document.querySelector('.cur-r');
    scope.querySelectorAll('button,input').forEach(el=>{
      el.addEventListener('mouseenter',()=>ring && ring.classList.add('h'));
      el.addEventListener('mouseleave',()=>ring && ring.classList.remove('h'));
    });
    scope.querySelectorAll('.btn-pri').forEach(b=>{
      b.addEventListener('mousemove',e=>{
        const r=b.getBoundingClientRect();
        b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.22}px)`;
      });
      b.addEventListener('mouseleave',()=>{b.style.transform='';});
    });
  }

  paint();
}
