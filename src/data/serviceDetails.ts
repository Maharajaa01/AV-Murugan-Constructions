/**
 * Long-form content for each service page (/services/:slug).
 * Keyed by SERVICES[].id. Title, image and short description come from siteData.ts.
 * Content is drawn from what the site already states about each trade.
 */
export interface ServiceDetail {
  /** One-line promise shown under the page title. */
  tagline: string;
  overview: string[];
  included: string[];
  approach: { title: string; text: string }[];
  specs: { label: string; value: string }[];
}

export const serviceSlug = (id: string) => id.replace(/_/g, '-');

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  building_construction: {
    tagline: 'Turnkey civil construction, from soil test to key handover.',
    overview: [
      'We build independent villas, multi-family residences and commercial buildings as a single accountable team: soil testing, structural design coordination, RCC framing and masonry, all executed under one roof.',
      'Every project starts with a site assessment and an itemised Bill of Quantities, so scope, material grades and costs are agreed before the first excavation, with no hidden escalations at handover.',
    ],
    included: [
      'Soil testing and site assessment',
      'Structural design and approvals coordination',
      'Excavation, footings and foundation work',
      'RCC columns, beams and roof-slab casting',
      'Brickwork, plastering and external finishing',
      'Weekly photo updates and as-built handover documents',
    ],
    approach: [
      { title: 'Assess & plan', text: 'Site study, drawings, structural calculations and an itemised BOQ agreed upfront.' },
      { title: 'Foundation & frame', text: 'Excavation, footing and RCC framing with verified-grade steel and cement.' },
      { title: 'Envelope & services', text: 'Masonry, slab casting and concealed electrical and plumbing lines.' },
      { title: 'Inspect & hand over', text: 'A detailed inspection checklist, snag closure and formal key handover.' },
    ],
    specs: [
      { label: 'Reinforcement', value: 'Fe550D ISI steel' },
      { label: 'Cement', value: '53-grade branded cement' },
      { label: 'Quality control', value: 'Concrete cube testing and calibrated curing' },
      { label: 'Structure', value: 'Earthquake-resistant RCC framing' },
      { label: 'Pricing', value: 'Transparent rates starting at ₹2,599 / sq.ft' },
    ],
  },
  interior_decoration: {
    tagline: 'Three decades of woodcraft, shaped into the way you live.',
    overview: [
      'Our interior work grows out of more than thirty years of carpentry and finishing heritage. We design and build custom furniture, cladding, lighting and layouts as one coordinated scheme rather than a patchwork of subcontractors.',
      'Drawings are shaped around your family’s routine and your plot’s orientation, with Vastu-compliant layouts available wherever you want them.',
    ],
    included: [
      'Space planning and Vastu-compliant layouts',
      'Teakwood and veneer joinery',
      'Modular kitchen ensembles',
      'Imported stone inlays and cladding',
      'Mood and cove lighting design',
      'Custom furniture and architectural textures',
    ],
    approach: [
      { title: 'Brief & layout', text: 'We learn how you live and develop furniture and space plans around it.' },
      { title: 'Design & material', text: 'Finishes, stone, timber and lighting selected and approved together.' },
      { title: 'Craft & fit-out', text: 'Joinery built to measure and installed with straight lines and clean junctions.' },
      { title: 'Style & handover', text: 'Final detailing, touch-ups and a walkthrough before you move in.' },
    ],
    specs: [
      { label: 'Timber', value: 'Teakwood and veneer craft' },
      { label: 'Kitchens', value: 'Modular kitchen ensembles' },
      { label: 'Stone', value: 'Imported stone inlays and cladding' },
      { label: 'Lighting', value: 'Concealed cove and mood lighting' },
      { label: 'Layout', value: 'Vastu-compliant planning' },
    ],
  },
  security_services: {
    tagline: 'Protection built into the property, not bolted on afterwards.',
    overview: [
      'We plan security alongside the building shell, so cabling, conduits and mounting points are concealed from day one instead of being retrofitted through finished walls.',
      'From perimeter protection to the front door, the systems are designed to work together and be simple for the family to use.',
    ],
    included: [
      'Perimeter and compound-wall protection',
      'Integrated CCTV camera networks',
      'Smart video door phones',
      'Biometric access control',
      'Concealed cabling planned with the civil work',
      'Handover training for the household',
    ],
    approach: [
      { title: 'Risk walk-through', text: 'We review entry points, blind spots and how the property is used.' },
      { title: 'System design', text: 'Camera, access and door-phone layout planned with the building drawings.' },
      { title: 'Concealed install', text: 'Cabling and equipment installed cleanly into the property shell.' },
      { title: 'Test & train', text: 'Every device tested, then the household is shown how to use the system.' },
    ],
    specs: [
      { label: 'Surveillance', value: 'Integrated CCTV networks' },
      { label: 'Entry', value: 'Smart video door phones' },
      { label: 'Access', value: 'Biometric site access control' },
      { label: 'Wiring', value: 'Concealed within the building shell' },
    ],
  },
  property_maintenance: {
    tagline: 'Preventative care that protects your asset’s value.',
    overview: [
      'Buildings last longest when problems are found early. Our maintenance work covers structural audits, waterproofing and civil restoration, carried out by the same crews who understand how the structure was built.',
      'We stay available long after handover for periodic audits, repairs and expansions.',
    ],
    included: [
      'Preventative structural audits',
      'Roof elastomeric waterproofing',
      'Sump and tank care',
      'Crack repair and civil restoration',
      'Joint and terrace seal inspection',
      'Periodic maintenance plans',
    ],
    approach: [
      { title: 'Inspect', text: 'A structured audit of the roof, joints, walls and water systems.' },
      { title: 'Report', text: 'Clear findings with photographs and a prioritised repair list.' },
      { title: 'Restore', text: 'Waterproofing, repair and restoration carried out to specification.' },
      { title: 'Plan ahead', text: 'A maintenance schedule so small issues never become large ones.' },
    ],
    specs: [
      { label: 'Roofs', value: 'Elastomeric waterproofing' },
      { label: 'Structure', value: 'Preventative structural audits' },
      { label: 'Water systems', value: 'Sump care and cleaning' },
      { label: 'Repair', value: 'Comprehensive civil restoration' },
    ],
  },
  painting_works: {
    tagline: 'Durable coats and artisan textures, finished by hand.',
    overview: [
      'From weather-proof exterior systems to ultra-smooth interior emulsions, painting is where a building finally looks finished, and where preparation matters most.',
      'We also offer decorative finishes such as Venetian plaster and metallic accents for feature walls.',
    ],
    included: [
      'Weather-proof exterior coats',
      'Ultra-smooth interior emulsions',
      'Venetian plaster feature walls',
      'PU wood coatings',
      'Metallic accent finishes',
      'Surface preparation and putty work',
    ],
    approach: [
      { title: 'Prepare', text: 'Surfaces are cleaned, repaired and primed before any colour goes on.' },
      { title: 'Select', text: 'Shades and textures sampled on site, in your own light.' },
      { title: 'Apply', text: 'Coats built up in controlled stages by skilled finishers.' },
      { title: 'Finish', text: 'Edges, junctions and touch-ups checked before handover.' },
    ],
    specs: [
      { label: 'Exterior', value: 'High-durability weather-proof coats' },
      { label: 'Interior', value: 'Ultra-smooth emulsions' },
      { label: 'Decorative', value: 'Venetian plaster and metallic accents' },
      { label: 'Timber', value: 'PU wood coatings' },
    ],
  },
  false_ceiling: {
    tagline: 'Clean lines, concealed light and quieter rooms.',
    overview: [
      'A well-designed ceiling shapes how a room feels. We build gypsum false ceiling systems with seamless cove-lighting channels and timber details, and acoustic treatments where sound matters.',
      'Ceiling layouts are coordinated with electrical and air-conditioning plans so nothing is cut or patched later.',
    ],
    included: [
      'Saint-Gobain gypsum ceiling systems',
      'Seamless cove lighting channels',
      'Wooden rafters and baffles',
      'Acoustic dampening for theatres and master suites',
      'Coordination with electrical and A/C layouts',
      'Paint-ready finishing',
    ],
    approach: [
      { title: 'Coordinate', text: 'Ceiling levels matched to lighting, A/C and structural beams.' },
      { title: 'Frame', text: 'Metal framing set out and levelled with precision.' },
      { title: 'Board & detail', text: 'Gypsum boards, cove channels and timber details installed.' },
      { title: 'Finish', text: 'Joints taped, filled and made ready for paint.' },
    ],
    specs: [
      { label: 'System', value: 'Saint-Gobain gypsum false ceilings' },
      { label: 'Lighting', value: 'Seamless cove channels' },
      { label: 'Detail', value: 'Wooden rafters and baffles' },
      { label: 'Acoustics', value: 'Dampening for home theatres' },
    ],
  },
  wood_works: {
    tagline: 'Solid timber and precision joinery, built to be lived with.',
    overview: [
      'Woodwork is our oldest craft. We build teakwood door frames, modular wardrobes, panelling, vanities and bespoke furniture in controlled workshop conditions, then fit them on site.',
      'Materials are chosen for longevity: termite-treated BWR plywood, seasoned timber and quality hardware.',
    ],
    included: [
      'Teakwood main door frames',
      'Termite-treated BWR ply modular wardrobes',
      'Fluted timber panelling',
      'Vanity units',
      'Custom furniture',
      'Brass and soft-close hardware',
    ],
    approach: [
      { title: 'Measure', text: 'Exact site measurements and joinery drawings approved by you.' },
      { title: 'Build', text: 'Components crafted and pre-finished in the workshop.' },
      { title: 'Fit', text: 'Installed on site with careful alignment and clean junctions.' },
      { title: 'Finish', text: 'Final polish, hardware adjustment and handover.' },
    ],
    specs: [
      { label: 'Doors', value: 'Teakwood main door frames' },
      { label: 'Carcass', value: 'Termite-treated BWR ply' },
      { label: 'Panelling', value: 'Fluted timber' },
      { label: 'Furniture', value: 'Custom-built to your plan' },
    ],
  },
  electrical_works: {
    tagline: 'Safe, concealed power with room to grow.',
    overview: [
      'Electrical work is planned with the building so that wiring is concealed, loads are balanced and the system can take on automation later without opening walls.',
      'We specify fire-retardant wiring and protective gear throughout, and test every circuit before handover.',
    ],
    included: [
      'Concealed fire-retardant wiring',
      'Surge protection',
      'Dual-phase load distribution',
      'Smart home automation modules',
      'Inverter backup setups',
      'Circuit testing and labelled distribution boards',
    ],
    approach: [
      { title: 'Load plan', text: 'Power requirements and circuits planned with the drawings.' },
      { title: 'Conduit & wiring', text: 'Concealed conduits and fire-retardant wiring installed to plan.' },
      { title: 'Panels & protection', text: 'Distribution boards, breakers and surge protection fitted.' },
      { title: 'Test & label', text: 'Every circuit tested and clearly labelled at handover.' },
    ],
    specs: [
      { label: 'Wiring', value: 'Concealed fire-retardant' },
      { label: 'Protection', value: 'Surge protection' },
      { label: 'Distribution', value: 'Dual-phase load distribution' },
      { label: 'Backup', value: 'Inverter setups' },
      { label: 'Smart', value: 'Home automation modules' },
    ],
  },
  plumbing_works: {
    tagline: 'Concealed, pressure-tested water systems that stay leak-free.',
    overview: [
      'We lay heavy-grade CPVC and UPVC pipework behind finished surfaces, then pressure-test every line before it is covered, so leaks are found when they are cheap to fix.',
      'Water engineering goes beyond pipes: rainwater harvesting and solar water-heating loops are planned in from the start.',
    ],
    included: [
      'Concealed CPVC / UPVC pipe layouts',
      'Rainwater harvesting chambers',
      'Solar water heater loops',
      'Leak-tested sanitary ware installation',
      'Overhead tank and sump connections',
      'Drainage and waste lines',
    ],
    approach: [
      { title: 'Layout', text: 'Pipe routes and fixtures planned to avoid clashes with structure.' },
      { title: 'Install', text: 'Concealed lines laid with heavy-grade fittings.' },
      { title: 'Pressure test', text: 'Every line tested before walls and floors are closed.' },
      { title: 'Fit & flush', text: 'Sanitary ware installed and the full system checked.' },
    ],
    specs: [
      { label: 'Pipework', value: 'Heavy-grade CPVC / UPVC, concealed' },
      { label: 'Water saving', value: 'Rainwater harvesting chambers' },
      { label: 'Heating', value: 'Solar water heater loops' },
      { label: 'Testing', value: 'Pressure-tested before closure' },
    ],
  },
};
