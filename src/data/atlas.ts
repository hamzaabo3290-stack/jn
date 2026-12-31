export type BranchId = 'architecture' | 'landscapes' | 'craft' | 'sound';

export type PlateVariant =
  | 'courtyard'
  | 'timber'
  | 'alpine'
  | 'desert'
  | 'woodblock'
  | 'ceramics'
  | 'joinery'
  | 'field'
  | 'projection';

export interface PageOption {
  label: string;
  to: string;
  subtitle: string;
  index: string;
  kind?: string;
}

export interface SpecEntry {
  label: string;
  value: string;
}

export interface EntryPage {
  id: string;
  path: string;
  branchId: BranchId;
  branchTitle: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  location: string;
  readTime: string;
  coordinates: string;
  updated: string;
  image?: string;
  imageAlt?: string;
  plateVariant?: PlateVariant;
  caption: string;
  leadParagraph: string;
  bodyParagraphs: string[];
  pullQuote: {
    text: string;
    attribution: string;
  };
  specs: SpecEntry[];
  fieldNotes: string[];
  relatedPaths: string[];
}

export interface BranchPage {
  id: BranchId;
  path: string;
  index: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  introParagraph: string;
  image: string;
  imageAlt: string;
  caption: string;
  childPaths: string[];
  siblingPaths: string[];
  highlights: SpecEntry[];
}

export const HERO_IMAGE = '/src/assets/images/hero_meridian_gallery_1798669068464.jpg';
export const HERO_IMAGE_ALT =
  'Serene sunlit museum atrium with travertine limestone floors, pale plaster walls, and a broad skylight grid casting geometric shadows.';

export const BRANCHES: BranchPage[] = [
  {
    id: 'architecture',
    path: '/architecture',
    index: '01',
    title: 'Architecture',
    shortTitle: 'Architecture',
    eyebrow: 'Spatial Studies',
    description:
      'Enclosed gardens, structural timber frames, and daylighted civic rooms designed around quiet proportion.',
    introParagraph:
      'Built environments reveal their values in how they filter daylight, guide movement, and frame silence. Select one of the three studies below to examine a distinct spatial typology—or cross directly into Landscapes, Craft, or Sound.',
    image: '/src/assets/images/branch_architecture_1798669069017.jpg',
    imageAlt:
      'Minimalist courtyard pavilion with pale cedar timber slats, cast concrete colonnade, and a shallow reflecting pool mirroring an overcast sky.',
    caption: 'Fig. 1 — Timber and cast-concrete courtyard study in diffused morning light.',
    childPaths: [
      '/architecture/courtyard-houses',
      '/architecture/timber-pavilions',
      '/architecture/civic-libraries',
    ],
    siblingPaths: ['/landscapes', '/craft', '/sound'],
    highlights: [
      { label: 'Focus', value: 'Light, section, and enclosure' },
      { label: 'Pages in chapter', value: '3 full studies' },
      { label: 'Primary materials', value: 'Timber, travertine, lime plaster' },
    ],
  },
  {
    id: 'landscapes',
    path: '/landscapes',
    index: '02',
    title: 'Landscapes',
    shortTitle: 'Landscapes',
    eyebrow: 'Field Geography',
    description:
      'High-altitude corridors, North Atlantic basalt walls, and high-desert basins shaped by wind and slow geology.',
    introParagraph:
      'Terrain dictates pace before any trail or shelter is drawn. Each chapter in this branch follows a different horizon—moving from glaciated passes down to sea-carved headlands and clear arid plateaus built for night observation.',
    image: '/src/assets/images/branch_landscapes_1798669069391.jpg',
    imageAlt:
      'Dramatic dark coastal basalt cliffs descending into a calm slate-blue sea at dawn with low mist hovering along the headland.',
    caption: 'Fig. 2 — Basalt headland and tidal shelf along the northern maritime rim.',
    childPaths: [
      '/landscapes/alpine-passes',
      '/landscapes/coastal-cliffs',
      '/landscapes/desert-observatories',
    ],
    siblingPaths: ['/architecture', '/craft', '/sound'],
    highlights: [
      { label: 'Focus', value: 'Topography, weather, and horizon' },
      { label: 'Pages in chapter', value: '3 full studies' },
      { label: 'Elevation span', value: '0 m to 2,640 m above sea level' },
    ],
  },
  {
    id: 'craft',
    path: '/craft',
    index: '03',
    title: 'Craft & Design',
    shortTitle: 'Craft',
    eyebrow: 'Material Practice',
    description:
      'Layered woodblock impressions, reduction-fired stoneware, and interlocking timber joints made without fasteners.',
    introParagraph:
      'Material knowledge accumulates slowly through repeated hand movements and careful tool maintenance. Explore three studio disciplines below to inspect their sequences, tolerances, and enduring visual signatures.',
    image: '/src/assets/images/branch_craft_1798669068751.jpg',
    imageAlt:
      'Overhead view of handmade matte stoneware bowls, raw clay test tiles, brushed linen cloth, and finely carved woodblock chisels on an ash workbench.',
    caption: 'Fig. 3 — Clay glaze trials and hand-sharpened chisels laid out under north window light.',
    childPaths: [
      '/craft/woodblock-printing',
      '/craft/stoneware-ceramics',
      '/craft/architectural-joinery',
    ],
    siblingPaths: ['/architecture', '/landscapes', '/sound'],
    highlights: [
      { label: 'Focus', value: 'Toolwork, grain, and surface finish' },
      { label: 'Pages in chapter', value: '3 full studies' },
      { label: 'Working pace', value: 'Small-batch, workshop-led' },
    ],
  },
  {
    id: 'sound',
    path: '/sound',
    index: '04',
    title: 'Sound & Cinema',
    shortTitle: 'Sound',
    eyebrow: 'Listening & Projection',
    description:
      'Uncompressed environmental recordings, resonant timber recital halls, and celluloid screening rooms.',
    introParagraph:
      'Rooms and reels shape perception just as strongly as walls and stone. Choose one of the three pages below to move from open-air microphone placement into tuned oak halls and darkroom projection booths.',
    image: '/src/assets/images/branch_sound_1798669069751.jpg',
    imageAlt:
      'Symmetrical interior of a modern chamber concert hall lined with curved white oak acoustic baffles beneath a diffused skylight.',
    caption: 'Fig. 4 — Curved white oak diffusion ribs tuned for unamplified chamber music.',
    childPaths: [
      '/sound/field-recording',
      '/sound/chamber-acoustics',
      '/sound/analog-projection',
    ],
    siblingPaths: ['/architecture', '/landscapes', '/craft'],
    highlights: [
      { label: 'Focus', value: 'Decay, clarity, and temporal pacing' },
      { label: 'Pages in chapter', value: '3 full studies' },
      { label: 'Mediums', value: 'Acoustic space, tape, 35mm film' },
    ],
  },
];

