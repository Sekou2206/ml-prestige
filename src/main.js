import '@fontsource/michroma/400.css';
import '@fontsource/saira/400.css';
import '@fontsource/saira/500.css';
import '@fontsource/saira/600.css';
import './style.css';
import gsap from 'gsap';
import { Showroom } from './scene.js';
import { CarViewer } from './viewer.js';
import { CONFIG, BRANCHES, FLEET, FORMULAS, ATELIER_SPOTS, CONNEXION_NODES, CONNEXION_SERVICES, CREDITS, GALLERY, PRESTATIONS, LOC_SERVICES } from './data.js';

gsap.ticker.lagSmoothing(0);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pad = n => String(n).padStart(2, '0');
const arrow = '<svg class="arr" viewBox="0 0 28 10" aria-hidden="true"><path d="M0 5h26M22 1l4 4-4 4" /></svg>';

const state = { route: null, vehicle: FLEET[0].id, formula: 'jour', presta: 'seule', date: '', services: new Set(), profil: 'Marque', spot: 0, sheet: -1, view: '3d' };

function msg(text = 'Bonjour ML Prestige, je souhaite faire une réservation.') {
  const t = encodeURIComponent(text);
  return `https://wa.me/${CONFIG.whatsapp}?text=${t}`;
}
const tgt = 'target="_blank" rel="noopener"';
$('#cta-top').href = msg();

const showroom = new Showroom($('#gl'));
let viewer = null;

function buildChoices() {
  const wrap = $('#choices');
  wrap.innerHTML = Object.values(BRANCHES).map(b => `
    <a class="choice" href="#/${b.slug}" data-k="${b.key}">
      <span class="c-index mono">${b.index}</span>
      <span class="c-title">${b.title}</span>
      <span class="c-kicker">${b.kicker}</span>
      <span class="c-enter">${arrow}</span>
    </a>`).join('');
  let timer;
  $$('.choice', wrap).forEach(c => c.addEventListener('mouseenter', () => {
    if (state.route !== 'hall') return;
    clearTimeout(timer);
    wrap.classList.add('has-hover');
    $$('.choice', wrap).forEach(x => x.classList.toggle('on', x === c));
    showroom.setMode('hover-' + c.dataset.k, { duration: 1.6 });
  }));
  wrap.addEventListener('mouseleave', () => {
    if (state.route !== 'hall') return;
    timer = setTimeout(() => {
      wrap.classList.remove('has-hover');
      $$('.choice', wrap).forEach(x => x.classList.remove('on'));
      showroom.setMode('hall', { duration: 1.8 });
    }, 180);
  });
}

function stats(b) {
  if (!b.stats?.length) return '';
  return `<div class="stats">${b.stats.map(s => `<div><b>${s.v}<small>${s.u}</small></b><span>${s.l}</span></div>`).join('')}</div>`;
}

function hero(b, foot) {
  return `
  <div class="b-hero">
    <div class="b-head">
      <p class="kicker">${b.index} · ${b.kicker}</p>
      <h1 class="b-title">${b.title}</h1>
      ${b.line ? `<p class="b-line">${b.line}</p>` : ''}
    </div>
    <div class="b-foot">${foot || stats(b)}</div>
    <button class="b-cue" type="button" aria-label="Faire défiler"><span>Faites défiler</span><i></i></button>
  </div>`;
}

function sec(n, title, intro, body, cls = '') {
  return `
  <section class="sec ${cls}">
    <div class="wrap">
      <header class="sec-head">
        <span class="mono">${n}</span>
        <h2>${title}</h2>
        ${intro ? `<p>${intro}</p>` : ''}
      </header>
      ${body}
    </div>
  </section>`;
}

