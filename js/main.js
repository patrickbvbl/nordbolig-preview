/* ============================================================
   NordBolig — main.js
   Vanilla JS. Ingen dependencies → hurtigt på mobil.
   ============================================================ */
(() => {
  'use strict';
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const kr = n => new Intl.NumberFormat('da-DK').format(Math.round(n)) + ' kr.';

  /* ---------- BOLIG-DATA ---------- */
  const IMG = 'https://images.unsplash.com/';
  const q = '?auto=format&fit=crop&w=1000&q=80';
  const properties = [
    { id:1, price:12500000, addr:'Strandvejen 214', area:'Hellerup, Nordsjælland', region:'Nordsjælland',
      rooms:6, m2:284, year:2021, tag:'Nybyggeri',
      img:'photo-1600585154340-be6161a56a0c',
      gallery:['photo-1600607687939-ce8a6c25118c','photo-1600566753086-00f18fb6b3ea','photo-1600585154340-be6161a56a0c'],
      desc:'Arkitekttegnet villa i to plan med panoramaudsigt over Øresund. Gennemført med naturmaterialer, gulvvarme og et lysindfald, der forandrer sig med dagen.' },
    { id:2, price:8900000, addr:'Frederiksgade 8, 4.', area:'Indre By, København', region:'København',
      rooms:4, m2:146, year:2019, tag:'Lejlighed',
      img:'photo-1502672260266-1c1ef2d93688',
      gallery:['photo-1560448204-e02f11c3d0e2','photo-1502005097973-6a7082348e28','photo-1502672260266-1c1ef2d93688'],
      desc:'Elegant penthouse med to altaner og udsigt over byens tage. Åbent køkken-alrum, egetræsgulve og en stemning af rolig luksus midt i byen.' },
    { id:3, price:4750000, addr:'Kastanie Allé 31', area:'Risskov, Aarhus', region:'Aarhus',
      rooms:5, m2:171, year:2018, tag:'Villa',
      img:'photo-1568605114967-8130f3a36994',
      gallery:['photo-1600566753190-17f0baa2a6c3','photo-1600210492486-724fe5c67fb0','photo-1568605114967-8130f3a36994'],
      desc:'Familievenlig funkisvilla tæt på skov og strand. Store vinduespartier, dobbelt carport og en indhegnet have med plads til leg.' },
    { id:4, price:18900000, addr:'Rungsted Strandvej 102', area:'Rungsted, Nordsjælland', region:'Nordsjælland',
      rooms:7, m2:342, year:2022, tag:'Eksklusiv',
      img:'photo-1613977257363-707ba9348227',
      gallery:['photo-1600047509807-ba8f99d2cdde','photo-1600566753086-00f18fb6b3ea','photo-1613977257363-707ba9348227'],
      desc:'Herskabelig strandvilla med privat bådebro, indendørs pool og wellness-afdeling. En sjælden ejendom for den, der søger det absolut ypperste.' },
    { id:5, price:3450000, addr:'Nyborgvej 47', area:'Odense C, Fyn', region:'Fyn',
      rooms:4, m2:132, year:2016, tag:'Villa',
      img:'photo-1570129477492-45c003edd2be',
      gallery:['photo-1493809842364-78817add7ffb','photo-1583608205776-bfd35f0d9f83','photo-1570129477492-45c003edd2be'],
      desc:'Charmerende murermestervilla i et af Odenses mest attraktive kvarterer. Nyrenoveret køkken og en lun, syd-vendt terrasse.' },
    { id:6, price:6500000, addr:'Havnegade 19, 2.', area:'Aarhus Ø, Aarhus', region:'Aarhus',
      rooms:3, m2:118, year:2020, tag:'Lejlighed',
      img:'photo-1512917774080-9991f1c4c750',
      gallery:['photo-1502005097973-6a7082348e28','photo-1560448204-e02f11c3d0e2','photo-1512917774080-9991f1c4c750'],
      desc:'Moderne havnelejlighed med altan i vandkanten. Rå og raffineret på samme tid — beton, glas og lys i skøn forening.' },
    { id:7, price:22500000, addr:'Sølystvej 3', area:'Klampenborg, Nordsjælland', region:'Nordsjælland',
      rooms:8, m2:410, year:2023, tag:'Nybyggeri',
      img:'photo-1600047509807-ba8f99d2cdde',
      gallery:['photo-1600607687939-ce8a6c25118c','photo-1600585154340-be6161a56a0c','photo-1600047509807-ba8f99d2cdde'],
      desc:'Nyopført arkitekturperle ved Dyrehaven. Dobbelthøjt entré, skjult teknik og materialer i verdensklasse. Indflytningsklar til efteråret.' },
    { id:8, price:5250000, addr:'Classensgade 62, 3.', area:'Østerbro, København', region:'København',
      rooms:3, m2:104, year:2017, tag:'Lejlighed',
      img:'photo-1560185007-cde436f6a4d0',
      gallery:['photo-1560448204-e02f11c3d0e2','photo-1502005097973-6a7082348e28','photo-1560185007-cde436f6a4d0'],
      desc:'Klassisk københavnerlejlighed med stuk, fiskebensparket og fransk altan. Nænsomt moderniseret med respekt for de originale detaljer.' },
    { id:9, price:9800000, addr:'Skovbrynet 12', area:'Middelfart, Fyn', region:'Fyn',
      rooms:6, m2:236, year:2021, tag:'Villa',
      img:'photo-1580587771525-78b9dba3b914',
      gallery:['photo-1600566753190-17f0baa2a6c3','photo-1600210492486-724fe5c67fb0','photo-1580587771525-78b9dba3b914'],
      desc:'Skarptskåren nybygget villa med udsigt over Lillebælt. Bæredygtige materialer, solceller og et gennemtænkt lysdesign i hvert rum.' }
  ];

  /* ============================================================
     1) LOADER
     ============================================================ */
  const loader = $('#loader');
  const finishLoad = () => {
    document.body.classList.add('is-loaded');
    loader.classList.add('is-done');
    setTimeout(() => loader.remove(), 900);
  };
  window.addEventListener('load', () => setTimeout(finishLoad, reduced ? 200 : 1900));
  setTimeout(() => { if (loader.isConnected) finishLoad(); }, 4200); // failsafe

  /* ============================================================
     2) NAV — scroll-state, burger, smooth scroll
     ============================================================ */
  const nav = $('#nav'), burger = $('#burger'), navLinks = $('#navLinks');
  const onScrollNav = () => nav.classList.toggle('is-scrolled', scrollY > 40);
  onScrollNav();
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
  });
  $$('[data-scroll]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    navLinks.classList.remove('is-open'); burger.classList.remove('is-open');
    t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }));

  /* ---------- scroll progress bar ---------- */
  const bar = $('#scrollProgress');
  const updateProgress = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
  };

  /* ============================================================
     3) HERO PARALLAX
     ============================================================ */
  const heroMedia = $('#heroMedia');
  const parallax = () => {
    if (reduced) return;
    const y = scrollY;
    if (y < innerHeight) heroMedia.style.transform = `translateY(${y * 0.35}px)`;
  };

  /* master scroll handler (rAF-throttlet) */
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScrollNav(); updateProgress(); parallax(); ticking = false; });
  }, { passive: true });
  updateProgress();

  /* ============================================================
     4) SCROLL-REVEAL (IntersectionObserver)
     ============================================================ */
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ============================================================
     5) TAL-TÆLLERE
     ============================================================ */
  const countIO = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count, suffix = el.dataset.suffix || '';
      const dur = 1600, t0 = performance.now();
      const step = now => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(el => countIO.observe(el));

  /* ============================================================
     6) BOLIGKORT — render + filtrering + 3D-tilt
     ============================================================ */
  const grid = $('#grid'), gridEmpty = $('#gridEmpty');

  const cardHTML = p => `
    <article class="card is-showing" data-id="${p.id}" tabindex="0" role="button" aria-label="${p.addr}">
      <div class="card__media">
        <img src="${IMG}${p.img}${q}" alt="${p.addr}" loading="lazy">
        <span class="card__tag">${p.tag}</span>
        <button class="card__fav" aria-label="Gem bolig" tabindex="-1">♡</button>
        <div class="card__overlay"><span>Se bolig →</span></div>
      </div>
      <div class="card__body">
        <div class="card__price">${kr(p.price)}</div>
        <div class="card__addr">${p.addr}</div>
        <div class="card__area">${p.area}</div>
        <div class="card__specs"><span><b>${p.rooms}</b> vær.</span><span><b>${p.m2}</b> m²</span><span>Opført <b>${p.year}</b></span></div>
      </div>
    </article>`;

  const attachTilt = card => {
    if (reduced || matchMedia('(hover:none)').matches) return;
    const media = $('.card__media', card);
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  };

  const bindCard = card => {
    attachTilt(card);
    const open = () => openDetail(+card.dataset.id);
    card.addEventListener('click', e => { if (!e.target.closest('.card__fav')) open(); });
    card.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
    $('.card__fav', card).addEventListener('click', e => {
      e.stopPropagation();
      e.currentTarget.textContent = e.currentTarget.textContent === '♡' ? '♥' : '♡';
    });
  };

  const filters = { omraade:'', vaerelser:'', pris:'' };
  const applyFilters = () => {
    const list = properties.filter(p =>
      (!filters.omraade  || p.region === filters.omraade) &&
      (!filters.vaerelser|| p.rooms >= +filters.vaerelser) &&
      (!filters.pris     || p.price <= +filters.pris));
    // blød ud-animation, derefter render
    $$('.card', grid).forEach(c => c.classList.add('is-hiding'));
    setTimeout(() => {
      grid.innerHTML = list.map(cardHTML).join('');
      $$('.card', grid).forEach(bindCard);
      gridEmpty.hidden = list.length > 0;
    }, reduced ? 0 : 260);
  };
  $$('#filters select').forEach(sel => sel.addEventListener('change', e => {
    filters[e.target.dataset.filter] = e.target.value;
    applyFilters();
  }));
  // initial render
  grid.innerHTML = properties.map(cardHTML).join('');
  $$('.card', grid).forEach(bindCard);

  /* ============================================================
     7) BOLIG-DETALJE OVERLAY (blød "side"-overgang)
     ============================================================ */
  const detail = $('#detail'), detailInner = $('#detailInner'), detailClose = $('#detailClose');
  const openDetail = id => {
    const p = properties.find(x => x.id === id); if (!p) return;
    detailInner.innerHTML = `
      <div class="detail__hero"><img src="${IMG}${p.img}?auto=format&fit=crop&w=1800&q=80" alt="${p.addr}"></div>
      <div class="detail__head">
        <div class="detail__price">${kr(p.price)}</div>
        <div class="detail__addr">${p.addr}</div>
        <div class="detail__area">${p.area} · ${p.tag}</div>
      </div>
      <div class="detail__specs">
        <div><b>${p.rooms}</b><span>Værelser</span></div>
        <div><b>${p.m2} m²</b><span>Boligareal</span></div>
        <div><b>${p.year}</b><span>Opførelsesår</span></div>
        <div><b>${kr(Math.round(p.price / p.m2))}</b><span>Pris pr. m²</span></div>
      </div>
      <p class="detail__desc">${p.desc}</p>
      <div class="detail__gallery">
        ${p.gallery.map(g => `<img src="${IMG}${g}${q}" alt="Billede af ${p.addr}" loading="lazy">`).join('')}
      </div>
      <div class="detail__actions">
        <a href="#kontakt" class="btn btn--gold" data-detail-contact>Book fremvisning</a>
        <a href="#" class="btn btn--ghost" onclick="return false">◷ 3D-rundvisning</a>
      </div>`;
    detail.classList.add('is-open');
    detail.setAttribute('aria-hidden', 'false');
    detail.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    $('[data-detail-contact]', detailInner).addEventListener('click', e => { e.preventDefault(); closeDetail(); setTimeout(() => $('#kontakt').scrollIntoView({behavior:'smooth'}), 300); });
  };
  const closeDetail = () => {
    detail.classList.remove('is-open');
    detail.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  detailClose.addEventListener('click', closeDetail);
  addEventListener('keydown', e => { if (e.key === 'Escape' && detail.classList.contains('is-open')) closeDetail(); });

  /* ============================================================
     8) DANMARKSKORT
     ============================================================ */
  const readoutName = $('.areas__readout-name'), readoutCount = $('.areas__readout-count');
  $$('.dkmap__region').forEach(region => {
    region.addEventListener('click', () => {
      const area = region.dataset.area;
      $$('.dkmap__region').forEach(r => r.classList.remove('is-active'));
      region.classList.add('is-active');
      const n = properties.filter(p => p.region === area).length;
      readoutName.textContent = area;
      readoutCount.textContent = n > 0 ? `${n} ${n === 1 ? 'bolig' : 'boliger'} til salg` : 'Ingen boliger lige nu';
    });
  });

  /* ============================================================
     9) LÅNBEREGNER + live graf
     ============================================================ */
  const rPris = $('#rangePris'), rUdb = $('#rangeUdb'), rRente = $('#rangeRente'), rAar = $('#rangeAar');
  const vPris = $('#valPris'), vUdb = $('#valUdb'), vRente = $('#valRente'), vAar = $('#valAar');
  const vYdelse = $('#valYdelse'), vLaan = $('#valLaan');
  const cLine = $('#calcLine'), cArea = $('#calcArea');

  const monthlyPayment = (loan, annualRate, years) => {
    const r = annualRate / 100 / 12, n = years * 12;
    if (r === 0) return loan / n;
    return loan * r / (1 - Math.pow(1 + r, -n));
  };

  const drawChart = (loan, rate, years) => {
    const W = 320, H = 160, pts = 24;
    const maxYears = 30;
    let d = '';
    const coords = [];
    for (let i = 0; i <= pts; i++) {
      const yr = 5 + (maxYears - 5) * (i / pts);
      const m = monthlyPayment(loan, rate, yr);
      coords.push({ yr, m });
    }
    const min = Math.min(...coords.map(c => c.m)), max = Math.max(...coords.map(c => c.m));
    const x = i => (i / pts) * W;
    const y = m => H - 12 - ((m - min) / (max - min || 1)) * (H - 30);
    coords.forEach((c, i) => { d += (i ? 'L' : 'M') + x(i).toFixed(1) + ',' + y(c.m).toFixed(1) + ' '; });
    cLine.setAttribute('d', d.trim());
    cArea.setAttribute('d', `${d}L${W},${H}L0,${H}Z`);
  };

  const recalc = () => {
    const pris = +rPris.value, udbPct = +rUdb.value, rente = +rRente.value, aar = +rAar.value;
    const udb = pris * udbPct / 100;
    const loan = pris - udb;
    const m = monthlyPayment(loan, rente, aar);
    vPris.textContent  = kr(pris);
    vUdb.textContent   = udbPct + ' %';
    vRente.textContent = rente.toFixed(1).replace('.', ',') + ' %';
    vAar.textContent   = aar + ' år';
    vYdelse.textContent = kr(m) + '/md';
    vLaan.textContent  = 'Lånebehov: ' + kr(loan) + ' · Udbetaling: ' + kr(udb);
    drawChart(loan, rente, aar);
  };
  [rPris, rUdb, rRente, rAar].forEach(r => r.addEventListener('input', recalc));
  recalc();

  /* ============================================================
     10) KONTAKTFORMULAR
     ============================================================ */
  const form = $('#contactForm'), note = $('#formNote'), submitBtn = $('#cSubmit');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      $$('input,textarea', form).forEach(f => { if (!f.checkValidity()) f.closest('.field').classList.add('shake'); });
      setTimeout(() => $$('.field').forEach(f => f.classList.remove('shake')), 500);
      return;
    }
    submitBtn.textContent = 'Sender…';
    setTimeout(() => {
      submitBtn.textContent = '✓ Sendt';
      note.hidden = false;
      form.reset();
      setTimeout(() => { submitBtn.textContent = 'Send besked'; }, 2600);
    }, 900);
  });

  /* ============================================================
     11) 3D-HUS (CSS 3D, træk for at rotere — ingen dependency)
     ============================================================ */
  const viewer = $('#viewer3d');
  buildHouse(viewer);

  function buildHouse(host) {
    const stage = document.createElement('div');
    stage.className = 'house-stage';
    stage.innerHTML = `
      <div class="house">
        <div class="house__base">
          <div class="face front"></div><div class="face back"></div>
          <div class="face right"></div><div class="face left"></div>
          <div class="face top"></div><div class="face bottom"></div>
        </div>
        <div class="house__roof">
          <div class="roof roof-front"></div><div class="roof roof-back"></div>
          <div class="roof gable gable-left"></div><div class="roof gable gable-right"></div>
        </div>
      </div>`;
    host.appendChild(stage);

    const style = document.createElement('style');
    style.textContent = `
      .house-stage{position:absolute;inset:0;display:grid;place-items:center;transform-style:preserve-3d}
      .house{position:relative;width:150px;height:150px;transform-style:preserve-3d;transform:rotateX(-18deg) rotateY(-28deg);transition:transform .1s linear}
      .house *{position:absolute;transform-style:preserve-3d}
      .face{width:150px;height:100px;background:linear-gradient(160deg,#16264a,#0d1b3a);border:1px solid rgba(201,162,39,.35);box-shadow:inset 0 0 30px rgba(0,0,0,.4)}
      .house__base{width:150px;height:100px;top:50px;transform-style:preserve-3d}
      .front{transform:translateZ(75px)}
      .back{transform:rotateY(180deg) translateZ(75px)}
      .right{width:150px;transform:rotateY(90deg) translateZ(75px)}
      .left{width:150px;transform:rotateY(-90deg) translateZ(75px)}
      .top{height:150px;transform:rotateX(90deg) translateZ(50px)}
      .bottom{height:150px;background:#08101f;transform:rotateX(-90deg) translateZ(50px)}
      .front::after{content:"";position:absolute;left:58px;bottom:0;width:34px;height:60px;background:linear-gradient(180deg,rgba(201,162,39,.5),rgba(201,162,39,.15));border:1px solid rgba(201,162,39,.5)}
      .front::before,.right::before{content:"";position:absolute;top:24px;left:18px;width:30px;height:30px;background:rgba(217,189,99,.28);border:1px solid rgba(201,162,39,.5);box-shadow:52px 0 0 rgba(217,189,99,.28),52px 0 0 1px rgba(201,162,39,.5)}
      .right::before{left:30px;box-shadow:60px 0 0 rgba(217,189,99,.28)}
      .house__roof{top:0;transform-style:preserve-3d}
      .roof-front,.roof-back{width:172px;height:78px;left:-11px;background:linear-gradient(160deg,#c9a227,#8f7015);border:1px solid rgba(0,0,0,.25)}
      .roof-front{transform:translateY(12px) translateZ(38px) rotateX(52deg);transform-origin:top}
      .roof-back{transform:translateY(12px) translateZ(-38px) rotateX(-52deg);transform-origin:top}
      .gable{width:0;height:0;top:12px;border-left:75px solid transparent;border-right:75px solid transparent;border-bottom:60px solid #10203f}
      .gable-left{transform:rotateY(90deg) translateZ(75px) translateX(0)}
      .gable-right{transform:rotateY(-90deg) translateZ(75px)}
      @media (prefers-reduced-motion:no-preference){.house.auto{animation:spin 22s linear infinite}}
      @keyframes spin{from{transform:rotateX(-18deg) rotateY(-28deg)}to{transform:rotateX(-18deg) rotateY(332deg)}}
    `;
    host.appendChild(style);

    const house = $('.house', host);
    if (!reduced) house.classList.add('auto');
    let dragging = false, sx = 0, sy = 0, rotY = -28, rotX = -18;
    const setT = () => house.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    host.addEventListener('pointerdown', e => {
      dragging = true; sx = e.clientX; sy = e.clientY;
      house.classList.remove('auto'); host.classList.add('is-touched');
      host.setPointerCapture(e.pointerId);
    });
    host.addEventListener('pointermove', e => {
      if (!dragging) return;
      rotY += (e.clientX - sx) * 0.5;
      rotX = Math.max(-60, Math.min(20, rotX - (e.clientY - sy) * 0.3));
      sx = e.clientX; sy = e.clientY; setT();
    });
    const stop = () => dragging = false;
    host.addEventListener('pointerup', stop);
    host.addEventListener('pointerleave', stop);
  }

  /* shake keyframe for form-fejl */
  const s = document.createElement('style');
  s.textContent = '@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}.field.shake{animation:shake .4s}.field.shake input,.field.shake textarea{border-color:#c0435a}';
  document.head.appendChild(s);
})();
