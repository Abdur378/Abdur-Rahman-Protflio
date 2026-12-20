/* ==========================================================================
   Abdur Rahman — Architectural Monograph Portfolio
   ========================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  /* ----------------------------- DATA (16 CASE STUDIES) ----------------------------- */
  var PROJECTS = [
    {
      id: 'sage-house-interior',
      img: 'img/sage-house-interior/drawing.svg',
      title: 'SAGE HOUSE INTERIOR',
      cat: 'interior',
      cats: ['interior', 'viz'],
      catLabel: 'Interior Design',
      type: 'Single-storey residence — full interior',
      location: 'Bangladesh',
      tools: ['SketchUp', 'V-Ray'],
      desc: 'A complete single-storey home interior modelled in SketchUp: veranda, drawing, dining, corridor, three bedrooms, kitchen, bath and store. The palette pairs warm white walls with sage green, natural wood and brass accents, presented with the raw SketchUp model views beside the final rendered visuals.',
      study: {
        hero: 'img/sage-house-interior/drawing.svg',
        compare: {
          before: 'img/sage-house-interior/drawing-sketchup-v2.svg',
          after: 'img/sage-house-interior/drawing.svg',
          beforeLabel: 'SketchUp Model',
          afterLabel: 'Rendered Visual'
        },
        model: {
          img: 'img/sage-house-interior/veranda-sketchup.svg',
          caption: 'Raw SketchUp model view — veranda and entrance before rendering'
        },
        gallery: [
          { img: 'img/sage-house-interior/veranda.svg', label: 'Veranda — rendered visual' },
          { img: 'img/sage-house-interior/veranda-sketchup.svg', label: 'Veranda — raw SketchUp model' },
          { img: 'img/sage-house-interior/drawing.svg', label: 'Drawing room — rendered visual' },
          { img: 'img/sage-house-interior/drawing-sketchup-v2.svg', label: 'Drawing room — raw SketchUp model' },
          { img: 'img/sage-house-interior/dining.svg', label: 'Dining — rendered visual' },
          { img: 'img/sage-house-interior/dining-sketchup.svg', label: 'Dining — raw SketchUp model' },
          { img: 'img/sage-house-interior/corridor.svg', label: 'Corridor — rendered visual' },
          { img: 'img/sage-house-interior/corridor-sketchup.svg', label: 'Corridor — raw SketchUp model' },
          { img: 'img/sage-house-interior/master-bedroom.svg', label: 'Master bedroom — rendered visual' },
          { img: 'img/sage-house-interior/master-bedroom-sketchup.svg', label: 'Master bedroom — raw SketchUp model' },
          { img: 'img/sage-house-interior/kitchen.svg', label: 'Kitchen — rendered visual' },
          { img: 'img/sage-house-interior/kitchen-sketchup.svg', label: 'Kitchen — raw SketchUp model' },
          { img: 'img/sage-house-interior/bedroom.svg', label: 'Bedroom — rendered visual' },
          { img: 'img/sage-house-interior/bedroom-sketchup-v2.svg', label: 'Bedroom — raw SketchUp model' },
          { img: 'img/sage-house-interior/corridor-exit.svg', label: 'Corridor to veranda — rendered visual' },
          { img: 'img/sage-house-interior/corridor-exit-sketchup.svg', label: 'Corridor to veranda — raw SketchUp model' }
        ],
        facts: [
          ['Project Name', 'SAGE HOUSE INTERIOR'],
          ['Building Type', 'Single-storey residence'],
          ['Scope', 'Full interior — 10 rooms'],
          ['Footprint', '10.5 m × 15 m'],
          ['Category', 'Interior Design']
        ]
      }
    },
    {
      id: 'modern-royal-duplex',
      img: 'img/modern-royal-duplex/cover.webp',
      title: 'MODERN ROYAL DUPLEX',
      cat: 'arch',
      cats: ['arch', 'cad', 'viz'],
      catLabel: 'Architectural Design',
      type: 'Duplex — two-storey residence',
      location: 'Gazipur, Dhaka, Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray', 'Photoshop'],
      desc: 'A two-storey duplex residence in Gazipur, Dhaka, drawn as a mirrored pair of living units either side of a central entrance. The facade keeps a formal, symmetrical composition — a pedimented porch carried on fluted columns, deep verandah eaves, turned-baluster railings and a restrained white-and-violet palette with terracotta hoods over the openings.',
      study: {
        hero: 'img/modern-royal-duplex/render-front-day.webp',
        compare: {
          before: 'img/modern-royal-duplex/render-front-day.webp',
          after: 'img/modern-royal-duplex/render-front-night.webp',
          beforeLabel: 'Daylight',
          afterLabel: 'Night Lighting'
        },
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
      cats: ['arch', 'cad', 'viz'],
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
      img: 'img/modern-duplex/cover.jpg',
      title: 'MODERN DUPLEX',
      cat: 'arch',
      cats: ['arch', 'cad', 'viz'],
      catLabel: 'Architectural Design',
      type: 'Residential duplex',
      location: 'Bangla Bazar, Sylhet, Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray'],
      desc: 'A contemporary duplex residence in Bangla Bazar, Sylhet, featuring a slate-blue and crisp white facade, cantilevered glass balconies, timber louver screens, warm wood entrance cladding and a textured stone feature wall. The presentation brings together the dimensioned CAD floor plan, SketchUp 3D model and final exterior render.',
      study: {
        hero: 'img/modern-duplex/cover.jpg',
        plan: {
          img: 'img/modern-duplex/floor-plan.jpg',
          caption: 'Architectural floor plan — 40\'-2" × 57\'-7" layout with porch, drawing, dining, spiral stair and bedrooms'
        },
        model: {
          img: 'img/modern-duplex/model-3d.jpg',
          caption: 'SketchUp 3D model screenshot — massing, timber louvers and material study before final rendering'
        },
        gallery: [
          { img: 'img/modern-duplex/cover.jpg', label: 'Front exterior — final render' }
        ],
        facts: [
          ['Project Name', 'MODERN DUPLEX'],
          ['Location', 'Bangla Bazar, Sylhet, Bangladesh'],
          ['Building Type', 'Residential duplex'],
          ['Footprint', '40\'-2" × 57\'-7"'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'project-01',
      img: 'img/project-01/render-front.jpg',
      title: 'TERRACOTTA & SLATE DUPLEX',
      cat: 'arch',
      cats: ['arch', 'cad', 'viz'],
      catLabel: 'Architectural Design',
      type: 'Duplex — contemporary two-storey residence',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray', 'Photoshop'],
      desc: 'A contemporary two-storey duplex combining exposed brick volumes, grey stone wall cladding, cantilevered glass balconies and a slatted roof pergola. Developed from a gridded ground floor layout with curved feature staircase through 3D massing to final daylight rendering.',
      study: {
        hero: 'img/project-01/render-front.jpg',
        plan: {
          img: 'img/project-01/plan-ground.png',
          caption: 'Ground floor plan — structural grid (A–D / 1–5) with drawing, dining, living room, curved stair and bedroom'
        },
        model: {
          img: 'img/project-01/model-3d.png',
          caption: 'SketchUp 3D model — brick, slate stone cladding, pergola fins and boundary massing'
        },
        gallery: [
          { img: 'img/project-01/render-front.jpg', label: 'Front exterior — final render' }
        ],
        facts: [
          ['Project Name', 'TERRACOTTA & SLATE DUPLEX'],
          ['Building Type', 'Residential Duplex'],
          ['Storeys', '2 Storeys + Roof Pergola'],
          ['Workflow', 'AutoCAD · SketchUp · V-Ray'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'project-02',
      img: 'img/project-02/render-front.png',
      title: 'CLASSICAL PORTICO DUPLEX',
      cat: 'arch',
      cats: ['arch', 'cad', 'viz'],
      catLabel: 'Architectural Design',
      type: 'Duplex — neoclassical two-storey house',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray'],
      desc: 'A 28\'-2" × 49\'-3" two-storey residence anchored by a double-height classical portico with fluted Corinthian columns, sculpted pediment, ornate gold-and-black filigree railings, timber louver recesses and stone accent bays.',
      study: {
        hero: 'img/project-02/render-front.png',
        plan: {
          img: 'img/project-02/plan-first.png',
          caption: '1st floor presentation plan — 28\'-2" × 49\'-3" layout with spiral stair, drawing, dining and three bedrooms'
        },
        models: [
          { img: 'img/project-02/model-3d-front.png', caption: 'SketchUp 3D model — front elevation study' },
          { img: 'img/project-02/model-3d-perspective.png', caption: 'SketchUp 3D model — perspective & side arched windows' }
        ],
        gallery: [
          { img: 'img/project-02/render-front.png', label: 'Front elevation — final render' },
          { img: 'img/project-02/render-side.png', label: 'Perspective view — final render' }
        ],
        facts: [
          ['Project Name', 'CLASSICAL PORTICO DUPLEX'],
          ['Footprint', '28\'-2" × 49\'-3"'],
          ['Building Type', 'Residential Duplex'],
          ['Storeys', '2 Storeys + Rooftop Terrace'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'project-03',
      img: 'img/project-03/render-front.png',
      title: 'NEOCLASSICAL ROYAL VILLA',
      cat: 'viz',
      cats: ['viz', 'arch', 'cad'],
      catLabel: '3D Visualization',
      type: 'Villa — neoclassical residence',
      location: 'Concept design',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray'],
      desc: 'A symmetrical neoclassical villa on a 30\' × 31\'-9" plan featuring full-height Corinthian columns, arched black-frame glazing, curved baluster balconies, deep blue glazed roof tiles and a landscaped rooftop lounge terrace.',
      study: {
        hero: 'img/project-03/render-front.png',
        plan: {
          img: 'img/project-03/plan-first.png',
          caption: '1st floor plan — 30\' × 31\'-9" four-bedroom layout around central drawing and dining hall'
        },
        model: {
          img: 'img/project-03/model-3d.png',
          caption: 'SketchUp 3D model — column proportions, cornice dentils and balcony geometry'
        },
        gallery: [
          { img: 'img/project-03/render-front.png', label: 'Front facade — final twilight render' },
          { img: 'img/project-03/render-terrace.png', label: 'Aerial view — rooftop lounge & garden render' }
        ],
        facts: [
          ['Project Name', 'NEOCLASSICAL ROYAL VILLA'],
          ['Footprint', '30\' × 31\'-9"'],
          ['Building Type', 'Luxury Villa'],
          ['Workflow', 'AutoCAD · SketchUp · V-Ray'],
          ['Category', '3D Visualization']
        ]
      }
    },
    {
      id: 'project-04',
      img: 'img/project-04/render-day.jpg',
      title: 'URBAN GLASS TOWER RESIDENCE',
      cat: 'arch',
      cats: ['arch', 'cad', 'viz'],
      catLabel: 'Architectural Design',
      type: 'Residential — three-storey narrow-plot building',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'V-Ray', 'Photoshop'],
      desc: 'A three-storey urban residence on a 26\'-0" × 59\'-0" plot facing a 30\' wide road. The facade combines a full-height glazed stair tower, laser-cut geometric jaali balcony screens, brick and slate bands, a sculptural entry pylon and a circular rooftop skylight pergola — presented in both daylight and twilight lighting.',
      study: {
        hero: 'img/project-04/render-twilight.jpg',
        compare: {
          before: 'img/project-04/render-day.jpg',
          after: 'img/project-04/render-twilight.jpg',
          beforeLabel: 'Daylight',
          afterLabel: 'Twilight'
        },
        plan: {
          img: 'img/project-04/plan-second.png',
          caption: '2nd floor plan — 26\'-0" × 59\'-0" three-bedroom unit with central hall and street balconies'
        },
        gallery: [
          { img: 'img/project-04/render-day.jpg', label: 'Front elevation — daylight final render' },
          { img: 'img/project-04/render-twilight.jpg', label: 'Perspective view — twilight final render' }
        ],
        facts: [
          ['Project Name', 'URBAN GLASS TOWER RESIDENCE'],
          ['Footprint', '26\'-0" × 59\'-0"'],
          ['Building Type', '3-Storey Residence'],
          ['Road Frontage', '30\'-0" Wide Road'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'project-05',
      img: 'img/project-05/render-front.jpg',
      title: 'SKY BLUE DUPLEX RESIDENCE',
      cat: 'arch',
      cats: ['arch', 'cad', 'viz'],
      catLabel: 'Architectural Design',
      type: 'Duplex — 30\' × 38\' residence',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray'],
      desc: 'A compact two-storey residence on a 30\' × 38\' footprint (1,055 + 29 sq-ft ground floor) styled with a cool sky-blue and crisp white palette, geometric metal balcony grilles, spiral staircase and shaded roof terrace.',
      study: {
        hero: 'img/project-05/render-front.jpg',
        plans: [
          {
            img: 'img/project-05/plan-ground.png',
            caption: 'Ground floor plan — 30\' × 38\' (1,055 + 29 sq-ft) with living/dining, spiral stair, kitchen and two bedrooms'
          },
          {
            img: 'img/project-05/plan-first.png',
            caption: '1st floor plan — three bedrooms, drawing hall, store, verandas and spiral stair'
          }
        ],
        model: {
          img: 'img/project-05/model-3d.png',
          caption: 'SketchUp 3D model — facade colour blocking, balcony frames and roof parapet study'
        },
        gallery: [
          { img: 'img/project-05/render-front.jpg', label: 'Front exterior — final render' }
        ],
        facts: [
          ['Project Name', 'SKY BLUE DUPLEX RESIDENCE'],
          ['Footprint', '30\' × 38\' (1,084 sq-ft)'],
          ['Storeys', '2 Storeys'],
          ['Workflow', 'AutoCAD · SketchUp · V-Ray'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'project-06',
      img: 'img/project-06/render-front.jpg',
      title: 'BRICK & PEACH APARTMENT BLOCK',
      cat: 'arch',
      cats: ['arch', 'viz'],
      catLabel: 'Architectural Design',
      type: 'Residential — three-storey building',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'SketchUp', 'V-Ray'],
      desc: 'A three-storey residential building pairing warm peach plaster panels and crisp white offsets with a vertical exposed-brick stair shaft and circular rooftop pergola opening.',
      study: {
        hero: 'img/project-06/render-front.jpg',
        model: {
          img: 'img/project-06/model-3d.png',
          caption: 'SketchUp 3D model — balcony projections, brick shaft and parapet railing'
        },
        gallery: [
          { img: 'img/project-06/render-front.jpg', label: 'Front exterior — dusk final render' }
        ],
        facts: [
          ['Project Name', 'BRICK & PEACH APARTMENT BLOCK'],
          ['Building Type', '3-Storey Residential'],
          ['Workflow', 'AutoCAD · SketchUp · V-Ray'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'project-07',
      img: 'img/project-07/render-front.jpg',
      title: 'SEVEN-STOREY TIMBER BAY APARTMENT',
      cat: 'viz',
      cats: ['viz', 'arch'],
      catLabel: '3D Visualization',
      type: 'Residential — seven-storey apartment block',
      location: 'Bangladesh',
      tools: ['SketchUp', 'V-Ray', 'Photoshop'],
      desc: 'A seven-storey residential apartment block with symmetrical recessed balconies, flanking warm timber-clad window bays, under-slab linear accent lighting and a roof terrace guardrail.',
      study: {
        hero: 'img/project-07/render-front.jpg',
        model: {
          img: 'img/project-07/model-3d.png',
          caption: 'SketchUp 3D model — repeating floor plates, window bays and compound wall'
        },
        gallery: [
          { img: 'img/project-07/render-front.jpg', label: 'Front facade — sunset final render' }
        ],
        facts: [
          ['Project Name', 'SEVEN-STOREY TIMBER BAY APARTMENT'],
          ['Storeys', '7 Storeys (G+6)'],
          ['Building Type', 'Multi-family Apartment'],
          ['Workflow', 'SketchUp · V-Ray · Photoshop'],
          ['Category', '3D Visualization']
        ]
      }
    },
    {
      id: 'project-08',
      img: 'img/project-08/render-front.jpg',
      title: 'MINIMALIST WHITE VILLA & CARPORT',
      cat: 'viz',
      cats: ['viz', 'arch'],
      catLabel: '3D Visualization',
      type: 'Residential — modern minimalist house',
      location: 'Concept design',
      tools: ['SketchUp', 'V-Ray', 'Photoshop'],
      desc: 'A minimalist two-storey modern residence defined by clean white portal frames, floor-to-ceiling black-mullion glazing, frameless glass upper terrace, warm horizontal cedar entrance door and integrated covered carport.',
      study: {
        hero: 'img/project-08/render-front.jpg',
        model: {
          img: 'img/project-08/model-3d.png',
          caption: 'SketchUp 3D massing model — cantilevered slab, carport volume and glazing alignment'
        },
        gallery: [
          { img: 'img/project-08/render-front.jpg', label: 'Front exterior — daylight final render' }
        ],
        facts: [
          ['Project Name', 'MINIMALIST WHITE VILLA & CARPORT'],
          ['Building Type', 'Modern Villa'],
          ['Storeys', '2 Storeys'],
          ['Workflow', 'SketchUp · V-Ray · Photoshop'],
          ['Category', '3D Visualization']
        ]
      }
    },
    {
      id: 'project-09',
      img: 'img/project-09/render-front.jpg',
      title: 'CORNER TIMBER-CLAD RESIDENCE',
      cat: 'arch',
      cats: ['arch', 'viz'],
      catLabel: 'Architectural Design',
      type: 'Residential — three-storey corner building',
      location: 'Bangladesh',
      tools: ['SketchUp', 'Lumion', 'Photoshop'],
      desc: 'A three-storey corner-plot residence combining horizontal warm-wood facade cladding, white corner framing, cantilevered sun-breakers, rooftop pergola lounge and a stone-and-timber boundary wall.',
      study: {
        hero: 'img/project-09/render-front.jpg',
        model: {
          img: 'img/project-09/model-3d.png',
          caption: 'SketchUp 3D model — corner street orientation, sun-breakers and site boundary'
        },
        gallery: [
          { img: 'img/project-09/render-front.jpg', label: 'Corner perspective — final render' }
        ],
        facts: [
          ['Project Name', 'CORNER TIMBER-CLAD RESIDENCE'],
          ['Storeys', '3 Storeys + Roof Lounge'],
          ['Site Type', 'Corner Plot'],
          ['Workflow', 'SketchUp · Lumion · Photoshop'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'project-10',
      img: 'img/project-10/render-front.jpg',
      title: 'N.P.I INSTITUTIONAL BUILDING',
      cat: 'arch',
      cats: ['arch', 'viz'],
      catLabel: 'Architectural Design',
      type: 'Institutional — academic & workshop block',
      location: 'Bangladesh',
      tools: ['SketchUp', 'Lumion', 'Photoshop'],
      desc: 'A multi-storey institutional building for N.P.I featuring full-height vertical sun-shading louver screens over the upper teaching floors, terracotta floor-edge bands, exposed brick side wall and ground-floor workshop/garage bays.',
      study: {
        hero: 'img/project-10/render-front.jpg',
        models: [
          { img: 'img/project-10/model-3d-front.png', caption: 'SketchUp 3D model — front louver screen & ground workshop bays' },
          { img: 'img/project-10/model-3d-perspective.png', caption: 'SketchUp 3D model — corner perspective & side brick elevation' }
        ],
        gallery: [
          { img: 'img/project-10/render-front.jpg', label: 'Front elevation — final render' },
          { img: 'img/project-10/render-perspective.jpg', label: 'Corner perspective — final render' }
        ],
        facts: [
          ['Project Name', 'N.P.I INSTITUTIONAL BUILDING'],
          ['Building Type', 'Institutional / Academic'],
          ['Storeys', '3 Storeys + Stair Headroom'],
          ['Workflow', 'SketchUp · Lumion · Photoshop'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'project-11',
      img: 'img/project-11/render-front.jpg',
      title: 'Beautiful HALF-BRICK TINSHED HOUSE',
      cat: 'arch',
      cats: ['arch', 'viz'],
      catLabel: 'Architectural Design',
      type: 'Residential — half-brick tinshed house',
      location: 'Bangladesh',
      tools: ['SketchUp', 'Lumion'],
      desc: 'A practical half-brick tinshed residence combining a raised concrete plinth and red brick dado walls with corrugated steel wall cladding and a pitched steel roof — designed for rural and suburban sites in Bangladesh.',
      study: {
        hero: 'img/project-11/render-front.jpg',
        models: [
          { img: 'img/project-11/model-3d-front.png', caption: 'SketchUp 3D model — front entry steps & gable massing' },
          { img: 'img/project-11/model-3d-wide.png', caption: 'SketchUp 3D model — site approach & tree context' }
        ],
        gallery: [
          { img: 'img/project-11/render-front.jpg', label: 'Front elevation — final render' },
          { img: 'img/project-11/render-aerial.jpg', label: 'Aerial perspective — final render' }
        ],
        facts: [
          ['Project Name', 'Beautiful HALF-BRICK TINSHED HOUSE'],
          ['Building Type', 'Half-Brick Tinshed Residence'],
          ['Materials', 'Exposed Brick · Corrugated Steel'],
          ['Workflow', 'SketchUp · Lumion'],
          ['Category', 'Architectural Design']
        ]
      }
    },
    {
      id: 'modern-house-interior',
      img: 'img/modern-house-interior/drawing-room-visualization.svg',
      title: 'MODERN HOUSE INTERIOR',
      cat: 'interior',
      cats: ['interior', 'arch', 'cad', 'viz'],
      catLabel: 'Interior Design',
      type: 'Residential interior — 25 ft x 30 ft single-storey house',
      location: 'Bangladesh',
      tools: ['AutoCAD', 'SketchUp'],
      desc: 'Interior design and visualization for a compact 25 ft x 30 ft modern single-storey house, modelled in SketchUp from my own AutoCAD floor plan. The drawing room and two bedrooms use warm beige, sage green and wood tones with fluted wall panels, cove lighting and herringbone flooring. Each room is shown before and after: the SketchUp model first, then the finished interior visualization.',
      study: {
        hero: 'img/modern-house-interior/drawing-room-visualization.svg',
        models: [
          { img: 'img/modern-house-interior/drawing-room-sketchup.svg', caption: 'Drawing room — SketchUp model, before visualization' },
          { img: 'img/modern-house-interior/bedroom-1-sketchup.svg', caption: 'Bedroom 1 — SketchUp model, before visualization' },
          { img: 'img/modern-house-interior/bedroom-2-sketchup.svg', caption: 'Bedroom 2 — SketchUp model, before visualization' }
        ],
        gallery: [
          { img: 'img/modern-house-interior/drawing-room-visualization.svg', label: 'Drawing room — interior visualization, after' },
          { img: 'img/modern-house-interior/bedroom-1-visualization.svg', label: 'Bedroom 1 — interior visualization, after' },
          { img: 'img/modern-house-interior/bedroom-2-visualization.svg', label: 'Bedroom 2 — interior visualization, after' }
        ],
        facts: [
          ['Project Name', 'MODERN HOUSE INTERIOR'],
          ['Building Type', 'Residential — single-storey house'],
          ['Footprint', '25 ft x 30 ft'],
          ['Rooms', 'Drawing room and two bedrooms'],
          ['Workflow', 'AutoCAD floor plan - SketchUp 3D modelling - interior visualization'],
          ['Category', 'Interior Design']
        ]
      }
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

  /* ----------------------------- HERO SLIDESHOW ----------------------------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  var captionEl = document.getElementById('hero-caption');
  var slideIdx = 0;
  var slideTimer = null;

  function setSlide(idx) {
    if (!slides.length) return;
    slideIdx = idx % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle('active', i === slideIdx); });
    dots.forEach(function (d, i) {
      var active = i === slideIdx;
      d.classList.toggle('active', active);
      if (active && captionEl && d.dataset.label) captionEl.textContent = d.dataset.label;
    });
  }

  dots.forEach(function (d) {
    d.addEventListener('click', function () {
      setSlide(parseInt(d.dataset.slide, 10) || 0);
      if (slideTimer) { clearInterval(slideTimer); startSlides(); }
    });
  });

  function startSlides() {
    if (reduce || slides.length < 2) return;
    slideTimer = setInterval(function () { setSlide(slideIdx + 1); }, 6500);
  }
  startSlides();

  /* ----------------------------- STATS & FILTER COUNTS ----------------------------- */
  var statProjects = document.getElementById('stat-projects');
  if (statProjects) statProjects.textContent = String(PROJECTS.length);

  document.querySelectorAll('.f-count').forEach(function (badge) {
    var f = badge.dataset.count;
    if (f === 'all') {
      badge.textContent = String(PROJECTS.length);
    } else {
      var n = PROJECTS.filter(function (p) {
        var list = p.cats || [p.cat];
        return list.indexOf(f) > -1;
      }).length;
      badge.textContent = String(n);
    }
  });

  /* ----------------------------- PROJECTS (MONOGRAPH GRID) ----------------------------- */
  var grid = document.getElementById('project-grid');
  if (!grid) return;
  var activeFilter = 'all';

  function getPlans(p) {
    if (!p.study) return [];
    return p.study.plans || (p.study.plan ? [p.study.plan] : []);
  }

  function renderThumbMedia(src, alt) {
    if (/\.webp$/i.test(src)) {
      return '<picture>' +
        '<source srcset="' + esc(src) + '" type="image/webp">' +
        '<img src="' + esc(src.replace(/\.webp$/i, '.jpg')) + '" alt="' + esc(alt) + '" loading="lazy">' +
      '</picture>';
    }
    return '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy">';
  }

  function renderProjectsGrid() {
    grid.innerHTML = '';
    var cadOnly = activeFilter === 'cad';
    var visibleList = PROJECTS.map(function (p, i) { return { p: p, i: i }; }).filter(function (item) {
      if (activeFilter === 'all') return true;
      var list = item.p.cats || [item.p.cat];
      return list.indexOf(activeFilter) > -1;
    });

    if (!visibleList.length) {
      var empty = document.createElement('div');
      empty.className = 'empty-filter';
      empty.innerHTML =
        '<p>Revit &amp; BIM Case Studies Coming Next</p>' +
        '<span>Dedicated Revit Architecture, Structure &amp; MEP files will be added here shortly.</span>';
      grid.appendChild(empty);
      return;
    }

    visibleList.forEach(function (item) {
      var p = item.p;
      var i = item.i;
      var plans = getPlans(p);
      var thumbSrc = (cadOnly && plans.length) ? plans[0].img : p.img;
      var catBadge = cadOnly ? 'CAD Floor Plan' : p.catLabel;
      var actionText = cadOnly ? 'Floor Plan →' : 'Dossier →';
      var toolsText = cadOnly ? 'AutoCAD · 2D Floor Plan' : p.tools.map(esc).join(' · ');

      var card = document.createElement('article');
      card.className = 'project reveal in';
      card.dataset.cat = p.cats ? p.cats.join(' ') : p.cat;
      card.dataset.index = i;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Open ' + (cadOnly ? 'floor plan: ' : 'case study: ') + p.title);
      card.innerHTML =
        '<div class="thumb' + (cadOnly ? ' thumb-plan' : '') + '">' +
          '<span class="proj-index">' + pad2(i + 1) + '</span>' +
          '<span class="cat">' + esc(catBadge) + '</span>' +
          renderThumbMedia(thumbSrc, p.title) +
        '</div>' +
        '<div class="info">' +
          '<div class="project-head">' +
            '<h3>' + esc(p.title) + '</h3>' +
            '<span class="project-open">' + actionText + '</span>' +
          '</div>' +
          '<div class="meta">' + esc(p.type + ' · ' + p.location) + '</div>' +
          '<div class="tools">' + toolsText + '</div>' +
        '</div>';
      grid.appendChild(card);
    });
  }

  renderProjectsGrid();

  /* ----------------------------- EXPERIENCE LEDGER ----------------------------- */
  var tl = document.getElementById('timeline');
  if (tl) {
    TIMELINE.forEach(function (t) {
      var item = document.createElement('div');
      item.className = 'tl-item reveal';
      item.innerHTML =
        '<div>' +
          '<div class="tl-when">' + esc(t.when) + '</div>' +
          '<div class="tl-org-side">' + esc(t.org) + '</div>' +
        '</div>' +
        '<div>' +
          '<h3>' + esc(t.role) + '</h3>' +
          '<ul>' + t.points.map(function (pt) { return '<li>' + esc(pt) + '</li>'; }).join('') + '</ul>' +
        '</div>';
      tl.appendChild(item);
    });
  }

  /* ----------------------------- RESTRAINED REVEAL ON SCROLL ----------------------------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal').forEach(function (node) { io.observe(node); });

  /* ----------------------------- HEADER + PROGRESS + ACTIVE NAV ----------------------------- */
  var header = document.getElementById('site-header');
  var topBtn = document.getElementById('top');
  var progressBar = document.getElementById('scroll-progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('nav a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });

  function onScroll() {
    var y = window.scrollY;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docH > 0) {
      progressBar.style.width = Math.min(100, Math.max(0, (y / docH) * 100)) + '%';
    }
    if (header) header.classList.toggle('scrolled', y > 48);
    if (topBtn) topBtn.classList.toggle('show', y > 600);

    var idx = -1;
    sections.forEach(function (s, i) {
      if (s && s.offsetTop - 160 <= y) idx = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('active', i === idx); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* ----------------------------- MOBILE NAV ----------------------------- */
  var burger = document.getElementById('burger');
  var mainnav = document.getElementById('mainnav');
  function closeNav() {
    burger.classList.remove('open');
    mainnav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
  if (burger && mainnav) {
    burger.addEventListener('click', function () {
      var open = mainnav.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    mainnav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeNav();
    });
  }

  /* ----------------------------- FILTERS ----------------------------- */
  var filters = document.querySelectorAll('.filter');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeFilter = btn.dataset.filter || 'all';
      renderProjectsGrid();
    });
  });

  /* ----------------------------- CASE STUDY DOSSIER MODAL ----------------------------- */
  var lb = document.getElementById('lightbox');
  var lbTopTitle = document.getElementById('lb-topbar-title');
  var studyEl = document.getElementById('lb-study');
  var current = 0;

  function openLB(i) {
    var p = PROJECTS[i];
    if (!p) return;
    current = i;
    openStudy(p, i, activeFilter === 'cad');
  }
  function closeLB() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  function step(dir) {
    var vis = Array.prototype.slice.call(document.querySelectorAll('.project')).map(function (c) {
      return parseInt(c.dataset.index, 10);
    });
    if (!vis.length) return;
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
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') {
      if (viewer.classList.contains('open')) closeViewer();
      else closeLB();
    }
    if (e.key === 'ArrowLeft' && !viewer.classList.contains('open')) step(-1);
    if (e.key === 'ArrowRight' && !viewer.classList.contains('open')) step(1);
  });

  function openStudy(p, idx, cadOnly) {
    var s = p.study;
    var plans = s.plans || (s.plan ? [s.plan] : []);
    var models = cadOnly ? [] : (s.models || (s.model ? [s.model] : []));
    var secNum = 0;
    function nextSec() { secNum += 1; return pad2(secNum); }

    if (lbTopTitle) {
      lbTopTitle.textContent = pad2(idx + 1) + ' / ' + pad2(PROJECTS.length) + ' — ' + p.title + (cadOnly ? ' (Floor Plan)' : '');
    }

    lb.classList.add('study');
    var rows = s.facts.map(function (r) {
      return '<div class="lb-row"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('');

    var plansHtml = '';
    if (plans.length) {
      plansHtml =
        '<section class="cs-block">' +
          '<h4><span>' + nextSec() + '</span> ' + (plans.length > 1 ? 'Floor Plans' : 'Floor Plan') + '</h4>' +
          plans.map(function (pl) {
            return '<figure class="cs-zoom" data-full="' + esc(pl.img) + '" data-label="' + esc(pl.caption) + '" tabindex="0" role="button" aria-label="Enlarge ' + esc(pl.caption) + '">' +
              '<img src="' + esc(pl.img) + '" alt="' + esc(p.title + ' — ' + pl.caption) + '" loading="lazy">' +
              '<span class="cs-zoom-hint">Enlarge Drawing ↗</span>' +
            '</figure>' +
            '<figcaption class="cs-cap">' + esc(pl.caption) + '</figcaption>';
          }).join('') +
        '</section>';
    }

    var modelsHtml = '';
    if (models.length === 1) {
      var m = models[0];
      modelsHtml =
        '<section class="cs-block">' +
          '<h4><span>' + nextSec() + '</span> 3D SketchUp Model</h4>' +
          '<figure class="cs-model" data-full="' + esc(m.img) + '" data-label="' + esc(m.caption || '3D SketchUp Model') + '" tabindex="0" role="button" aria-label="Enlarge 3D model">' +
            '<img src="' + esc(m.img) + '" alt="' + esc(p.title) + ' — 3D SketchUp model" loading="lazy">' +
            '<span class="cs-badge">3D Model</span>' +
          '</figure>' +
          '<figcaption class="cs-cap">' + esc(m.caption) + '</figcaption>' +
        '</section>';
    } else if (models.length > 1) {
      modelsHtml =
        '<section class="cs-block">' +
          '<h4><span>' + nextSec() + '</span> 3D SketchUp Models</h4>' +
          '<div class="cs-models-grid">' +
            models.map(function (m) {
              return '<figure class="rg-item" data-full="' + esc(m.img) + '" data-label="' + esc(m.caption) + '" tabindex="0" role="button" aria-label="Enlarge ' + esc(m.caption) + '">' +
                '<img src="' + esc(m.img) + '" alt="' + esc(p.title + ' — ' + m.caption) + '" loading="lazy">' +
                '<figcaption>' + esc(m.caption) + '</figcaption>' +
              '</figure>';
            }).join('') +
          '</div>' +
        '</section>';
    }

    var galleryHtml = '';
    if (!cadOnly) {
      var compareHtml = '';
      if (s.compare) {
        compareHtml =
          '<div class="cs-compare" id="cs-compare">' +
            '<img src="' + esc(s.compare.after) + '" alt="' + esc(p.title + ' — ' + s.compare.afterLabel) + '">' +
            '<div class="cs-compare-over" id="cs-compare-over">' +
              '<img src="' + esc(s.compare.before) + '" alt="' + esc(p.title + ' — ' + s.compare.beforeLabel) + '">' +
            '</div>' +
            '<div class="cs-compare-handle" id="cs-compare-handle"></div>' +
            '<span class="cs-compare-lbl l">' + esc(s.compare.beforeLabel) + '</span>' +
            '<span class="cs-compare-lbl r">' + esc(s.compare.afterLabel) + '</span>' +
            '<input class="cs-compare-range" id="cs-compare-range" type="range" min="0" max="100" value="50" aria-label="Compare renders">' +
          '</div>';
      }

      var gal = s.gallery.map(function (g) {
        return '<figure class="rg-item" data-full="' + esc(g.img) + '" data-label="' + esc(g.label) + '" tabindex="0" role="button" aria-label="Open ' + esc(g.label) + ' full size">' +
          '<img src="' + esc(g.img) + '" alt="' + esc(p.title + ' — ' + g.label) + '" loading="lazy">' +
          '<figcaption>' + esc(g.label) + '</figcaption></figure>';
      }).join('');

      galleryHtml =
        '<section class="cs-block">' +
          '<h4><span>' + nextSec() + '</span> Final Render Gallery</h4>' +
          compareHtml +
          '<div class="rg">' + gal + '</div>' +
        '</section>';
    }

    var heroImgHtml = cadOnly
      ? ''
      : '<img class="cs-hero-img" src="' + esc(s.hero) + '" alt="' + esc(p.title) + ' — front exterior final render">';
    var toolsBadges = cadOnly
      ? '<span>AutoCAD</span><span>2D Floor Plan</span>'
      : p.tools.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');

    studyEl.innerHTML =
      '<div class="cs-hero">' +
        heroImgHtml +
        '<div class="cs-hero-txt">' +
          '<span class="cs-kicker">' + esc(cadOnly ? 'CAD Drawings · Floor Plan Only' : p.catLabel + ' · Case Study') + '</span>' +
          '<h2>' + esc(p.title) + '</h2>' +
          '<p class="cs-loc">' + esc(p.location + ' · ' + p.type) + '</p>' +
          '<p class="cs-desc">' + esc(p.desc) + '</p>' +
          '<div class="cs-tags">' + toolsBadges + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="cs-grid">' +
        '<div class="cs-main">' +
          plansHtml +
          modelsHtml +
          galleryHtml +
        '</div>' +
        '<aside class="cs-side">' +
          '<h4>Project Data</h4>' +
          '<dl class="lb-rows">' + rows + '</dl>' +
          '<div class="cs-note">Click any drawing' + (cadOnly ? '' : ', 3D model or render') + ' to inspect at full resolution.</div>' +
          '<div class="cs-cta"><a href="#contact" class="cs-btn" id="cs-contact-btn">Inquire About This Project</a></div>' +
        '</aside>' +
      '</div>';

    var range = document.getElementById('cs-compare-range');
    var over = document.getElementById('cs-compare-over');
    var handle = document.getElementById('cs-compare-handle');
    if (range && over && handle) {
      range.addEventListener('input', function () {
        var v = range.value;
        over.style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)';
        handle.style.left = v + '%';
      });
    }

    var csContactBtn = document.getElementById('cs-contact-btn');
    if (csContactBtn) {
      csContactBtn.addEventListener('click', function (e) {
        e.preventDefault();
        closeLB();
        var contactSec = document.getElementById('contact');
        if (contactSec) contactSec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      });
    }

    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lb.scrollTop = 0;
  }

  /* ----------------------------- FULLSCREEN IMAGE VIEWER ----------------------------- */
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

  /* ----------------------------- CONTACT FORM + COPY EMAIL ----------------------------- */
  var copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = copyBtn.dataset.copy || 'hasanmahdi4002@gmail.com';
      function markCopied() {
        copyBtn.textContent = 'Copied!';
        copyBtn.classList.add('copied');
        setTimeout(function () {
          copyBtn.textContent = 'Copy';
          copyBtn.classList.remove('copied');
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied, markCopied);
      } else {
        markCopied();
      }
    });
  }

  var form = document.getElementById('contact-form');
  var waBtn = document.getElementById('cf-wa-btn');
  var cfStatus = document.getElementById('cf-status');

  function getFormValues() {
    return {
      name: (document.getElementById('cf-name').value || '').trim(),
      email: (document.getElementById('cf-email').value || '').trim(),
      topic: (document.getElementById('cf-topic').value || '').trim(),
      msg: (document.getElementById('cf-msg').value || '').trim()
    };
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = getFormValues();
      if (!v.name || !v.email || !v.msg) {
        cfStatus.textContent = 'Please fill in your name, email and message first.';
        return;
      }
      var subject = encodeURIComponent('[Portfolio] ' + v.topic + ' — ' + v.name);
      var body = encodeURIComponent(
        'Name: ' + v.name + '\n' +
        'Email: ' + v.email + '\n' +
        'Subject: ' + v.topic + '\n\n' +
        v.msg
      );
      cfStatus.textContent = 'Opening your email app with the message ready...';
      window.location.href = 'mailto:hasanmahdi4002@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  if (waBtn) {
    waBtn.addEventListener('click', function () {
      var v = getFormValues();
      var text = v.msg
        ? 'Hello Abdur Rahman, I am ' + (v.name || 'inquiring about your portfolio') +
          (v.email ? ' (' + v.email + ')' : '') + '.\nSubject: ' + v.topic + '\n\n' + v.msg
        : 'Hello Abdur Rahman, I reviewed your portfolio and would like to discuss a ' + v.topic + '.';
      cfStatus.textContent = 'Opening WhatsApp...';
      window.open('https://wa.me/8801986909679?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  /* ----------------------------- MISC ----------------------------- */
  document.getElementById('yr').textContent = new Date().getFullYear();
})();