export const ENTRIES: EntryPage[] = [
  // Architecture
  {
    id: 'courtyard-houses',
    path: '/architecture/courtyard-houses',
    branchId: 'architecture',
    branchTitle: 'Architecture',
    index: '01.1',
    title: 'Courtyard Houses',
    subtitle: 'Private dwellings organized inward around sky, water, and cross-breeze',
    summary:
      'How low-slung perimeter walls create a temperate microclimate and frame shifting seasonal light inside dense cities.',
    location: 'Kyoto & Andalusia',
    readTime: '5 min read',
    coordinates: '35.0116° N, 135.7681° E',
    updated: 'March 2026',
    plateVariant: 'courtyard',
    caption: 'Plate 01.1 — Orthographic plan diagram illustrating axial garden opening and eaves shadow.',
    leadParagraph:
      'Instead of presenting an ornamental facade to the street, the courtyard house withdraws behind an understated wall and reserves its generosity for the interior horizon. Every room measures the day through the movement of a single square of open sky.',
    bodyParagraphs: [
      'Thermally, the arrangement behaves like a passive breathing lung. During warm afternoons, shaded arcades around the perimeter cool rapidly while heat rises out of the central void, drawing steady air across shallow basins and damp stone pavers.',
      'Architecturally, depth of threshold matters as much as total floor area. Deep timber eaves temper midday glare so interiors read in soft gradations rather than harsh contrast, allowing pale plaster walls to register subtle shifts from dawn silver to late-afternoon ochre.',
    ],
    pullQuote: {
      text: 'When a house turns inward, a modest patch of gravel and sky can hold the calm of an entire valley.',
      attribution: 'Field monograph on domestic enclosure, 2024',
    },
    specs: [
      { label: 'Spatial ratio', value: '1 : 1.4 court-to-wing depth' },
      { label: 'Roof overhang', value: '1.2 m deep shaded gallery' },
      { label: 'Primary climate strategy', value: 'Stack ventilation & thermal mass' },
      { label: 'Key materials', value: 'Limewash masonry, cedar, granite' },
    ],
    fieldNotes: [
      'Morning light strikes the west veranda first, making east-west placement ideal for breakfast alcoves.',
      'Porous river gravel quiets rainfall into a broad ambient wash rather than sharp rooftop drumming.',
      'Sliding timber screens allow rooms to convert between sheltered winter quarters and open summer verandas.',
    ],
    relatedPaths: [
      '/architecture/civic-libraries',
      '/craft/architectural-joinery',
      '/sound/field-recording',
    ],
  },
  {
    id: 'timber-pavilions',
    path: '/architecture/timber-pavilions',
    branchId: 'architecture',
    branchTitle: 'Architecture',
    index: '01.2',
    title: 'Timber Pavilions',
    subtitle: 'Lightweight structural grids resting lightly above slopes and meadows',
    summary:
      'Modular post-and-beam framing systems that assemble cleanly on site and weather gracefully alongside their surroundings.',
    location: 'Vorarlberg, Austria',
    readTime: '4 min read',
    coordinates: '47.2497° N, 9.9797° E',
    updated: 'March 2026',
    image: '/src/assets/images/branch_architecture_1798669069017.jpg',
    imageAlt:
      'Modernist cedar timber pavilion paired with a slim concrete colonnade beside a still dark reflecting pool.',
    caption: 'Fig. 01.2 — Rhythm of spaced vertical cedar louvers bordering the sheltered colonnade.',
    leadParagraph:
      'A pavilion earns its clarity through restraint. With load paths expressed openly in repeated timber bays, every member—post, purlin, sill, and rain screen—explains its own job without concealed ornament.',
    bodyParagraphs: [
      'Raising the floor plane slightly above grade protects structural timber from ground moisture while minimizing excavation. In winter snowfields or damp coastal clearings, the shadow line beneath the deck gives the shelter a poised, reversible presence.',
      'Untreated larch and western red cedar shift over their first three seasons into a matte silver-gray patina, visually knitting manufactured geometry back into bark, lichen, and overcast rock.',
    ],
    pullQuote: {
      text: 'Repetition frees the eye to notice grain, rain, and distance rather than structural acrobatics.',
      attribution: 'Alpine timber workshop notes, 2025',
    },
    specs: [
      { label: 'Structural grid', value: '3.6 m × 3.6 m modular bay' },
      { label: 'Foundation type', value: 'Recessed galvanized screw piles' },
      { label: 'Envelope cladding', value: 'Vertical quarter-sawn larch' },
      { label: 'Assembly window', value: '14 days with prefabricated frames' },
    ],
    fieldNotes: [
      'Generous drip edges protect end-grain from freeze-thaw cycles during alpine spring melts.',
      'Leaving 8 mm shadow gaps between facade slats equalizes wind pressure and speeds drying.',
      'Interior acoustic warmth comes naturally from exposed softwood ceiling soffits.',
    ],
    relatedPaths: [
      '/landscapes/alpine-passes',
      '/craft/architectural-joinery',
      '/architecture/courtyard-houses',
    ],
  },
  {
    id: 'civic-libraries',
    path: '/architecture/civic-libraries',
    branchId: 'architecture',
    branchTitle: 'Architecture',
    index: '01.3',
    title: 'Civic Libraries',
    subtitle: 'Daylighted public reading halls calibrated for long, uninterrupted focus',
    summary:
      'Examining how coffered skylights, long oak tables, and quiet circulation zones sustain generous public rooms.',
    location: 'Helsinki & Oslo',
    readTime: '6 min read',
    coordinates: '60.1699° N, 24.9384° E',
    updated: 'April 2026',
    image: '/src/assets/images/detail_civic_library_1798669070297.jpg',
    imageAlt:
      'Sunlit civic library reading room lined with two-story pale oak bookshelves, long study tables with brass lamps, and deep coffered skylights.',
    caption: 'Fig. 01.3 — Coffered overhead skylights soften direct sun into even reading illumination.',
    leadParagraph:
      'Few contemporary buildings offer unhurried daylight to strangers without asking for a transaction. The modern civic library succeeds when it balances grand collective volume with human-scale pools of individual light.',
    bodyParagraphs: [
      'Deep ceiling coffers bounce harsh afternoon rays into uniform, glare-free ambient light across open pages and pale oak desks. At dusk, low brass table lamps establish intimate pools of warm illumination that keep the hall welcoming without flooding the upper stacks.',
      'Perimeter galleries act as both acoustic buffers and silent indexes: footsteps fade naturally into timber bookshelves while clear sightlines across the central void help first-time visitors orient themselves immediately.',
    ],
    pullQuote: {
      text: 'The noblest civic luxury is a quiet table beneath an even northern skylight.',
      attribution: 'Public reading room survey, 2026',
    },
    specs: [
      { label: 'Table illuminance', value: '450 lux diffused daylight target' },
      { label: 'Reverberation time', value: '0.65 s mid-band occupied' },
      { label: 'Desk height', value: '74 cm solid white oak' },
      { label: 'Shelving rhythm', value: 'Double-height perimeter stack' },
    ],
    fieldNotes: [
      'Matte oiled timber finishes eliminate specular glare from overhead windows.',
      'Separate stairwells keep brisk browsing traffic clear of quiet study tables.',
      'Acoustic felt lined beneath reading tables subtly damps high-frequency chatter.',
    ],
    relatedPaths: [
      '/sound/chamber-acoustics',
      '/craft/woodblock-printing',
      '/architecture/courtyard-houses',
    ],
  },

  // Landscapes
  {
    id: 'alpine-passes',
    path: '/landscapes/alpine-passes',
    branchId: 'landscapes',
    branchTitle: 'Landscapes',
    index: '02.1',
    title: 'Alpine Passes',
    subtitle: 'High saddles linking glaciated valleys across thin, shifting air',
    summary:
      'Reading contour intervals, cairn spacing, and sudden afternoon weather transitions above the treeline.',
    location: 'Engadin, Switzerland',
    readTime: '5 min read',
    coordinates: '46.4908° N, 9.8355° E',
    updated: 'February 2026',
    plateVariant: 'alpine',
    caption: 'Plate 02.1 — Topographic elevation contour diagram tracing a 1,100 m saddle crossing.',
    leadParagraph:
      'Above two thousand meters, distance stops obeying everyday intuition. Clear dry air pulls distant granite walls deceptively close, while steep switchbacks compress an hour of steady climbing into a few inches on paper.',
    bodyParagraphs: [
      'Traditional crossings rarely take the shortest line; instead they follow sheltered drainage shelves and wind-scoured shoulders where snow clears earliest in late spring. Every stone cairn sits at an exact visual rhythm designed to stay legible in sudden fog.',
      'Sound simplifies at altitude. Once larch forests fall behind, footsteps over slate scree, distant cowbells, and thin ridge wind replace every urban frequency.',
    ],
    pullQuote: {
      text: 'A mountain pass is neither destination nor wall—it is the hinge between two climates.',
      attribution: 'High-route journal, autumn crossing',
    },
    specs: [
      { label: 'Saddle elevation', value: '2,640 m above sea level' },
      { label: 'Snow-free window', value: 'Late June through early October' },
      { label: 'Grade profile', value: '11% sustained switchback incline' },
      { label: 'Bedrock geology', value: 'Crystalline gneiss & slate' },
    ],
    fieldNotes: [
      'Crossing before midday avoids peak convective wind and afternoon ridge cloud.',
      'Temperature drops roughly 0.65 °C for every 100 m gained along exposed rock.',
      'Look back at every turn to memorize landmark profiles for return navigation.',
    ],
    relatedPaths: [
      '/architecture/timber-pavilions',
      '/landscapes/coastal-cliffs',
      '/sound/field-recording',
    ],
  },
  {
    id: 'coastal-cliffs',
    path: '/landscapes/coastal-cliffs',
    branchId: 'landscapes',
    branchTitle: 'Landscapes',
    index: '02.2',
    title: 'Coastal Cliffs',
    subtitle: 'Volcanic basalt headlands meeting open swell and low maritime mist',
    summary:
      'Observing tidal shelves, column fracture geometry, and seabird roosts along austere northern shores.',
    location: 'Faroe Islands & Skye',
    readTime: '5 min read',
    coordinates: '62.0097° N, 6.7716° W',
    updated: 'March 2026',
    image: '/src/assets/images/branch_landscapes_1798669069391.jpg',
    imageAlt:
      'Steep dark coastal basalt cliffs descending into calm deep slate-blue sea at dawn with low clouds drifting past the distant headland.',
    caption: 'Fig. 02.2 — Early light across terraced basalt strata and calm tidal flats.',
    leadParagraph:
      'Where ancient lava flows cooled in contact with the sea, cliffs break into clean vertical ledges and hexagonal terraces. Every headland behaves like an architectural elevation drawn by erosion rather than drafting pen.',
    bodyParagraphs: [
      'Light along the maritime edge moves fast. A break in cloud cover can turn flat charcoal stone into gleaming slate-blue steel within thirty seconds, before salt fog erases the outer ridge completely.',
      'Tide tables govern what can be explored safely. Low spring tides reveal kelp-draped boulder shelves and quiet tidal pools that remain sealed beneath deep swell for most of the day.',
    ],
    pullQuote: {
      text: 'The cliff face records every storm twice: once in broken rock, and once in silence at slack tide.',
      attribution: 'Northern shoreline field notes',
    },
    specs: [
      { label: 'Mean cliff height', value: '140 m to 310 m sheer drop' },
      { label: 'Rock formation', value: 'Tertiary flood basalt columns' },
      { label: 'Average wind speed', value: '24 km/h prevailing westerly' },
      { label: 'Tidal range', value: '3.8 m spring tide amplitude' },
    ],
    fieldNotes: [
      'Turf overhangs can conceal undercut rock; keep at least two body lengths back from wet edges.',
      'Dawn calm offers the clearest mirror reflections inside sheltered sea inlets.',
      'Listen for deep low-frequency surge beneath overhangs as an early cue for incoming swell.',
    ],
    relatedPaths: [
      '/landscapes/desert-observatories',
      '/craft/stoneware-ceramics',
      '/sound/field-recording',
    ],
  },
  {
    id: 'desert-observatories',
    path: '/landscapes/desert-observatories',
    branchId: 'landscapes',
    branchTitle: 'Landscapes',
    index: '02.3',
    title: 'Desert Observatories',
    subtitle: 'High arid basins selected for zero humidity and deep horizon darkness',
    summary:
      'Why astronomers place precision glass domes across barren salt flats and rain-shadow plateaus.',
    location: 'Atacama Plateau',
    readTime: '4 min read',
    coordinates: '23.0280° S, 67.7550° W',
    updated: 'March 2026',
    plateVariant: 'desert',
    caption: 'Plate 02.3 — Horizon azimuth and zenith altitude chart for arid dark-sky siting.',
    leadParagraph:
      'Clear seeing depends on stillness above the roof as much as elevation below it. Across high-altitude desert plateaus where rain falls once a decade, stable laminar winds deliver rock-steady starlight to waiting mirrors.',
    bodyParagraphs: [
      'Architecture in these basins obeys strict thermal discipline. Dome shells are coated in reflective white pigment and ventilated after sunset so trapped daytime heat clears rapidly before apertures open.',
      'From the ground, the horizon feels unnervingly circular—a vast pale basin meeting a sharp gradient of cobalt sky with almost no airborne dust to scatter light.',
    ],
    pullQuote: {
      text: 'Darkness here is not the absence of light; it is the condition that lets distant light survive the journey.',
      attribution: 'Plateau observing log, winter solstice',
    },
    specs: [
      { label: 'Clear nights per year', value: '310+ photometric nights' },
      { label: 'Relative humidity', value: 'Below 12% typical nocturnal mean' },
      { label: 'Site elevation', value: '2,400 m rain-shadow plateau' },
      { label: 'Primary shield', value: 'Double-skin ventilated dome' },
    ],
    fieldNotes: [
      'Red-spectrum path lighting preserves dark adaptation across the twenty-minute walk between stations.',
      'Daytime swings between intense glare and freezing night air demand layered windproof wool.',
      'Acoustic stillness inside the basin carries hushed conversation several hundred meters.',
    ],
    relatedPaths: [
      '/sound/analog-projection',
      '/landscapes/alpine-passes',
      '/architecture/civic-libraries',
    ],
  },

  // Craft & Design
  {
    id: 'woodblock-printing',
    path: '/craft/woodblock-printing',
    branchId: 'craft',
    branchTitle: 'Craft & Design',
    index: '03.1',
    title: 'Woodblock Printing',
    subtitle: 'Hand-carved cherry blocks aligned by tiny notch marks on cotton paper',
    summary:
      'Tracing how pigment, moisture, and hand pressure build luminous layered impressions one color pass at a time.',
    location: 'Kyoto & Leipzig',
    readTime: '5 min read',
    coordinates: '34.9960° N, 135.7588° E',
    updated: 'March 2026',
    plateVariant: 'woodblock',
    caption: 'Plate 03.1 — Registration guide showing corner kento notch alignment across four color blocks.',
    leadParagraph:
      'Before ink ever touches paper, a woodblock print is solved in negative space. Every flat plane of color requires its own carved block, keyed by two minuscule notches along the lower edge so damp sheets land to a fraction of a millimeter.',
    bodyParagraphs: [
      'Water-based pigments mixed with fine rice starch settle into the fibers of mulberry paper rather than sitting heavily on top like oil paint. The resulting matte glow shifts subtly depending on whether the sheet is viewed in oblique raking light or straight ahead.',
      'Because a hand-held baren replaces a mechanical press, printers can vary pressure mid-stroke—feathering a distant sky gradient cleanly without hard halftones or digital dots.',
    ],
    pullQuote: {
      text: 'The carved line remembers both the resistance of the grain and the patience of the wrist.',
      attribution: 'Print studio archive note, 2025',
    },
    specs: [
      { label: 'Block timber', value: 'Seasoned mountain cherry (sakura)' },
      { label: 'Paper stock', value: 'Handmade kozo mulberry, 90 gsm' },
      { label: 'Registration accuracy', value: '±0.25 mm manual notch alignment' },
      { label: 'Edition size', value: '60 to 120 numbered impressions' },
    ],
    fieldNotes: [
      'Store dampened sheets between cedar boards overnight so moisture equalizes before printing.',
      'Sharpen carving knives on fine waterstones prior to every key-line outline pass.',
      'Lighter background tints generally print ahead of darker structural contour blocks.',
    ],
    relatedPaths: [
      '/craft/stoneware-ceramics',
      '/architecture/civic-libraries',
      '/sound/analog-projection',
    ],
  },
  {
    id: 'stoneware-ceramics',
    path: '/craft/stoneware-ceramics',
    branchId: 'craft',
    branchTitle: 'Craft & Design',
    index: '03.2',
    title: 'Stoneware Ceramics',
    subtitle: 'Iron-speckled clays transformed by slow reduction heat and wood ash',
    summary:
      'Testing local mineral bodies, raw unglazed foot rings, and subtle satin glazes at high firing temperatures.',
    location: 'Mashiko & St Ives',
    readTime: '4 min read',
    coordinates: '36.4653° N, 140.0970° E',
    updated: 'April 2026',
    image: '/src/assets/images/branch_craft_1798669068751.jpg',
    imageAlt:
      'Overhead view of matte handmade stoneware bowls, numbered raw clay test tiles, brushed linen, and woodworking tools on a pale ash workbench.',
    caption: 'Fig. 03.2 — Glaze test grid comparing iron speckles across varied clay shrinkage rates.',
    leadParagraph:
      'No finished ceramic bowl is identical to the vessel pulled off the wheel. Shrinkage, kiln placement, and minute oxygen shifts during the final hours of firing rewrite glaze chemistry from satin gray to toasted ochre.',
    bodyParagraphs: [
      'Keeping a systematic test-tile board allows a potter to record small mineral adjustments honestly. Two percent additional wood ash or a slower cool between 1,100 °C and 900 °C can yield crisp micro-crystals impossible to fake with commercial spray coats.',
      'Leaving the lower rim unglazed invites the hand to register the raw clay directly, grounding everyday tea cups and pouring vessels in quiet tactile honesty.',
    ],
    pullQuote: {
      text: 'The wheel gives a bowl its symmetry; the kiln gives it its voice.',
      attribution: 'Kiln firing log, spring cycle',
    },
    specs: [
      { label: 'Peak temperature', value: '1,280 °C cone 10 reduction' },
      { label: 'Total shrinkage', value: '11.5% wet-to-vitrified average' },
      { label: 'Clay body', value: 'Coarse iron-bearing stoneware' },
      { label: 'Cooling cycle', value: '36 hours sealed chamber descent' },
    ],
    fieldNotes: [
      'Trim leather-hard foot rings slightly concave so glazed rims sit level across stone tables.',
      'Number every test tile on the underside with iron oxide wash before loading the shelf.',
      'Allow newly unloaded pieces to rest overnight before testing thermal shock with hot water.',
    ],
    relatedPaths: [
      '/craft/woodblock-printing',
      '/landscapes/coastal-cliffs',
      '/architecture/courtyard-houses',
    ],
  },
  {
    id: 'architectural-joinery',
    path: '/craft/architectural-joinery',
    branchId: 'craft',
    branchTitle: 'Craft & Design',
    index: '03.3',
    title: 'Architectural Joinery',
    subtitle: 'Interlocking wooden connections engineered to tighten under load',
    summary:
      'Inspecting mortise, tenon, and scarf joints that replace steel brackets with precise grain-aligned geometry.',
    location: 'Hida-Takayama',
    readTime: '6 min read',
    coordinates: '36.1461° N, 137.2522° E',
    updated: 'March 2026',
    plateVariant: 'joinery',
    caption: 'Plate 03.3 — Exploded axonometric section of a keyed scarf joint uniting horizontal tie beams.',
    leadParagraph:
      'Good timber joinery treats wood as a living fiber that swells across its grain every humid summer and tightens every dry winter. Rather than fighting movement with rigid bolts, traditional joints accommodate and channel it.',
    bodyParagraphs: [
      'A classic scarf joint locks two beams end-to-end beneath a subtle stepped shoulder and a single hardwood draw-wedge. Under bending tension, the wedge pulls both cheeks together cleanly—meaning an entire beam span can be repaired centuries later by sliding out one component.',
      'Marking with a fine knife line instead of a blunt pencil creates a crisp shoulder seat for the chisel bevel, allowing smooth test fits without forcing dry fibers apart.',
    ],
    pullQuote: {
      text: 'When a joint fits without glue, gravity becomes the quietest fastener in the room.',
      attribution: 'Master carpenter lecture notes',
    },
    specs: [
      { label: 'Cut tolerance', value: '0.15 mm hand-planed cheek fit' },
      { label: 'Preferred species', value: 'Cypress, white oak, Douglas fir' },
      { label: 'Fasteners used', value: 'Seasoned hardwood draw-pegs only' },
      { label: 'Repairability', value: 'Fully reversible disassembly' },
    ],
    fieldNotes: [
      'Orient heartwood toward the exterior face so seasonal cupping directs rain away from seams.',
      'Sight down timber straightness before laying out centerlines across adjacent faces.',
      'Chamfer hidden tenon ends subtly to guide smooth assembly without splitting the mortise wall.',
    ],
    relatedPaths: [
      '/architecture/timber-pavilions',
      '/craft/woodblock-printing',
      '/sound/chamber-acoustics',
    ],
  },

  // Sound & Cinema
  {
    id: 'field-recording',
    path: '/sound/field-recording',
    branchId: 'sound',
    branchTitle: 'Sound & Cinema',
    index: '04.1',
    title: 'Field Recording',
    subtitle: 'Capturing unedited weather, room tone, and nocturnal distance',
    summary:
      'How quiet stereo microphone arrays reveal acoustic texture hidden beneath everyday visual attention.',
    location: 'Hokkaido & Cornwall',
    readTime: '4 min read',
    coordinates: '43.4167° N, 144.4333° E',
    updated: 'March 2026',
    plateVariant: 'field',
    caption: 'Plate 04.1 — Spaced omnidirectional stereo polar diagram oriented toward shoreline reflections.',
    leadParagraph:
      'The moment you put on closed-back headphones outdoors, the world doubles in resolution. High-altitude wind through pine needles becomes distinct from distant river gravel, and every hillside betrays its subtle echo.',
    bodyParagraphs: [
      'Patience outperforms expensive hardware in location sound. Setting a spaced stereo pair down inside a reed bed before sunrise and walking fifty paces away allows bird calls, frost cracks, and traffic hum to settle into natural proportion.',
      'Uncompressed ambient recordings also work as quiet architectural documentation—preserving how a wet stone alley or wooden station platform sounded before redevelopment changed its geometry.',
    ],
    pullQuote: {
      text: 'Listening begins the minute you stop trying to make the wind stay quiet.',
      attribution: 'Acoustic ecology field notes',
    },
    specs: [
      { label: 'Array geometry', value: 'Spaced omni pair (60 cm width)' },
      { label: 'Sample format', value: '96 kHz / 32-bit float PCM' },
      { label: 'Self-noise floor', value: '12 dBA capsule specification' },
      { label: 'Wind protection', value: 'Dual-stage woven basket & fur' },
    ],
    fieldNotes: [
      'Record sixty seconds of uninterrupted silence at each site to anchor later edits cleanly.',
      'Low-frequency sea surge travels kilometers inland during calm nighttime inversions.',
      'Log barometer pressure and wind direction alongside every take for seasonal comparison.',
    ],
    relatedPaths: [
      '/landscapes/coastal-cliffs',
      '/landscapes/alpine-passes',
      '/sound/chamber-acoustics',
    ],
  },
  {
    id: 'chamber-acoustics',
    path: '/sound/chamber-acoustics',
    branchId: 'sound',
    branchTitle: 'Sound & Cinema',
    index: '04.2',
    title: 'Chamber Acoustics',
    subtitle: 'Sculpting timber walls and ceiling reflectors around unamplified instruments',
    summary:
      'Why curved white oak fins deliver intimacy and clear warmth for string quartets and solo piano.',
    location: 'Basel & Lucerne',
    readTime: '5 min read',
    coordinates: '47.5596° N, 7.5886° E',
    updated: 'April 2026',
    image: '/src/assets/images/branch_sound_1798669069751.jpg',
    imageAlt:
      'Symmetrical wooden chamber concert hall featuring curved vertical white oak acoustic ribs beneath a geometric skylight.',
    caption: 'Fig. 04.2 — Vertical oak battens scatter mid-to-high reflections across tiered seating.',
    leadParagraph:
      'A recital room is effectively the largest instrument on stage. Long before a bow touches cello string, the curvature of the side walls determines whether players hear each other effortlessly or feel lost in muddy decay.',
    bodyParagraphs: [
      'Unlike large orchestral shoeboxes designed for lush two-second reverberation, chamber halls aim for crisp lateral reflections arriving within twenty milliseconds. Spaced vertical oak slats break harsh flutter echoes while keeping upper harmonics clear and buoyant.',
      'Upholstered seating density is carefully matched to human acoustic absorption so rehearsal acoustics on an empty Tuesday morning match a full evening performance.',
    ],
    pullQuote: {
      text: 'The finest hall vanishes behind the quartet, letting four wooden boxes fill the air as one.',
      attribution: 'Acoustician interview, spring season',
    },
    specs: [
      { label: 'Seat capacity', value: '280 tiered seats in 11 rows' },
      { label: 'Reverberation time', value: '1.35 s optimal chamber decay' },
      { label: 'Wall lining', value: 'Rift-cut white oak baffle array' },
      { label: 'Background noise', value: 'NC-15 isolated structural slab' },
    ],
    fieldNotes: [
      'Stage risers built over shallow air cavities couple low cello resonance directly to the floor.',
      'Coffered skylights maintain natural visual poise without introducing hard parallel glass bounce.',
      'Keep ventilation ducts oversized so airflow velocity remains virtually silent during pianissimo passages.',
    ],
    relatedPaths: [
      '/architecture/civic-libraries',
      '/sound/analog-projection',
      '/craft/architectural-joinery',
    ],
  },
  {
    id: 'analog-projection',
    path: '/sound/analog-projection',
    branchId: 'sound',
    branchTitle: 'Sound & Cinema',
    index: '04.3',
    title: 'Analog Projection',
    subtitle: 'Mechanical shutters, optical soundtracks, and light passing through silver halide',
    summary:
      'Stepping inside the booth to examine how intermittent film transport sustains the stillness of cinema.',
    location: 'Vienna & Bologna',
    readTime: '5 min read',
    coordinates: '44.4949° N, 11.3426° E',
    updated: 'March 2026',
    plateVariant: 'projection',
    caption: 'Plate 04.3 — Optical framing diagram illustrating shutter phase and lens throw geometry.',
    leadParagraph:
      'Watching a reel projected from 35mm film is fundamentally an act of shared timing. Twenty-four times every second, a rotating butterfly shutter seals the booth in brief darkness while the next photographic frame locks cleanly behind the gate.',
    bodyParagraphs: [
      'Because actual xenon lamp light pushes through physical dye layers, skin tones and deep architectural shadows carry subtle organic grain rather than fixed pixel grids. Tiny gate weave gives even a static doorway quiet vitality.',
      'Archival booths maintain constant humidity and gentle cleaning rollers so prints struck half a century ago can still flicker crisply across woven matte screens.',
    ],
    pullQuote: {
      text: 'Half of every motion picture happens in complete darkness between one frame and the next.',
      attribution: 'Projection booth notebook, 2026',
    },
    specs: [
      { label: 'Frame cadence', value: '24 frames per second (two-blade shutter)' },
      { label: 'Aperture format', value: '1.66 : 1 European widescreen gate' },
      { label: 'Audio pickup', value: 'Optical silver-track reader head' },
      { label: 'Booth throw', value: '18.5 m to perforated matte screen' },
    ],
    fieldNotes: [
      'Inspect splice tape edges on the rewind bench before threading archival prints.',
      'Cue marks appear briefly in the upper-right corner seconds prior to reel changeover.',
      'A gentle warm screen luminance around 14 foot-lamberts prevents eye fatigue during long programs.',
    ],
    relatedPaths: [
      '/landscapes/desert-observatories',
      '/craft/woodblock-printing',
      '/sound/field-recording',
    ],
  },
];