function steps(list) {
  return `<ol class="steps">${list.map(([t, d], i) => `<li><span class="mono">${pad(i + 1)}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol>`;
}

function footer(current) {
  const others = Object.values(BRANCHES).filter(b => b.key !== current);
  return `
  <section class="sec sec-end">
    <div class="wrap">
      <div class="next">
        ${others.map(o => `<a href="#/${o.slug}" class="next-link"><span class="mono">${o.index}</span><b>${o.title}</b><em>${o.kicker}</em>${arrow}</a>`).join('')}
      </div>
      <div class="contact">
        <div><span>Garage</span><a href="${CONFIG.maps}" target="_blank" rel="noopener">${CONFIG.address.join('<br />')}</a></div>
        <div><span>Téléphone</span>${CONFIG.phones.map(p => `<a href="tel:+33${p.replace(/\s/g, '').slice(1)}">${p}</a>`).join('')}</div>
        <div><span>Email</span><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></div>
        <div><span>Réseaux</span><a href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram ${CONFIG.instagramHandle}</a></div>
      </div>
      <footer class="foot">
        <img src="./img/logo-wings.png" alt="ML Prestige" />
        <nav class="foot-links">
          <a href="#/">Accueil</a>
          <a href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram</a>
          <a href="${msg()}" ${tgt}>Réservation</a>
        </nav>
        <p class="foot-note">© ${new Date().getFullYear()} ML Prestige</p>
      </footer>
      <p class="credits">${CREDITS}</p>
    </div>
  </section>`;
}

function locationView() {
  const b = BRANCHES.location;
  return `${hero(b)}
  <div class="b-body">
    ${sec('01', 'La collection', 'Ouvrez une fiche pour faire tourner le véhicule à 360°.', `
      <div class="fleet">
        ${FLEET.map((f, i) => `
          <button class="car" data-i="${i}">
            <span class="car-img"><img src="${f.img}" alt="${f.name}" loading="lazy" /></span>
            <span class="car-meta">
              <span class="car-cat">${f.cat}</span>
              <span class="car-name">${f.name}</span>
              <span class="car-cta">Voir en 360° ${arrow}</span>
            </span>
          </button>`).join('')}
      </div>`)}
    ${sec('02', 'Composer votre location', 'Choisissez le véhicule et la formule. Nous revenons vers vous avec la disponibilité et le tarif.', `
      <div class="split">
        <div class="form" id="composer">
          <div class="field"><label for="veh">Véhicule</label>
            <select id="veh">${FLEET.map(f => `<option value="${f.id}" ${f.id === state.vehicle ? 'selected' : ''}>${f.name}</option>`).join('')}</select>
          </div>
          <div class="field"><label>Formule</label>
            <div class="pills" id="formulas">${FORMULAS.map(f => `<button class="pill ${f.id === state.formula ? 'on' : ''}" data-id="${f.id}">${f.label}</button>`).join('')}</div>
          </div>
          <div class="field"><label for="date">Date de départ</label><input type="date" id="date" value="${state.date}" /></div>
          <div class="field"><label>Prestation</label>
            <div class="pills" id="prestas">${PRESTATIONS.map(p => `<button class="pill ${p.id === state.presta ? 'on' : ''}" data-id="${p.id}">${p.label}</button>`).join('')}</div>
          </div>
        </div>
        <aside class="card" id="summary"></aside>
      </div>`)}
    ${sec('03', 'Nos prestations', 'Au delà de la location, nous vous accompagnons sur la route et sur vos projets.', `
      <div class="grid2">${LOC_SERVICES.map((s, i) => `<div class="tile big"><span class="mono">${pad(i + 1)}</span><b>${s.title}</b><p>${s.text}</p><a class="btn ghost" href="${msg(`Bonjour ML Prestige, je souhaite des informations sur la ${s.title.toLowerCase()}.`)}" ${tgt}>Demander ${arrow}</a></div>`).join('')}</div>`)}
    ${sec('04', 'Comment ça se passe', '', steps([
      ['Vous choisissez', 'Véhicule, formule et prestation.'],
      ['Nous confirmons', 'Disponibilité, tarif et conditions par écrit.'],
      ['Remise des clés', 'En main propre, avec présentation du véhicule.'],
      ['Vous profitez', 'Un contact direct pendant toute la location.']
    ]))}
    ${footer('location')}
  </div>`;
}

function spotBar() {
  return `
  <div class="spot-bar" id="spot-bar">
    <button class="sb-nav" data-step="-1" aria-label="Point précédent">${arrow}</button>
    <div class="sb-body" id="sb-body"></div>
    <button class="sb-nav" data-step="1" aria-label="Point suivant">${arrow}</button>
  </div>`;
}

function atelierView() {
  const b = BRANCHES.atelier;
  return `${hero(b, spotBar())}
  <div class="b-body">
    ${sec('01', 'Nos prestations', 'Chaque point du scanner correspond à un pôle de l’atelier. Touchez une prestation pour la retrouver sur le véhicule.', `
      <div class="grid4">
        ${ATELIER_SPOTS.map((s, i) => `<button class="tile" data-i="${i}">${s.img ? `<img class="tile-img" src="${s.img}" alt="${s.title}" loading="lazy" />` : ''}<span class="mono">${pad(i + 1)}</span><b>${s.title}</b><p>${s.text}</p></button>`).join('')}
      </div>`)}
    ${sec('02', 'Le protocole', '', steps([
      ['Diagnostic', 'Contrôle complet et photos à l’appui.'],
      ['Devis détaillé', 'Chaque ligne expliquée, rien d’imposé.'],
      ['Intervention', 'Suivi de l’avancée en temps réel.'],
      ['Restitution', 'Véhicule préparé, rapport remis.']
    ]))}
    ${sec('03', 'Demander un devis', 'Décrivez le véhicule et le besoin. Nous revenons vers vous avec un devis détaillé.', `
      <form class="split" id="devis">
        <div class="form">
          <div class="row2">
            <div class="field"><label for="marque">Marque</label><input id="marque" placeholder="Porsche" /></div>
            <div class="field"><label for="modele">Modèle</label><input id="modele" placeholder="911 Carrera" /></div>
          </div>
          <div class="field"><label>Prestations</label>
            <div class="pills" id="svc">${ATELIER_SPOTS.map(s => `<button type="button" class="pill ${state.services.has(s.id) ? 'on' : ''}" data-id="${s.id}">${s.title}</button>`).join('')}</div>
          </div>
          <div class="field"><label for="msg">Précisions</label><textarea id="msg" rows="4" placeholder="Bruit au freinage, révision des 60 000 km..."></textarea></div>
        </div>
        <aside class="card">
          <span class="card-k">Votre demande</span>
          <p class="card-t">Un devis détaillé, ligne par ligne, avant toute intervention.</p>
          <div class="actions">
            <button class="btn primary" type="submit">Envoyer la demande ${arrow}</button>
            <a class="btn ghost" href="${msg('Bonjour ML Prestige, je souhaite prendre un créneau à l’atelier.')}" ${tgt}>Prendre un créneau</a>
          </div>
          <p class="form-note" id="devis-note"></p>
        </aside>
      </form>`)}
    ${footer('atelier')}
  </div>`;
}

function connexionView() {
  const b = BRANCHES.connexion;
  return `${hero(b)}
  <div class="b-body">
    ${sec('01', 'En images', 'Tournages, studios, tribunes, soirées. Quelques moments partagés avec celles et ceux qui roulent avec nous.', `
      <div class="gallery">
        ${GALLERY.map((g, i) => g.type === 'video'
          ? `<button class="gal gal-video" data-i="${i}"><video src="${g.src}" poster="${g.poster}" muted loop playsinline preload="none"></video><span class="gal-tag">Vidéo</span></button>`
          : `<button class="gal" data-i="${i}"><img src="${g.src}" alt="Partenariat ML Prestige" loading="lazy" /></button>`).join('')}
      </div>`)}
    ${sec('02', 'Ce que nous faisons', '', `
      <div class="grid2">${CONNEXION_SERVICES.map((s, i) => `<div class="tile big"><span class="mono">${pad(i + 1)}</span><b>${s.title}</b><p>${s.text}</p></div>`).join('')}</div>`)}
    ${sec('03', 'Le réseau', 'Quatre pôles, un seul point d’entrée.', `
      <div class="grid4">${CONNEXION_NODES.map((n, i) => `<div class="tile"><span class="mono">${pad(i + 1)}</span><b>${n.label}</b><p>${n.text}</p></div>`).join('')}</div>`)}
    ${sec('04', 'Devenir partenaire', 'Quelques lignes suffisent. Nous revenons vers vous pour cadrer le projet.', `
      <form class="split" id="brief">
        <div class="form">
          <div class="field"><label>Vous êtes</label>
            <div class="pills" id="profil">${['Marque', 'Artiste', 'Agence', 'Particulier'].map(p => `<button type="button" class="pill ${p === state.profil ? 'on' : ''}" data-id="${p}">${p}</button>`).join('')}</div>
          </div>
          <div class="row2">
            <div class="field"><label for="bname">Nom ou structure</label><input id="bname" /></div>
            <div class="field"><label for="bdate">Date envisagée</label><input id="bdate" type="date" /></div>
          </div>
          <div class="field"><label for="bmsg">Le projet en quelques mots</label><textarea id="bmsg" rows="4"></textarea></div>
        </div>
        <aside class="card">
          <span class="card-k">Votre brief</span>
          <p class="card-t">Confidentialité garantie, un seul interlocuteur du début à la fin.</p>
          <div class="actions">
            <button class="btn primary" type="submit">Envoyer le brief ${arrow}</button>
            <a class="btn ghost" href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram</a>
          </div>
          <p class="form-note" id="brief-note"></p>
        </aside>
      </form>`)}
    ${footer('connexion')}
  </div>`;
}

function openLightbox(i) {
  const lb = $('#lightbox');
  const g = GALLERY[(i + GALLERY.length) % GALLERY.length];
  lb.dataset.i = (i + GALLERY.length) % GALLERY.length;
  lb.querySelector('.lb-media').innerHTML = g.type === 'video'
    ? `<video src="${g.src}" poster="${g.poster}" autoplay loop playsinline controls></video>`
    : `<img src="${g.src}" alt="Partenariat ML Prestige" />`;
  lb.classList.add('open');
  document.body.classList.add('locked');
}

function closeLightbox() {
  const lb = $('#lightbox');
  if (!lb.classList.contains('open')) return;
  lb.classList.remove('open');
  lb.querySelector('.lb-media').innerHTML = '';
  document.body.classList.remove('locked');
}

let vio;
function bindGallery() {
  $$('.gal').forEach(g => g.addEventListener('click', () => openLightbox(Number(g.dataset.i))));
  vio?.disconnect();
  vio = new IntersectionObserver(entries => entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  }), { threshold: 0.25 });
  $$('.gal-video video').forEach(v => vio.observe(v));
}

function buildSpots() {
  $('#spots').innerHTML = ATELIER_SPOTS.map((s, i) => `<button class="spot at" data-i="${i}" data-id="${s.id}" aria-label="${s.title}"><i>${i + 1}</i></button>`).join('')
    + CONNEXION_NODES.map(n => `<div class="spot cx" data-id="${n.id}"><i></i><span>${n.label}</span></div>`).join('');
  $$('.spot.at').forEach(el => el.addEventListener('click', () => selectSpot(Number(el.dataset.i))));
}

function selectSpot(i) {
  state.spot = (i + ATELIER_SPOTS.length) % ATELIER_SPOTS.length;
  const s = ATELIER_SPOTS[state.spot];
  $$('.spot.at').forEach((e, k) => e.classList.toggle('on', k === state.spot));
  $$('.grid4 .tile[data-i]').forEach((e, k) => e.classList.toggle('on', k === state.spot));
  const body = $('#sb-body');
  if (!body) return;
  body.innerHTML = `<span class="mono">${pad(state.spot + 1)} / ${ATELIER_SPOTS.length}</span><b>${s.title}</b><p>${s.text}</p>`;
  gsap.fromTo(body.children, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' });
}

showroom.onFrame(() => {
  const r = state.route;
  const list = r === 'atelier' ? ATELIER_SPOTS : r === 'connexion' ? CONNEXION_NODES : [];
  const fade = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.5));
  $('#spots').style.opacity = fade;
  list.forEach(s => {
    const el = $(`.spot[data-id="${s.id}"]`);
    const p = showroom.project(s.id);
    if (!el || !p) return;
    el.style.transform = `translate(${p.x}px, ${p.y}px)`;
    el.classList.toggle('hidden', p.behind);
  });
});

let sheetGo = () => {};
function openSheet(i) {
  state.sheet = (i + FLEET.length) % FLEET.length;
  const f = FLEET[state.sheet];
  const pics = f.gallery || [f.img, f.alt].filter(Boolean);
  const sheet = $('#sheet');
  const fresh = !sheet.classList.contains('open');
  sheet.innerHTML = `
    <div class="sh-backdrop" data-close></div>
    <article class="sh-body" role="dialog" aria-modal="true" aria-label="${f.name}">
      <div class="sh-stage">
        <div class="sh-word" aria-hidden="true">${f.short}</div>
        <div class="sh-3d" id="sh-3d"></div>
        <img class="sh-photo" id="sh-photo" src="${f.img}" alt="${f.name}" />
        <div class="sh-load" id="sh-load">Chargement</div>
        <div class="sh-thumbs">
          <button class="th th-3d ${state.view === '3d' ? 'on' : ''}" data-v="3d"><span>360°</span></button>
          ${pics.map((src, k) => `<button class="th" data-v="photo" data-k="${k}"><img src="${src}" alt="Photo ${k + 1}" loading="lazy" /></button>`).join('')}
        </div>
        <button class="sh-arr prev" data-go="-1" aria-label="Photo précédente">${arrow}</button>
        <button class="sh-arr next" data-go="1" aria-label="Photo suivante">${arrow}</button>
        <span class="sh-count mono" id="sh-count"></span>
        <p class="sh-hint">Faites glisser pour tourner</p>
      </div>
      <div class="sh-info">
        <div class="sh-top">
          <span class="mono">${pad(state.sheet + 1)} / ${pad(FLEET.length)}</span>
          <button class="sh-close" data-close aria-label="Fermer"><span></span><span></span></button>
        </div>
        <div class="sh-main">
          <p class="kicker">${f.cat}</p>
          <h3>${f.name}</h3>
          <p class="sh-text">${f.text}</p>
          <dl class="sh-specs">${f.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
          <div class="actions">
            <a class="btn primary" href="${msg(`Bonjour ML Prestige, je souhaite réserver la ${f.name}.`)}" ${tgt}>Réserver ${arrow}</a>
            <button class="btn ghost" id="sh-rent">Louer ce véhicule</button>
          </div>
        </div>
        <div class="sh-nav">
          <button data-step="-1">Précédent</button>
          <button data-step="1">Suivant</button>
        </div>
      </div>
    </article>`;
  sheet.classList.add('open');
  sheet.dataset.view = state.view;
  sheet.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
  showroom.paused = true;
  if (fresh) gsap.fromTo('.sh-body', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
  if (!viewer) viewer = new CarViewer();
  viewer.mount($('#sh-3d'));
  const load = $('#sh-load');
  viewer.show(f.model, p => { load.textContent = `Chargement ${Math.round(p * 100)} %`; })
    .then(() => { load.classList.add('done'); })
    .catch(() => { load.textContent = 'Modèle indisponible'; sheet.dataset.view = 'photo'; });
  $$('[data-close]', sheet).forEach(b => b.addEventListener('click', closeSheet));
  $$('[data-step]', sheet).forEach(b => b.addEventListener('click', () => openSheet(state.sheet + Number(b.dataset.step))));
  let pi = 0;
  const thumbs = $$('.th', sheet);
  const setView = (v, k = pi) => {
    state.view = v;
    sheet.dataset.view = v;
    pi = (k + pics.length) % pics.length;
    if (v === 'photo') { $('#sh-photo').src = pics[pi]; $('#sh-photo').classList.toggle('contain', /-photo\.jpg$/.test(pics[pi])); }
    $('#sh-count').textContent = `${pi + 1} / ${pics.length}`;
    thumbs.forEach(x => x.classList.toggle('on', v === '3d' ? x.dataset.v === '3d' : Number(x.dataset.k) === pi));
    const on = thumbs.find(x => x.classList.contains('on'));
    const row = $('.sh-thumbs', sheet);
    if (on && row.scrollWidth > row.clientWidth) row.scrollTo({ left: on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' });
    $('.sh-stage', sheet).scrollLeft = 0;
  };
  setView(state.view, 0);
  thumbs.forEach(b => b.addEventListener('click', () => setView(b.dataset.v, Number(b.dataset.k || 0))));
  $$('[data-go]', sheet).forEach(b => b.addEventListener('click', () => setView('photo', pi + Number(b.dataset.go))));
  const ph = $('#sh-photo');
  let sx = null;
  ph.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  ph.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) setView('photo', pi + (dx < 0 ? 1 : -1));
    sx = null;
  });
  sheetGo = d => setView('photo', pi + d);
  $('#sh-rent').addEventListener('click', () => {
    state.vehicle = f.id;
    const sel = $('#veh');
    if (sel) { sel.value = f.id; sel.dispatchEvent(new Event('change')); }
    closeSheet();
    setTimeout(() => $('#composer')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 400);
  });
}

function closeSheet() {
  const sheet = $('#sheet');
  if (!sheet.classList.contains('open')) return;
  viewer?.stop();
  gsap.to('.sh-body', {
    y: 24, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => {
      sheet.classList.remove('open');
      sheet.setAttribute('aria-hidden', 'true');
      sheet.innerHTML = '';
      document.body.classList.remove('locked');
      updatePause();
    }
  });
}

$('#lightbox .lb-close').addEventListener('click', closeLightbox);
$('#lightbox .lb-bg').addEventListener('click', closeLightbox);
$$('#lightbox [data-step]').forEach(b => b.addEventListener('click', () => openLightbox(Number($('#lightbox').dataset.i) + Number(b.dataset.step))));

window.addEventListener('keydown', e => {
  if ($('#lightbox').classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') openLightbox(Number($('#lightbox').dataset.i) + 1);
    if (e.key === 'ArrowLeft') openLightbox(Number($('#lightbox').dataset.i) - 1);
    return;
  }
  if ($('#sheet').classList.contains('open')) {
    if (e.key === 'Escape') closeSheet();
    const photo = $('#sheet').dataset.view === 'photo';
    if (e.key === 'ArrowRight') photo ? sheetGo(1) : openSheet(state.sheet + 1);
    if (e.key === 'ArrowLeft') photo ? sheetGo(-1) : openSheet(state.sheet - 1);
  } else if (state.route === 'atelier' && window.scrollY < 200) {
    if (e.key === 'ArrowRight') selectSpot(state.spot + 1);
    if (e.key === 'ArrowLeft') selectSpot(state.spot - 1);
  }
});

function bindLocation() {
  const summary = () => {
    const f = FLEET.find(x => x.id === state.vehicle);
    const fo = FORMULAS.find(x => x.id === state.formula);
    const pr = PRESTATIONS.find(x => x.id === state.presta);
    const d = state.date ? new Date(state.date + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) : 'À définir';
    $('#summary').innerHTML = `
      <span class="card-k">Votre sélection</span>
      <img class="card-img" src="${f.img}" alt="" />
      <p class="card-t">${f.name}</p>
      <dl class="card-list">
        <div><dt>Formule</dt><dd>${fo.label}</dd></div>
        <div><dt>Départ</dt><dd>${d}</dd></div>
        <div><dt>Prestation</dt><dd>${pr.label}</dd></div>
        <div><dt>Tarif</dt><dd>Sur demande</dd></div>
      </dl>
      <div class="actions">
        <a class="btn primary" href="${msg(`Bonjour ML Prestige, je souhaite réserver la ${f.name}. Formule : ${fo.label}. Départ : ${d}. Prestation : ${pr.label}.`)}" ${tgt}>Réserver ${arrow}</a>
        <a class="btn ghost" href="${CONFIG.instagram}" target="_blank" rel="noopener">Nous écrire</a>
      </div>`;
  };
  $$('.car').forEach(c => {
    c.addEventListener('click', () => openSheet(Number(c.dataset.i)));
    c.addEventListener('pointerenter', () => {
      if (!viewer) viewer = new CarViewer();
      viewer.get(FLEET[Number(c.dataset.i)].model);
    }, { once: true });
  });
  $('#veh').addEventListener('change', e => { state.vehicle = e.target.value; summary(); });
  $$('#formulas .pill').forEach(p => p.addEventListener('click', () => {
    state.formula = p.dataset.id;
    $$('#formulas .pill').forEach(x => x.classList.toggle('on', x === p));
    summary();
  }));
  $$('#prestas .pill').forEach(p => p.addEventListener('click', () => {
    state.presta = p.dataset.id;
    $$('#prestas .pill').forEach(x => x.classList.toggle('on', x === p));
    summary();
  }));
  $('#date').addEventListener('change', e => { state.date = e.target.value; summary(); });
  summary();
}

function send(subject, body, noteEl) {
  if (CONFIG.email) {
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    noteEl.textContent = 'Votre messagerie s’ouvre avec la demande préremplie.';
  } else {
    navigator.clipboard?.writeText(body).catch(() => {});
    noteEl.textContent = 'Demande copiée. Il ne reste qu’à la coller dans un message Instagram.';
    window.open(CONFIG.instagram, '_blank', 'noopener');
  }
}

function bindAtelier() {
  $$('.sb-nav').forEach(b => b.addEventListener('click', () => selectSpot(state.spot + Number(b.dataset.step))));
  $$('.grid4 .tile[data-i]').forEach(t => t.addEventListener('click', () => {
    selectSpot(Number(t.dataset.i));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }));
  $$('#svc .pill').forEach(p => p.addEventListener('click', () => {
    const id = p.dataset.id;
    state.services.has(id) ? state.services.delete(id) : state.services.add(id);
    p.classList.toggle('on', state.services.has(id));
  }));
  $('#devis').addEventListener('submit', e => {
    e.preventDefault();
    const svc = [...state.services].map(id => ATELIER_SPOTS.find(s => s.id === id).title).join(', ') || 'à préciser';
    send('Devis Atelier ML Prestige', `Demande de devis Atelier\nVéhicule : ${$('#marque').value} ${$('#modele').value}\nPrestations : ${svc}\nPrécisions : ${$('#msg').value}`, $('#devis-note'));
  });
  selectSpot(state.spot);
}

function bindConnexion() {
  bindGallery();
  $$('#profil .pill').forEach(p => p.addEventListener('click', () => {
    state.profil = p.dataset.id;
    $$('#profil .pill').forEach(x => x.classList.toggle('on', x === p));
  }));
  $('#brief').addEventListener('submit', e => {
    e.preventDefault();
    send('Brief Connexion ML Prestige', `Brief Connexion\nProfil : ${state.profil}\nNom : ${$('#bname').value}\nDate : ${$('#bdate').value}\nProjet : ${$('#bmsg').value}`, $('#brief-note'));
  });
}

let io;
function observe() {
  io?.disconnect();
  io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$('.sec .wrap').forEach(p => io.observe(p));
}

function updatePause() {
  showroom.paused = $('#sheet').classList.contains('open') || window.scrollY > window.innerHeight * 1.1;
  const fade = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.5));
  $('#spots').style.opacity = fade;
  $('#spots').style.visibility = fade < 0.02 ? 'hidden' : 'visible';
  document.body.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', updatePause, { passive: true });

let first = true;
function route() {
  const hash = location.hash.replace('#/', '').replace('#', '');
  const key = Object.values(BRANCHES).find(b => b.slug === hash)?.key || (BRANCHES[hash] ? hash : 'location');
  if (key === state.route) return;
  const prev = state.route;
  state.route = key;
  closeSheet();
  closeLightbox();
  const d = first ? 0.01 : 2.2;
  const hall = $('#hall'), branch = $('#branch');
  const swap = () => {
    document.body.dataset.route = key;
    $('#word span').textContent = key === 'hall' ? 'PRESTIGE' : BRANCHES[key].title.toUpperCase();
    gsap.fromTo('#word span', { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'power3.out', delay: 0.3 });
    $$('.switch a').forEach(a => a.classList.toggle('on', a.dataset.k === key));
    window.scrollTo({ top: 0 });
    if (key === 'hall') {
      branch.innerHTML = '';
      branch.classList.remove('active');
      hall.classList.add('active');
      gsap.fromTo($$('.hall-head > *, .choice'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: 'power3.out', delay: first ? 0.3 : 0.5 });
    } else {
      hall.classList.remove('active');
      branch.innerHTML = key === 'location' ? locationView() : key === 'atelier' ? atelierView() : connexionView();
      branch.classList.add('active');
      $('.b-cue')?.addEventListener('click', () => window.scrollTo({ top: window.innerHeight * 0.92, behavior: 'smooth' }));
      if (key === 'location') bindLocation();
      if (key === 'atelier') bindAtelier();
      if (key === 'connexion') bindConnexion();
      gsap.fromTo($$('.b-head > *'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: 'power3.out', delay: 0.4 });
      gsap.fromTo('.b-foot', { opacity: 0 }, { opacity: 1, duration: 1, delay: key === 'atelier' ? 3 : 1 });
      observe();
    }
    updatePause();
  };
  showroom.setMode(key, { duration: d });
  if (first) swap();
  else gsap.to('#curtain', { opacity: 1, duration: 0.3, onComplete: () => { swap(); gsap.to('#curtain', { opacity: 0, duration: 0.7 }); } });
  first = false;
}

buildChoices();
buildSpots();

const fill = $('#loader-fill');
Promise.all([
  showroom.load('./models/fleet/g63.glb', p => { fill.style.transform = `scaleX(${p * 0.95})`; }),
  document.fonts?.ready || Promise.resolve()
]).then(() => {
  fill.style.transform = 'scaleX(1)';
  route();
  gsap.to('#loader', { opacity: 0, duration: 0.9, delay: 0.4, onComplete: () => $('#loader')?.remove() });
  document.body.classList.add('ready');
}).catch(err => console.error(err));

window.addEventListener('hashchange', route);
