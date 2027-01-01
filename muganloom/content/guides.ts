import type { GuidePage } from './types.ts';

export const SILKS_OVERVIEW: GuidePage = {
  path: '/silks', title: 'The silks of Assam',
  intro: 'Assam commercially produces four silks: Muga, Pat, Eri and Oak Tasar. Cotton sits beside them as the everyday cloth of the loom.',
  sections: [
    { id: 'in-short', title: 'If you remember one thing', blocks: [
      { kind: 'terms', items: [['Muga', 'Golden, reeled and strong'], ['Pat', 'Fine, reeled and smooth'], ['Eri', 'Spun, soft and warm'], ['Cotton', 'A plant fibre, breathable and versatile']] },
    ] },
    { id: 'fibres', title: 'The major fibres', blocks: [
      { kind: 'table', head: ['Textile', 'Main source', 'How it is prepared', 'Look and feel', 'Common uses'], rows: [
        ['Muga silk', 'Antheraea assamensis', 'Reeled filament', 'Natural golden lustre, strong and durable', 'Mekhela Chador, sarees, ceremonial and luxury textiles'],
        ['Pat silk', 'Bombyx mori, fed on mulberry', 'Reeled filament', 'White or cream, smooth, fine and lustrous', 'Formal garments, Mekhela Chador, sarees'],
        ['Eri silk', 'Samia ricini, fed on castor, kesseru and other hosts', 'Spun from discontinuous fibres', 'Soft, warm, slightly textured, less glossy', 'Shawls, chadors, stoles, winter wear, garments'],
        ['Oak Tasar', 'Oak-associated tasar silkworms', 'Reeled or spun, depending on processing', 'More textured and earthy', 'Smaller-scale textile and craft production'],
        ['Assam cotton', 'Cotton plant', 'Ginned, spun and woven', 'Breathable, absorbent and lightweight', 'Gamosa, everyday textiles, garments'],
      ] },
      { kind: 'text', text: 'The Government of Assam notes that Mulberry, Eri, Muga and Oak Tasar are all commercially exploited in the state, while Oak Tasar is produced on a much more limited scale.' },
    ] },
    { id: 'compare', title: 'Muga, Pat, Eri and cotton side by side', blocks: [
      { kind: 'table', head: ['', 'Muga', 'Pat', 'Eri', 'Cotton'], rows: [
        ['Raw source', 'Silkworm', 'Silkworm', 'Silkworm', 'Plant'],
        ['Scientific source', 'Antheraea assamensis', 'Bombyx mori', 'Samia ricini', 'Gossypium spp.'],
        ['Main route to yarn', 'Reeling', 'Reeling', 'Spinning', 'Spinning'],
        ['Natural appearance', 'Golden', 'White or cream', 'Cream or ivory, often matte', 'White or off-white'],
        ['Hand feel', 'Strong, crisp, lustrous', 'Smooth, fine', 'Soft, warm, textured', 'Soft, breathable'],
        ['Shine', 'High golden lustre', 'High silk lustre', 'Lower, softer lustre', 'Low to moderate'],
        ['Warmth', 'Moderate', 'Moderate', 'High relative warmth', 'Low to moderate'],
        ['Known for', 'Golden silk heritage', 'Fine formal silk', 'Vanya, or spun silk, heritage', 'Everyday handloom and Gamosa'],
        ['Common garments', 'Mekhela Chador', 'Mekhela Chador', 'Shawl, Chador, Mekhela Chador', 'Gamosa, Mekhela, Chador'],
      ] },
    ] },
    { id: 'why-different', title: 'Why the silks behave differently', blocks: [
      { kind: 'text', text: 'Muga and Pat cocoons contain a continuous filament suitable for reeling. Eri cocoons are open-mouthed and do not provide the same continuous filament, so Eri is principally spun into yarn. This difference is fundamental to their texture and how they are produced.' },
      { kind: 'drawing', name: 'reeled-spun' },
    ] },
    { id: 'words', title: 'Fibre, yarn, fabric, garment', blocks: [
      { kind: 'terms', items: [['Fibre', 'The raw material, such as Muga silk or cotton'], ['Yarn', 'The prepared thread used for weaving'], ['Fabric', 'The woven material'], ['Garment', 'What is made from the fabric, such as a Mekhela Chador']] },
      { kind: 'text', text: 'So the precise description is “a Mekhela Chador woven from Muga silk”, rather than treating Muga as the garment itself.' },
    ] },
  ],
  sources: ['about', 'reeling'],
};