export const HOME_OPTIONS: PageOption[] = BRANCHES.map((branch) => ({
  index: branch.index,
  label: branch.title,
  subtitle: branch.description,
  to: branch.path,
  kind: branch.eyebrow,
}));

export const BRANCH_MAP: Record<string, BranchPage> = Object.fromEntries(
  BRANCHES.map((b) => [b.path, b]),
);

export const ENTRY_MAP: Record<string, EntryPage> = Object.fromEntries(
  ENTRIES.map((e) => [e.path, e]),
);

export const ALL_TRACKABLE_PATHS: string[] = [
  '/',
  ...BRANCHES.map((b) => b.path),
  ...ENTRIES.map((e) => e.path),
];

export function getPageTitle(path: string): string {
  if (path === '/') return 'Home';
  if (path === '/sitemap') return 'Site Map';
  if (path === '/saved') return 'Saved Pages';
  const branch = BRANCH_MAP[path];
  if (branch) return branch.title;
  const entry = ENTRY_MAP[path];
  if (entry) return entry.title;
  return 'Meridian Atlas';
}

export function getPageSummary(path: string): string {
  if (path === '/') return 'Index of chapters and main pathways.';
  if (path === '/sitemap') return 'Complete visual directory of every page and link.';
  if (path === '/saved') return 'Your bookmarked pages and recent trail.';
  const branch = BRANCH_MAP[path];
  if (branch) return branch.description;
  const entry = ENTRY_MAP[path];
  if (entry) return entry.summary;
  return '';
}

export function getBreadcrumbs(path: string): { label: string; path: string }[] {
  const crumbs: { label: string; path: string }[] = [{ label: 'Home', path: '/' }];
  if (path === '/') return crumbs;

  if (path === '/sitemap') {
    crumbs.push({ label: 'Site Map', path: '/sitemap' });
    return crumbs;
  }
  if (path === '/saved') {
    crumbs.push({ label: 'Saved Pages', path: '/saved' });
    return crumbs;
  }

  const branch = BRANCH_MAP[path];
  if (branch) {
    crumbs.push({ label: branch.title, path: branch.path });
    return crumbs;
  }

  const entry = ENTRY_MAP[path];
  if (entry) {
    const parent = BRANCHES.find((b) => b.id === entry.branchId);
    if (parent) {
      crumbs.push({ label: parent.title, path: parent.path });
    }
    crumbs.push({ label: entry.title, path: entry.path });
  }
  return crumbs;
}
