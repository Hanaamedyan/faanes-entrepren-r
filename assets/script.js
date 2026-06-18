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
        <svg width="18" height="22" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="10" y1="12" x2="2" y2="2" stroke="white" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="10" y1="12" x2="18" y2="2" stroke="white" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="10" y1="12" x2="10" y2="22" stroke="white" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="10" cy="12" r="2.8" fill="#C8A660"/>
        </svg>
        <div style="line-height:1.2;">
          <div style="font-size:13px;font-weight:800;color:#FFFFFF;letter-spacing:-.2px;line-height:1.1;">YAMS <span style="font-weight:400;font-size:11px;color:rgba(255,255,255,.5);">AS</span></div>
          <div style="font-size:8px;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,.38);margin-top:2px;">Website Solutions</div>
        </div>
      </a>
    </div>
  </footer>