export const MAKING: GuidePage = {
  path: '/making', title: 'How it is made',
  intro: 'From an egg on a leaf to finished cloth: the biology, the yarn and the loom.',
  image: { src: 'loom', alt: 'A loom seen close up: pale silk warp threads above, and a finished border of trees and diamonds below' },
  sections: [
    { id: 'whole-chain', title: 'The whole journey', blocks: [
      { kind: 'chain', items: ['Host plant or tree', 'Silkworm', 'Cocoon', 'Fibre extraction', 'Reeling or spinning', 'Yarn', 'Dyeing and preparation', 'Loom', 'Fabric', 'Garment', 'Cultural use'] },
    ] },
    { id: 'biology', title: 'From egg to fibre', blocks: [
      { kind: 'text', text: 'Silk begins as a biological process. A female moth lays eggs, and the eggs hatch into larvae. The larvae feed and grow through successive stages. The mature larva spins a cocoon, the pupa develops inside, and an adult moth eventually emerges.' },
      { kind: 'drawing', name: 'life-cycle' },
      { kind: 'text', text: 'For the mulberry silkworm, the Directorate of Sericulture gives an overall life cycle of roughly 45 to 55 days. The larval stage is the feeding and silk-producing stage.' },
      { kind: 'terms', title: 'The two proteins of silk', items: [['Fibroin', 'The structural protein that forms the main silk fibre.'], ['Sericin', 'A gummy protein that surrounds and binds the silk filaments. It is partly or largely removed during degumming or cocoon processing, depending on the intended product.']] },
    ] },
    { id: 'yarn', title: 'From cocoon to yarn', blocks: [
      { kind: 'drawing', name: 'reeled-spun' },
      { kind: 'text', text: 'Reeling extracts and combines continuous silk filaments from suitable cocoons. Muga and Pat are principally reeled silks. The cocoon is softened, filament ends are located, and several filaments are combined into a usable yarn.' },
      { kind: 'text', text: 'Spinning converts discontinuous fibres into yarn. This is the principal route for Eri, because its open-ended cocoon does not provide a single continuous filament.' },
      { kind: 'table', head: ['', 'Reeling', 'Spinning'], rows: [['Starting material', 'Continuous cocoon filament', 'Discontinuous fibre'], ['Major Assamese example', 'Muga, Pat', 'Eri'], ['Result', 'Filament silk yarn', 'Spun silk yarn'], ['Traditional tool', 'Bhir, for Muga', 'Takli, for Eri']] },
    ] },
    { id: 'technical-terms', title: 'Words from the yarn room', blocks: [
      { kind: 'terms', items: [
        ['Stifling', 'Treating cocoons intended for reeling, to prevent emergence and filament breakage.'], ['Cooking', 'Softening sericin so filaments can be separated and reeled.'], ['Degumming', 'Removing or reducing sericin from silk yarn or fabric.'],
        ['Winding', 'Arranging yarn into a manageable form, such as skeins.'], ['Sizing', 'Applying a protective, stiffening preparation to yarn, especially for weaving performance.'], ['Denier and count', 'Measures of how fine a yarn is. Different systems apply to filament and spun yarns.'],
      ] },
    ] },
    { id: 'weaving', title: 'From yarn to fabric', blocks: [
      { kind: 'text', text: 'Weaving interlaces two systems of yarn: the warp, running lengthwise, and the weft, running across the fabric. The loom separates the warp threads, the weft is inserted, and the new weft is beaten into place.' },
      { kind: 'drawing', name: 'weave' },
      { kind: 'steps', title: 'The basic loom sequence', items: [['Prepare and arrange the warp'], ['Mount the warp on the loom'], ['Raise selected warp threads to create a gap, called the shed'], ['Insert the weft with a shuttle or similar device'], ['Beat the weft into position'], ['Repeat the sequence to build fabric'], ['Add extra yarns or controlled structures to create borders and motifs'], ['Finish the fabric by washing, pressing, trimming and other suitable processes']] },
    ] },
    { id: 'design-technology', title: 'Design by hand and by computer', blocks: [
      { kind: 'text', text: 'Assam’s weaving sector includes traditional hand-created designs as well as computer-aided textile design. The Assam Directorate notes that Computer-Aided Textile Design (CATD), introduced at Sualkuchi, helped speed up design production, made corrections possible, and let designers test colour combinations before weaving.' },
    ] },
  ],
  sources: ['about', 'reeling', 'spinning'],
};

