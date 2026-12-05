/* ==========================================================================
   Abdur Rahman — Portfolio interactions
   ========================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id){ return document.getElementById(id); }
  function el(tag, cls){ var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  /* ----------------------------- DATA ----------------------------- */
  var PROJECTS = [
    {
      id: 'villa-twilight',
      img: 'img/villa-twilight.jpg',
      title: 'Neoclassical Luxury Villa',
      cat: 'viz',
      catLabel: '3D Visualization',
      type: 'Residential — exterior visualisation',
      location: 'Concept design',
      tools: ['Revit', '3ds Max / V-Ray', 'Photoshop'],
      desc: 'A two-storey neoclassical villa studied in dusk lighting. The model was built from architectural drawings, then lit to show the depth of the portico, cornice mouldings and arched openings. Landscape, driveway and planting were added to place the building in its site.'
    },
    {
      id: 'project-1',
      img: 'img/project-1.png',
      title: 'Classical Residence — Facade Study',
      cat: 'arch',
      catLabel: 'Architectural Design',
      type: 'Residential — facade design',
      location: 'Concept design',
      tools: ['AutoCAD', 'Revit', 'V-Ray'],
      desc: 'A facade composition study exploring proportion, symmetry and classical detailing — full-height glazing set between pilasters, with a deep entrance portico. Drawn first in CAD to fix the proportions, then modelled and rendered for client presentation.'
    },
    {
      id: 'likhon-bhai',
      img: 'img/likhon-bhai.jpg',
      title: 'Contemporary Residence — Likhon Project',
      cat: 'arch',
      catLabel: 'Architectural Design',
      type: 'Residential — apartment building',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray'],
      desc: 'A four-storey residential building with a mixed palette of fair-faced brick, render and painted panels. The brief called for shaded balconies and a strong vertical rhythm; the visualisation was produced to agree materials and window proportions with the client before construction drawings.'
    },
    {
      id: 'villa-night',
      img: 'img/villa-night.jpg',
      title: 'Modern Villa — Night Study',
      cat: 'viz',
      catLabel: '3D Visualization',
      type: 'Residential — exterior visualisation',
      location: 'Concept design',
      tools: ['Revit', 'V-Ray', 'Photoshop'],
      desc: 'The same villa massing revisited under artificial lighting. Interior light spill, facade uplights and landscape lighting were balanced to read the material changes at night — a useful exercise in showing clients how a design behaves after dark.'
    },
    {
      id: 'house-brick',
      img: 'img/house-brick.jpg',
      title: 'Brick & Render Residence',
      cat: 'arch',
      catLabel: 'Architectural Design',
      type: 'Residential — duplex house',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'Lumion'],
      desc: 'A duplex residence combining exposed brickwork with smooth render bands. Elevation and section drawings were prepared alongside the model, and the visualisation was used to settle the brick bond and the balcony railing detail with the client.'
    },
    {
      id: 'duplex-white',
      img: 'img/duplex-white.jpg',
      title: 'White Duplex — Site Project',
      cat: 'cad',
      catLabel: 'CAD & Site',
      type: 'Residential — construction documentation',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'Revit', 'Site supervision'],
      desc: 'A duplex house I supervised on site. I produced and revised the working drawings — setting-out plans, column layouts and staircase details — and checked them against what was actually being built, resolving level and opening discrepancies on the spot.'
    },
    {
      id: 'villa-glass-balcony',
      img: 'img/villa-glass-balcony.jpg',
      title: 'Glass Balcony Villa',
      cat: 'viz',
      catLabel: '3D Visualization',
      type: 'Residential — exterior visualisation',
      location: 'Concept design',
      tools: ['Revit', 'Lumion', 'Photoshop'],
      desc: 'A contemporary villa with cantilevered glass balconies. The study focused on how transparent balustrades and deep overhangs shade the facade — and on getting the reflections and glass transmittance to read correctly in the render.'
    },
    {
      id: 'skyblue',
      img: 'img/skyblue.jpg',
      title: 'Sky Blue Residence',
      cat: 'arch',
      catLabel: 'Architectural Design',
      type: 'Residential — elevation design',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray'],
      desc: 'An elevation study built around a cool colour palette and horizontal banding. Produced as a set of options for the client, with the final scheme carried forward into construction drawings.'
    },
    {
      id: 'frontview',
      img: 'img/frontview.jpg',
      title: 'Front Elevation — Residential Block',
      cat: 'cad',
      catLabel: 'CAD Drawings',
      type: 'Residential — technical drawing',
      location: 'Bangladesh',
      tools: ['AutoCAD'],
      desc: 'A front elevation drawn to scale with material hatching, level markers and opening schedules. This is the kind of drawing that goes to the contractor, so clarity of line weight and annotation matters more than appearance.'
    },
    {
      id: 'final',
      img: 'img/final.jpg',
      title: 'Final Presentation Render',
      cat: 'viz',
      catLabel: '3D Visualization',
      type: 'Residential — presentation image',
      location: 'Concept design',
      tools: ['Revit', 'V-Ray', 'Photoshop'],
      desc: 'The closing image of a residential scheme — model, materials, lighting and post-production brought together for the client presentation. Every element from modelling to the final image was produced by me.'
    },
    {
      id: 'apartment-8th',
      img: 'img/apartment-8th.jpg',
      title: 'Eighth Floor Apartment — Interior',
      cat: 'viz',
      catLabel: '3D Visualization',
      type: 'Interior — apartment visualisation',
      location: 'Bangladesh',
      tools: ['SketchUp', 'V-Ray', 'Photoshop'],
      desc: 'An interior visualisation of an eighth-floor apartment, set up to test furniture layout, ceiling treatment and daylight penetration before fit-out. Rendered from the architectural model so the room dimensions stay true to the drawings.'
    },
    {
      id: 'backyard-mixeduse',
      img: 'img/backyard-mixeduse.jpg',
      title: 'Backyard Mixed-Use Block',
      cat: 'arch',
      catLabel: 'Architectural Design',
      type: 'Mixed-use — courtyard study',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'Revit', 'Lumion'],
      desc: 'A mixed-use block organised around a rear courtyard. The study examined how service circulation, open space and facade articulation work together on a tight urban plot.'
    },
    {
      id: 'mosque',
      img: 'img/mosque.jpg',
      title: 'Community Mosque',
      cat: 'arch',
      catLabel: 'Architectural Design',
      type: 'Religious — community building',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'Revit', 'V-Ray'],
      desc: 'A neighbourhood mosque studied in plan, section and model — prayer hall orientation, ablution area planning and the transition between street and courtyard. Detailing follows traditional forms with a simplified contemporary treatment.'
    }
  ];

  var TIMELINE = [
    {
      when: 'April 2026 — Present',
      role: 'Sub-Assistant Engineer — 3D Visualization & Design',
      org: 'SK Building Design & Construction',
      points: [
        'Produce architectural and structural drawings in AutoCAD for residential and mixed-use projects.',
        'Build Revit models and generate plans, elevations, sections and schedules from the same model.',
        'Create exterior and interior 3D visualisations for client presentation and design approval.',
        'Prepare quantity take-offs and BOQ schedules for tender and procurement.'
      ]
    },
    {
      when: 'Project-based · 6 months',
      role: 'Site Engineer — Duplex House Project',
      org: 'Residential construction, Bangladesh',
      points: [
        'Supervised day-to-day construction of a duplex residence, coordinating labour and material delivery.',
        'Checked setting-out, levels and reinforcement against the structural drawings before each pour.',
        'Raised and resolved drawing discrepancies with the design team and updated the working drawings.'
      ]
    },
    {
      when: 'October — December 2025 · 3 months',
      role: 'Engineering Intern',
      org: 'BDDL Properties Ltd',
      points: [
        'Assisted with construction drawings, site measurement and progress documentation.',
        'Supported quantity estimation and material reconciliation on active projects.'
      ]
    }
  ];

  /* ----------------------------- LOADER ----------------------------- */
  window.addEventListener('load', function () {
    var loader = document.getElementById('loader');
    setTimeout(function () {
      loader.classList.add('done');
      document.body.style.overflow = '';
    }, reduce ? 0 : 900);
  });
  document.body.style.overflow = 'hidden';
  setTimeout(function () { document.body.style.overflow = ''; }, 1800);

  /* ----------------------------- TYPING ----------------------------- */
  var ROLES = [
    'Civil Engineer',
    'BIM & CAD Modeler',
    '3D Visualization Specialist',
    'Revit Technician'
  ];
  (function type() {
    var el = document.getElementById('typed');
    if (!el) return;
    if (reduce) { el.textContent = ROLES[0]; return; }
    var ri = 0, ci = 0, del = false;
    function tick() {
      var word = ROLES[ri];
      el.textContent = word.slice(0, ci);
      if (!del && ci < word.length) { ci++; setTimeout(tick, 62); }
      else if (!del && ci === word.length) { del = true; setTimeout(tick, 1900); }
      else if (del && ci > 0) { ci--; setTimeout(tick, 32); }
      else { del = false; ri = (ri + 1) % ROLES.length; setTimeout(tick, 260); }
    }
    setTimeout(tick, 1100);
  })();

  /* ----------------------------- PROJECTS ----------------------------- */
  var grid = document.getElementById('project-grid');
  if (!grid) return;
  var arrows = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';

  PROJECTS.forEach(function (p, i) {
    var el = document.createElement('article');
    el.className = 'project reveal';
    el.dataset.cat = p.cat;
    el.dataset.index = i;
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', 'Open ' + p.title);
    el.innerHTML =
      '<div class="thumb">' +
        '<span class="cat">' + p.catLabel + '</span>' +
        '<img src="' + p.img + '" alt="' + p.title + '" loading="lazy">' +
        '<span class="zoom">' + arrows + '</span>' +
      '</div>' +
      '<div class="info">' +
        '<h3>' + p.title + '</h3>' +
        '<div class="meta">' + p.type + '</div>' +
        '<div class="tools">' + p.tools.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
      '</div>';
    grid.appendChild(el);
  });

  /* ----------------------------- TIMELINE ----------------------------- */
  var tl = document.getElementById('timeline');
  TIMELINE.forEach(function (t) {
    var el = document.createElement('div');
    el.className = 'tl-item reveal';
    el.innerHTML =
      '<div class="tl-when">' + t.when + '</div>' +
      '<h3>' + t.role + '</h3>' +
      '<div class="org">' + t.org + '</div>' +
      '<ul>' + t.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>';
    tl.appendChild(el);
  });

  /* ----------------------------- REVEAL ON SCROLL ----------------------------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      if (el.classList.contains('stagger')) {
        Array.prototype.forEach.call(el.children, function (c, i) {
          c.style.transitionDelay = (i * 90) + 'ms';
        });
        el.classList.add('in');
      } else {
        el.classList.add('in');
      }
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .stagger').forEach(function (el) { io.observe(el); });

  /* ----------------------------- HEADER + ACTIVE NAV ----------------------------- */
  var header = document.getElementById('site-header');
  var topBtn = document.getElementById('top');
  var links = Array.prototype.slice.call(document.querySelectorAll('nav a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });

  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);
    topBtn.classList.toggle('show', y > 600);

    var idx = -1;
    sections.forEach(function (s, i) {
      if (s && s.offsetTop - 140 <= y) idx = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('active', i === idx); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ----------------------------- MOBILE NAV ----------------------------- */
  var burger = document.getElementById('burger');
  var mainnav = document.getElementById('mainnav');
  function closeNav() {
    burger.classList.remove('open');
    mainnav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = mainnav.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  mainnav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') closeNav();
  });

  /* ----------------------------- FILTERS ----------------------------- */
  var filters = document.querySelectorAll('.filter');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.dataset.filter;
      document.querySelectorAll('.project').forEach(function (card) {
        var show = f === 'all' || card.dataset.cat === f;
        card.classList.toggle('hidden', !show);
        if (show) {
          card.style.animation = 'none';
          void card.offsetWidth;
          card.style.animation = reduce ? '' : 'fadeUp .5s var(--ease-out) both';
        }
      });
    });
  });

  /* ----------------------------- LIGHTBOX ----------------------------- */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCat = document.getElementById('lb-cat');
  var lbTitle = document.getElementById('lb-title');
  var lbRows = document.getElementById('lb-rows');
  var lbDesc = document.getElementById('lb-desc');
  var current = 0;
  var visible = PROJECTS.map(function (_, i) { return i; });

  function openLB(i) {
    var p = PROJECTS[i];
    current = i;
    lbImg.src = p.img;
    lbImg.alt = p.title;
    lbCat.textContent = p.catLabel;
    lbTitle.textContent = p.title;
    var rows = [
      ['Type', p.type],
      ['Location', p.location],
      ['Software', p.tools.join(' · ')]
    ];
    lbRows.innerHTML = rows.map(function (r) {
      return '<div class="lb-row"><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>';
    }).join('');
    lbDesc.textContent = p.desc;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLB() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  function step(dir) {
    var vis = Array.prototype.slice.call(document.querySelectorAll('.project:not(.hidden)')).map(function (c) {
      return parseInt(c.dataset.index, 10);
    });
    var pos = vis.indexOf(current);
    var next = vis[(pos + dir + vis.length) % vis.length];
    openLB(next);
  }

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.project');
    if (card) openLB(parseInt(card.dataset.index, 10));
  });
  grid.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var card = e.target.closest('.project');
    if (card) { e.preventDefault(); openLB(parseInt(card.dataset.index, 10)); }
  });
  document.getElementById('lb-close').addEventListener('click', closeLB);
  document.getElementById('lb-prev').addEventListener('click', function () { step(-1); });
  document.getElementById('lb-next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  /* ----------------------------- MISC ----------------------------- */
  document.getElementById('yr').textContent = new Date().getFullYear();
})();
