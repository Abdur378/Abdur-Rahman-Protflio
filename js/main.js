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
      id: 'modern-royal-duplex',
      img: 'img/modern-royal-duplex/cover.webp',
      title: 'MODERN ROYAL DUPLEX',
      cat: 'arch',
      cats: ['arch', 'cad'],
      catLabel: 'Architectural Design',
      type: 'Duplex — two-storey residence',
      location: 'Gazipur, Dhaka, Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray', 'Photoshop'],
      desc: 'A two-storey duplex residence in Gazipur, Dhaka, drawn as a mirrored pair of living units either side of a central entrance. The facade keeps a formal, symmetrical composition — a pedimented porch carried on fluted columns, deep verandah eaves, turned-baluster railings and a restrained white-and-violet palette with terracotta hoods over the openings.',
      study: {
        hero: 'img/modern-royal-duplex/render-front-day.webp',
        plans: [
          {
            img: 'img/modern-royal-duplex/plan-ground.webp',
            caption: 'Ground floor plan — mirrored units of four bedrooms around a central stair and porch'
          },
          {
            img: 'img/modern-royal-duplex/plan-first.webp',
            caption: 'First floor plan — two master bedrooms with balconies, living, dining, kitchen and library'
          }
        ],
        model: {
          img: 'img/modern-royal-duplex/model-3d.webp',
          caption: 'SketchUp massing model with material and colour study, before final rendering'
        },
        gallery: [
          { img: 'img/modern-royal-duplex/render-front-day.webp', label: 'Front exterior — final render (day)' },
          { img: 'img/modern-royal-duplex/render-front-night.webp', label: 'Front exterior — final render (night)' }
        ],
        facts: [
          ['Project Name', 'MODERN ROYAL DUPLEX'],
          ['Location', 'Gazipur, Dhaka, Bangladesh'],
          ['Building Type', 'Duplex'],
          ['Storeys', '2 Storeys'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'royal-residence',
      img: 'img/royal-residence/cover.webp',
      title: 'ROYAL RESIDENCE',
      cat: 'arch',
      cats: ['arch', 'cad'],
      catLabel: 'Architectural Design',
      type: 'Residential — three-storey apartment building',
      location: 'Daudkandi, Cumilla, Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray', 'Photoshop'],
      desc: 'A three-storey residential building in Daudkandi, Cumilla, developed from architectural floor plan to final exterior visualisation. The scheme pairs a vertically banded stone-and-render facade with a full-height glazed stair tower, deep balconies under terracotta hoods and a recessed top floor terrace.',
      study: {
        hero: 'img/royal-residence/render-front.webp',
        plan: {
          img: 'img/royal-residence/floor-plan.webp',
          caption: 'Typical floor plan — mirrored twin units with central staircase'
        },
        model: {
          img: 'img/royal-residence/model-3d.webp',
          caption: 'SketchUp massing model with material study, before final rendering'
        },
        gallery: [
          { img: 'img/royal-residence/render-front.webp', label: 'Front exterior — final render' },
          { img: 'img/royal-residence/render-back.webp', label: 'Back exterior — final render' }
        ],
        facts: [
          ['Project Name', 'ROYAL RESIDENCE'],
          ['Location', 'Daudkandi, Cumilla, Bangladesh'],
          ['Building Type', 'Residential'],
          ['Floors', '3 Storeys'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'modern-duplex',
      img: 'img/modern-duplex/cover.webp',
      title: 'MODERN DUPLEX',
      cat: 'arch',
      cats: ['arch', 'cad'],
      catLabel: 'Architectural Design',
      type: 'Residential duplex',
      location: 'Bangla Bazar, Sylhet, Bangladesh',
      tools: ['AutoCAD', 'SketchUp'],
      desc: 'A contemporary duplex residence with a blue-and-white facade, glazed balconies, warm timber accents and a textured stone feature wall. The presentation brings together the supplied architectural floor plan, SketchUp model and exterior render.',
      study: {
        hero: 'img/modern-duplex/cover.webp',
        plan: {
          img: 'img/modern-duplex/floor-plan.webp',
          caption: 'Architectural floor plan — room layout and dimensions as shown in the supplied drawing'
        },
        model: {
          img: 'img/modern-duplex/model-3d.webp',
          caption: 'SketchUp 3D model screenshot — design model before final rendering'
        },
        gallery: [
          { img: 'img/modern-duplex/cover.webp', label: 'Front exterior — final render' }
        ],
        facts: [
          ['Project Name', 'MODERN DUPLEX'],
          ['Location', 'Bangla Bazar, Sylhet, Bangladesh'],
          ['Building Type', 'Residential duplex'],
          ['Category', 'Architectural Design']
        ]
      }
    },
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
    el.dataset.cat = p.cats ? p.cats.join(' ') : p.cat;
    el.dataset.index = i;
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', 'Open ' + p.title);
    el.innerHTML =
      '<div class="thumb">' +
        '<span class="cat">' + p.catLabel + '</span>' +
        '<picture>' +
          '<source srcset="' + p.img.replace(/\.webp$/, '.webp') + '" type="image/webp">' +
          '<img src="' + p.img.replace(/\.webp$/, '.jpg') + '" alt="' + p.title + '" loading="lazy">' +
        '</picture>' +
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
        var show = f === 'all' || (' ' + card.dataset.cat + ' ').indexOf(' ' + f + ' ') > -1;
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
    if (p.study) { openStudy(p); return; }
    lb.classList.remove('study');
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
    if (e.key === 'Escape') { if (viewer.classList.contains('open')) closeViewer(); else closeLB(); }
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  /* ----------------------------- CASE STUDY ----------------------------- */
  var studyEl = document.getElementById('lb-study');

  function openStudy(p) {
    var s = p.study;
    var plans = s.plans || [s.plan];
    lb.classList.add('study');
    var rows = s.facts.map(function (r) {
      return '<div class="lb-row"><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>';
    }).join('');
    var gal = s.gallery.map(function (g) {
      return '<figure class="rg-item" data-full="' + g.img + '" data-label="' + g.label + '" tabindex="0" role="button" aria-label="Open ' + g.label + ' full size">' +
        '<img src="' + g.img + '" alt="' + p.title + ' — ' + g.label + '" loading="lazy">' +
        '<figcaption>' + g.label + '</figcaption></figure>';
    }).join('');
    studyEl.innerHTML =
      '<div class="cs-hero">' +
        '<img src="' + s.hero + '" alt="' + p.title + ' — front exterior final render">' +
        '<div class="cs-hero-txt">' +
          '<span class="cs-kicker">' + p.catLabel + ' · Case Study</span>' +
          '<h2>' + p.title + '</h2>' +
          '<p class="cs-loc">' + p.location + ' · ' + p.type + '</p>' +
          '<p class="cs-desc">' + p.desc + '</p>' +
          '<div class="cs-tags">' + p.tools.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="cs-grid">' +
        '<div class="cs-main">' +
          '<section class="cs-block">' +
            '<h4><span>01</span> ' + (plans.length > 1 ? 'Floor Plans' : 'Floor Plan') + '</h4>' +
            plans.map(function (pl) {
              return '<figure class="cs-zoom" data-full="' + pl.img + '" data-label="' + pl.caption + '" tabindex="0" role="button" aria-label="Enlarge ' + pl.caption + '">' +
                '<img src="' + pl.img + '" alt="' + p.title + ' — ' + pl.caption + '" loading="lazy">' +
                '<span class="cs-zoom-hint">Click to enlarge</span>' +
              '</figure>' +
              '<figcaption class="cs-cap">' + pl.caption + '</figcaption>';
            }).join('') +
          '</section>' +
          '<section class="cs-block">' +
            '<h4><span>02</span> 3D SketchUp Model</h4>' +
            '<figure class="cs-model" data-full="' + s.model.img + '" data-label="3D SketchUp Model" tabindex="0" role="button" aria-label="Enlarge 3D model">' +
              '<img src="' + s.model.img + '" alt="' + p.title + ' — 3D SketchUp model" loading="lazy">' +
              '<span class="cs-badge">3D SketchUp Model</span>' +
            '</figure>' +
            '<figcaption class="cs-cap">' + s.model.caption + '</figcaption>' +
          '</section>' +
          '<section class="cs-block">' +
            '<h4><span>03</span> Final Render Gallery</h4>' +
            '<div class="rg">' + gal + '</div>' +
          '</section>' +
        '</div>' +
        '<aside class="cs-side">' +
          '<h4>Project Information</h4>' +
          '<dl class="lb-rows">' + rows + '</dl>' +
          '<div class="cs-note">Only the details supplied with the project are listed. Areas and structural specifications are not published.</div>' +
          '<div class="cs-cta"><a href="#contact" class="cs-btn">Discuss a similar project</a></div>' +
        '</aside>' +
      '</div>';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-shell').scrollTop = 0;
    // reveal blocks on scroll inside the sheet
    var blocks = lb.querySelectorAll('.cs-block, .cs-side, .cs-hero-txt');
    blocks.forEach(function (b) { b.classList.add('cs-reveal'); });
    var csIO = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); csIO.unobserve(e.target); }
      });
    }, { root: lb.querySelector('.lb-shell'), threshold: 0.08 });
    blocks.forEach(function (b) { csIO.observe(b); });
  }

  /* ----------------------------- IMAGE VIEWER ----------------------------- */
  var viewer = document.getElementById('viewer');
  var viewerImg = document.getElementById('viewer-img');
  var viewerCap = document.getElementById('viewer-cap');
  function openViewer(src, label) {
    viewerImg.src = src;
    viewerImg.alt = label || '';
    viewerCap.textContent = label || '';
    viewer.classList.add('open');
  }
  function closeViewer() { viewer.classList.remove('open'); }
  lb.addEventListener('click', function (e) {
    var f = e.target.closest('[data-full]');
    if (f) { e.stopPropagation(); openViewer(f.dataset.full, f.dataset.label); }
  });
  lb.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.hasAttribute && e.target.hasAttribute('data-full')) {
      e.preventDefault();
      openViewer(e.target.dataset.full, e.target.dataset.label);
    }
  });
  document.getElementById('viewer-close').addEventListener('click', closeViewer);
  viewer.addEventListener('click', function (e) { if (e.target === viewer || e.target.id === 'viewer-img') closeViewer(); });

  /* ----------------------------- MISC ----------------------------- */
  document.getElementById('yr').textContent = new Date().getFullYear();
})();