export const GARMENTS: GuidePage = {
  path: '/garments', title: 'Traditional garments',
  intro: 'The Mekhela Chador, the Gamosa and the other handwoven clothes of Assam.',
  sections: [
    { id: 'mekhela-chador', title: 'The Mekhela Chador', blocks: [
      { kind: 'image', src: 'mekhela-chador', alt: 'An ivory cloth and a deep red cloth with gold borders, hanging as a mekhela and chador pair' },
      { kind: 'text', text: 'The Mekhela Chador is the best-known traditional Assamese women’s ensemble. It has two parts: the lower Mekhela and the upper Chador, also written Sador. One end of the long Chador is tucked into the lower garment, and the remaining length is wrapped around the upper body.' },
      { kind: 'terms', items: [
        ['The Mekhela', 'The lower garment. It is wrapped around the lower body and arranged into folds or pleats before being secured at the waist.'],
        ['The Chador, or Sador', 'The upper portion. Its draping is distinctive and takes practice. Government of India handloom documentation describes the use of triangular folds, and notes that it is worn together with the Mekhela.'],
      ] },
    ] },
    { id: 'which-fabric', title: 'How the fabric changes it', blocks: [
      { kind: 'table', head: ['Made in', 'Look and feel', 'Typical wear'], rows: [['Muga', 'Golden, luminous, rich', 'Ceremonial, festive, wedding and formal wear'], ['Pat', 'Smooth, fine, elegant', 'Formal and festive wear'], ['Eri', 'Soft, warm, textured', 'Comfort and cooler weather'], ['Cotton', 'Light, breathable, practical', 'Everyday and traditional use']] },
      { kind: 'text', text: 'A Mekhela Chador is more than its fabric. Its identity comes from fibre, yarn, weave, border, motifs, colour, finishing and draping together. Two garments can use the same fibre and still look very different.' },
    ] },
    { id: 'gamosa', title: 'The Gamosa', blocks: [
      { kind: 'image', src: 'cotton', alt: 'A white Gamosa with red woven borders of birds and diamonds' },
      { kind: 'text', text: 'The Gamosa, also written Gamusa or Gamucha, is one of Assam’s most recognisable handwoven cultural textiles. Government handloom documentation describes it as an important handwoven product, used to honour or felicitate people and during traditional Bihu dance.' },
      { kind: 'list', title: 'How to recognise one', items: ['A white or light ground', 'Strong red borders and motifs, which are particularly characteristic', 'Geometric, floral and other traditional designs', 'In modern versions, sometimes different fibres, colours and constructions'] },
      { kind: 'note', title: 'Not the same as a Mekhela Chador', text: 'The Gamosa is a rectangular cloth. The Mekhela Chador is a women’s garment in two pieces.' },
    ] },
    { id: 'all-garments', title: 'All the garments', blocks: [
      { kind: 'table', head: ['Garment', 'What it is', 'Common materials'], rows: [
        ['Mekhela', 'Lower garment of the traditional women’s dress', 'Muga, Pat, Eri, cotton'], ['Chador or Sador', 'Long upper cloth worn with the Mekhela', 'Muga, Pat, Eri, cotton'], ['Mekhela Chador', 'Two-piece traditional women’s ensemble', 'Muga, Pat, Eri, cotton'],
        ['Gamosa or Gamucha', 'Rectangular woven cloth with strong cultural significance', 'Often cotton; silk versions also exist'], ['Chadar', 'Upper cloth, which can also stand alone as a traditional textile', 'Cotton, Eri, mulberry silk, Muga'],
        ['Dhoti', 'Traditional men’s lower garment', 'Cotton and other textiles'], ['Kurta', 'Traditional men’s upper garment', 'Cotton and other textiles'],
      ] },
    ] },
  ],
  sources: ['handlooms'],
};

export const HERITAGE: GuidePage = {
  path: '/heritage', title: 'Heritage',
  intro: 'The motifs, colours, places and people behind Assam’s cloth.',
  sections: [
    { id: 'textile-heritage', title: 'Assam’s textile heritage', blocks: [
      { kind: 'text', text: 'Assam has a distinctive textile ecosystem in which agriculture, sericulture, handloom technology and cultural dress are closely connected. The Directorate of Sericulture identifies four commercially exploited silks: Mulberry (Pat), Eri, Muga and Oak Tasar. The state places particular emphasis on Muga and Eri, commonly described as Vanya, or wild and forest-associated, silks.' },
      { kind: 'text', text: 'The story is therefore larger than a list of fabrics. It begins with plants and insects, continues through cocoon production and yarn preparation, and ends in handwoven textiles such as the Mekhela Chador, Gamosa, chadors, sarees, shawls and other contemporary products.' },
    ] },
    { id: 'motifs', title: 'The language of motifs', blocks: [
      { kind: 'text', text: 'Assamese textile design draws heavily from nature, local life, geometry and cultural imagery.' },
      { kind: 'drawing', name: 'motifs' },
      { kind: 'terms', items: [
        ['Floral and vegetal', 'Flowers, leaves, vines and plant forms.'], ['Geometric', 'Diamonds, stripes, repeated borders and angular forms.'], ['Animal and bird forms', 'Visual references to Assam’s rich natural environment.'],
        ['Cultural and symbolic', 'Motifs associated with local traditions, stories and ceremonial textiles.'], ['Border language', 'Repeated motifs often become a strong visual frame around the Mekhela, Chador and other garments.'],
      ] },
    ] },
    { id: 'colour', title: 'Colour', blocks: [
      { kind: 'text', text: 'Red and white have especially strong cultural associations in Assamese textiles, notably the Gamosa. Muga adds a naturally golden visual language, while Pat provides a light neutral base that can support strong woven or dyed motifs.' },
    ] },
    { id: 'sualkuchi', title: 'Sualkuchi and the weaving ecosystem', blocks: [
      { kind: 'text', text: 'Sualkuchi is one of Assam’s most important silk and handloom centres. It is strongly associated with Muga, Pat, Eri and traditional woven garments. The Assam Directorate identifies Sualkuchi and Bamundi as major Muga reeling and weaving clusters.' },
      { kind: 'text', text: 'A textile centre is not just a collection of looms. It is a network of rearers, cocoon handlers, reelers, spinners, dyers, designers, weavers, traders and garment makers. This is why the value of a finished handwoven garment extends beyond the raw fibre.' },
      { kind: 'chain', title: 'Who the cloth passes through', items: ['Host-plant growers', 'Silkworm rearers', 'Seed and cocoon managers', 'Reelers and spinners', 'Yarn preparers', 'Dyers and designers', 'Weavers', 'Garment makers', 'Retailers and wearers'] },
    ] },
    { id: 'sustainability', title: 'Sustainability', blocks: [
      { kind: 'text', text: 'Assamese silk production combines biological production with human craftsmanship. Sustainability questions therefore include more than the final fabric. They include host-plant management, ecological conditions, seed preservation, cocoon utilisation, water and energy use, dyeing, waste recovery, labour conditions and the economic resilience of weaving communities.' },
      { kind: 'text', text: 'The chain can also use its own waste. The Assam Directorate notes that reeling residues and noil can be further processed into spun silk and value-added products. Traditional textile systems can make use of material that would otherwise be discarded.' },
    ] },
    { id: 'why-handloom', title: 'Why handloom matters', blocks: [
      { kind: 'list', items: ['It preserves regional weaving knowledge', 'It supports skilled craft communities', 'It allows complex small-batch designs', 'It maintains links between fibre, place and cultural identity', 'It provides a route for contemporary design without abandoning traditional construction'] },
    ] },
  ],
  sources: ['sericulture', 'about', 'handlooms'],
};

export const BUYING_QUESTIONS: [string, string][] = [
  ['What is the fibre?', 'Is it Muga, Pat, Eri, Tasar, cotton or a blend?'],
  ['Where was it made?', 'Where was the yarn produced, and where was the fabric woven?'],
  ['Is it handwoven?', 'Is it handwoven, powerloom or mixed?'],
  ['How were the motifs made?', 'Are the designs woven, jacquard-produced, printed or embroidered?'],
  ['How was the yarn made?', 'Is it hand reeled, machine reeled, hand spun or machine spun?'],
  ['Is the colour natural?', 'Is the dye natural, synthetic or a combination?'],
  ['Are there documents?', 'Is there credible GI, handloom, cooperative or producer documentation?'],
  ['Who wove it?', 'Can the seller identify the weaver, cluster or production region?'],
];

export const BUYING: GuidePage = {
  path: '/buying-guide', title: 'Buying guide',
  intro: 'A high-quality textile should not be judged only by whether it is labelled “silk”. Fibre, yarn, weaving, design and finishing all matter.',
  sections: [
    { id: 'questions', title: 'Eight questions to ask', blocks: [{ kind: 'terms', items: BUYING_QUESTIONS }] },
    { id: 'gi', title: 'What a GI label tells you', blocks: [
      { kind: 'text', text: 'A Geographical Indication, or GI, identifies goods associated with a particular place. Muga Silk of Assam and Eri Silk / Indi Silk are both registered.' },
      { kind: 'text', text: 'GI status protects the geographical identity of the product. On its own, a GI label should not be treated as a substitute for checking the specific seller’s provenance and product documentation.' },
    ] },
    { id: 'warning', title: 'Words to be careful with', blocks: [
      { kind: 'note', title: '“Assam silk”, “gold silk”, “silk blend”, “Muga look”', text: 'These can be used in marketing. If authenticity and provenance matter to you, ask for the actual fibre composition and production details.' },
      { kind: 'text', text: 'The same goes for “peace” or “Ahimsa” silk. Practices vary, so ask whether the cocoons were collected after the moths emerged naturally.' },
    ] },
  ],
  sources: ['giMuga', 'giEri'],
};

export const GLOSSARY: GuidePage = {
  path: '/glossary', title: 'Glossary and sources',
  intro: 'The words of Assam’s silk and handloom, and where our information comes from.',
  sections: [
    { id: 'silk-words', title: 'Silk and yarn', blocks: [{ kind: 'terms', items: [
      ['Sericulture', 'Cultivation and management of silkworms for silk production.'], ['Silkworm', 'The larval stage of a silk-producing moth.'], ['Cocoon', 'The protective structure spun by the mature larva.'], ['Filament', 'A long continuous silk strand present in suitable cocoons.'],
      ['Reeling', 'Extraction and combination of continuous silk filaments.'], ['Spinning', 'Conversion of discontinuous fibres into yarn.'], ['Sericin', 'The gummy protein surrounding silk fibroin.'], ['Fibroin', 'The main structural protein of silk.'],
      ['Stifling', 'Treatment of cocoons to prevent emergence and filament breakage.'], ['Degumming', 'Reduction or removal of sericin.'], ['Vanya silk', 'A term commonly used for forest-associated or wild silk traditions such as Muga and Eri.'],
    ] }] },
    { id: 'loom-words', title: 'The loom', blocks: [{ kind: 'terms', items: [
      ['Warp', 'The lengthwise yarn system on a loom.'], ['Weft', 'The crosswise yarn inserted through the warp.'], ['Sizing', 'A protective, stiffening treatment applied to yarn to improve weaving performance.'], ['Handloom', 'A loom operated manually rather than by industrial power-driven weaving.'],
    ] }] },
    { id: 'garment-words', title: 'Garments and labels', blocks: [{ kind: 'terms', items: [
      ['Mekhela', 'The lower garment of the traditional Assamese women’s dress.'], ['Chador or Sador', 'The upper cloth worn with the Mekhela.'], ['Mekhela Chador', 'The complete traditional women’s ensemble.'], ['Gamosa or Gamucha', 'A rectangular Assamese handwoven cultural textile.'], ['GI', 'Geographical Indication: identifies goods associated with a particular geographical origin.'],
    ] }] },
  ],
  sources: ['sericulture', 'about', 'rearing', 'reeling', 'spinning', 'giMuga', 'giEri', 'handlooms'],
};

export const GUIDES: GuidePage[] = [SILKS_OVERVIEW, MAKING, GARMENTS, HERITAGE, BUYING, GLOSSARY];
