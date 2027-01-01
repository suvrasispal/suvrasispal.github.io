import type { SilkPage } from './types.ts';

export const MUGA_CROPS = [
  { name: 'Jarua', when: 'December to February', role: 'Pre-seed crop', from: 1, to: 3 },
  { name: 'Chotua', when: 'March to April', role: 'Seed crop', from: 4, to: 5 },
  { name: 'Jethua', when: 'May to June', role: 'Commercial crop', from: 6, to: 7 },
  { name: 'Aherua', when: 'June to July', role: 'Pre-seed crop', from: 7, to: 8 },
  { name: 'Bhodia', when: 'August to September', role: 'Seed crop', from: 9, to: 10 },
  { name: 'Kotia', when: 'October to November', role: 'Main commercial crop', from: 11, to: 12 },
];

export const SILK_PAGES: SilkPage[] = [
  {
    path: '/silks/muga', shopId: 'muga', title: 'Muga silk', assamese: 'মুগা ৰেচম',
    intro: 'The signature silk of Assam. Its gold is natural, its fibre is strong, and its silkworm lives outdoors on the trees that feed it.',
    image: { src: 'muga', alt: 'Hanging champagne-gold Muga cloth with small red flowers and a woven border' },
    feel: 'Naturally golden, strong and lustrous', uses: 'Mekhela Chador, sarees, ceremonial wear', occasions: ['wed', 'formal'],
    facts: [
      ['Silkworm', 'Antheraea assamensis'], ['Host trees', 'Som and Soalu'], ['Yarn', 'Reeled from a continuous filament'], ['Colour', 'Natural gold'],
      ['Feel', 'Strong and crisp, with a high golden lustre'], ['Warmth', 'Moderate'], ['Best for', 'Mekhela Chador, sarees, ceremonial and luxury textiles'], ['Protected as', 'Muga Silk of Assam, a registered Geographical Indication'],
    ],
    sections: [
      { id: 'about', title: 'Assam’s golden silk', blocks: [
        { kind: 'text', text: 'Muga is the signature silk of Assam. Its principal silkworm is Antheraea assamensis. It is semi-domesticated, multivoltine (it breeds several times a year) and reared outdoors on host trees.' },
        { kind: 'text', text: 'Its naturally golden silk and high durability make it particularly valued for ceremonial and luxury textiles.' },
        { kind: 'list', title: 'Why Muga is distinctive', items: ['A natural golden colour and characteristic lustre', 'A strong and durable fibre', 'A close association with Assam’s ecology and traditional culture', 'A strong presence in ceremonial and high-value garments', 'A registered Geographical Indication: Muga Silk of Assam'] },
      ] },
      { id: 'host-plants', title: 'Host trees and outdoor rearing', blocks: [
        { kind: 'text', text: 'Muga silkworms are reared on trees rather than being kept in indoor trays. Important host plants include Som and Soalu. The relationship between silkworm, host plant, climate and seasonal crop is central to Muga culture.' },
      ] },
      { id: 'seasons', title: 'Six crops through the year', blocks: [
        { kind: 'text', text: 'Some crops become cloth, and others supply healthy eggs for the next generation. Kotia, in autumn, is the main commercial crop.' },
        { kind: 'drawing', name: 'seasons' },
      ] },
      { id: 'making', title: 'From tree to golden cloth', blocks: [
        { kind: 'image', src: 'loom', alt: 'A loom seen close up: pale silk warp threads above, and a finished border of trees and diamonds below' },
        { kind: 'steps', title: 'Among the trees', items: [
          ['Prepare the host plants', 'Som, Soalu and other suitable rearing trees are maintained.'],
          ['Keep healthy seed', 'Healthy eggs and seed cocoons are maintained for future generations.'],
          ['Rear outdoors', 'Larvae feed on the host leaves and grow through successive stages.'],
          ['Let them spin', 'Mature larvae spin silk cocoons in a prepared cocoonage.'],
          ['Select seed cocoons', 'A portion of good cocoons is kept back so moths can emerge and reproduce.'],
        ] },
        { kind: 'steps', title: 'Cocoon to yarn', start: 6, items: [
          ['Stifle', 'Cocoons meant for reeling are treated, so the pupa does not emerge and break the continuous filament.'],
          ['Cook', 'Cocoons are cooked in an alkaline soda-ash solution to soften the sericin.'],
          ['Reel', 'Filaments from several cocoons are combined and reeled, traditionally with the Bhir or with modern machines.'],
          ['Dry', 'The reeled yarn is dried, traditionally in shade.'],
          ['Wind and size', 'Yarn is wound into skeins and may be sized using rice powder and water.'],
        ] },
        { kind: 'steps', title: 'On the loom', start: 11, items: [['Weave', 'The yarn becomes Muga fabric for garments and other textiles.']] },
      ] },
      { id: 'reeling', title: 'The Bhir, and newer machines', blocks: [
        { kind: 'text', text: 'The traditional Bhir is an important device for reeling Muga. The Directorate of Sericulture also describes pedal-operated and motorised technologies, including CSTRI reeling machinery. Sualkuchi and Bamundi are identified as major Muga reeling and weaving clusters.' },
      ] },
      { id: 'muga-or-pat', title: 'Muga or Pat?', blocks: [
        { kind: 'table', head: ['', 'Muga', 'Pat'], rows: [
          ['Silkworm', 'Antheraea assamensis', 'Bombyx mori'], ['Food plant', 'Som, Soalu', 'Mulberry'], ['Typical colour', 'Natural golden', 'White or cream'], ['Rearing', 'Outdoors, on trees', 'More controlled cultivation'],
          ['Fibre use', 'Continuous filament, reeled', 'Continuous filament, reeled'], ['Character', 'Strong, golden, distinctive lustre', 'Fine, smooth, bright lustre'], ['Typical role', 'Luxury and ceremonial Assamese silk', 'Fine formal and dress silk'],
        ] },
      ] },
      { id: 'authenticity', title: 'Is it really Muga?', blocks: [
        { kind: 'text', text: 'Muga Silk of Assam is a registered GI. That status protects the geographical identity of the product, but a GI label alone does not replace checking the seller’s provenance and product documents.' },
        { kind: 'note', title: 'Before you pay', text: 'Terms such as “gold silk”, “silk blend” and “Muga look” can be used in marketing. Ask for the actual fibre composition and production details.' },
      ] },
    ],
    sources: ['rearing', 'reeling', 'giMuga'],
  },
  {
    path: '/silks/pat', shopId: 'pat', title: 'Pat silk', assamese: 'পাট',
    intro: 'Assam’s traditional name for mulberry silk. White to cream, smooth, fine and lustrous.',
    image: { src: 'pat', alt: 'Hanging ivory Pat cloth with small gold flowers and a gold and red border' },
    feel: 'Mulberry silk: white to cream, smooth and fine', uses: 'Mekhela Chador, sarees, formal garments', occasions: ['wed', 'formal'],
    facts: [
      ['Silkworm', 'Bombyx mori'], ['Food plant', 'Mulberry'], ['Yarn', 'Reeled from a continuous filament'], ['Colour', 'White to cream'],
      ['Feel', 'Smooth and fine, with a high silk lustre'], ['Warmth', 'Moderate'], ['Best for', 'Formal garments, Mekhela Chador, sarees'],
    ],
    sections: [
      { id: 'about', title: 'Assam’s mulberry silk', blocks: [
        { kind: 'text', text: 'Pat silk is Assam’s traditional name for mulberry silk. Its principal silkworm is Bombyx mori, which feeds primarily on mulberry leaves. Pat is generally white to cream, smooth, fine and lustrous.' },
        { kind: 'text', text: 'Its light, neutral base can support strong woven or dyed motifs.' },
      ] },
      { id: 'making', title: 'How Pat is made', blocks: [
        { kind: 'steps', items: [
          ['Grow the mulberry', 'Mulberry plants are cultivated as the food source.'],
          ['Hatch and rear', 'Healthy silkworm eggs are incubated, and larvae are reared under controlled conditions.'],
          ['Feed', 'Larvae eat mulberry leaves and pass through successive growth stages.'],
          ['Spin the cocoon', 'The mature larva spins a continuous silk cocoon.'],
          ['Harvest', 'Cocoons are collected and processed for reeling.'],
          ['Reel', 'Several continuous filaments are combined into usable silk yarn.'],
          ['Degum and finish', 'Degumming and finishing can bring out the desired softness and appearance.'],
          ['Dye', 'Yarn may be dyed before or after particular weaving stages, depending on the product.'],
          ['Weave', 'The prepared yarn is woven into garments and other textiles.'],
        ] },
      ] },
      { id: 'life-cycle', title: 'The mulberry silkworm', blocks: [
        { kind: 'text', text: 'The Directorate of Sericulture gives the mulberry silkworm an overall life cycle of roughly 45 to 55 days: egg, larva, pupa and moth. The larval stage is the feeding and silk-producing stage.' },
        { kind: 'drawing', name: 'life-cycle' },
      ] },
      { id: 'pat-or-muga', title: 'Pat or Muga?', blocks: [
        { kind: 'text', text: 'Both are reeled from a continuous filament. Pat is finer, smoother and paler, and its silkworms are reared under more controlled conditions. Muga is stronger and golden by nature, and is reared outdoors.' },
      ] },
    ],
    sources: ['about', 'reeling'],
  },
  {
    path: '/silks/eri', shopId: 'eri', title: 'Eri silk', assamese: 'এৰী',
    intro: 'Also called Endi or Indi. Spun rather than reeled, which makes it soft, warm and gently textured.',
    image: { src: 'eri', alt: 'Hanging matte oatmeal Eri cloth with a border of brown diamonds' },
    feel: 'Soft, warm and gently textured', uses: 'Shawls, stoles, chadors, winter wear', occasions: ['cool'],
    facts: [
      ['Silkworm', 'Samia ricini'], ['Host plants', 'Castor, kesseru and others'], ['Yarn', 'Spun from discontinuous fibres'], ['Colour', 'Cream to ivory, often matte'],
      ['Feel', 'Soft, warm and textured, with a softer lustre'], ['Warmth', 'High relative warmth'], ['Best for', 'Shawls, chadors, stoles, winter wear'], ['Protected as', 'Eri Silk / Indi Silk, a registered Geographical Indication for Assam'],
    ],
    sections: [
      { id: 'about', title: 'A silk that is spun', blocks: [
        { kind: 'text', text: 'Eri is one of the most distinctive Assamese silks, because it is made differently from conventional reeled silk. The principal silkworm is Samia ricini. Its cocoons are open-mouthed and are not made of one continuous filament, so the material is generally spun rather than reeled.' },
        { kind: 'list', title: 'How Eri feels', items: ['Soft and warm', 'Usually less glossy than Muga or Pat', 'Slightly textured and substantial', 'Well suited to shawls, winter garments and comfortable woven textiles'] },
      ] },
      { id: 'making', title: 'How Eri is made', blocks: [
        { kind: 'steps', items: [
          ['Host plants', 'Castor, kesseru and other suitable plants provide the leaves.'],
          ['Rearing', 'Larvae feed, grow and eventually form open-ended cocoons.'],
          ['Collecting cocoons', 'Cocoons are gathered and prepared so the fibre can be recovered.'],
          ['Preparing the fibre', 'The discontinuous fibres are opened and made ready for spinning.'],
          ['Spinning', 'Traditional Takli spinning remains important. Improved spinning wheels and machines have also been introduced.'],
          ['Preparing the yarn', 'The spun yarn is prepared for warp, weft or both, according to its character.'],
          ['Weaving', 'Eri yarn becomes shawls, chadors, stoles, Mekhela Chador and other textiles.'],
        ] },
      ] },
      { id: 'takli', title: 'The Takli', blocks: [
        { kind: 'text', text: 'The Takli is an age-old spinning device. The Assam Directorate reports that it is still in use, and that newer technologies such as CSTRI and Ambar Charka spinning wheels have been introduced to improve productivity and yarn options.' },
      ] },
      { id: 'ahimsa', title: 'Is Eri “Ahimsa silk”?', blocks: [
        { kind: 'text', text: 'Eri is often marketed as peace or Ahimsa silk, because the open-ended cocoon can allow the moth to emerge before the fibre is spun. Practices vary by producer and process, though.' },
        { kind: 'note', title: 'Ask the seller', text: 'Were the cocoons collected after the moths emerged naturally? Do not assume that every Eri product follows the same method.' },
      ] },
    ],
    sources: ['spinning', 'reeling', 'giEri'],
  },
  {
    path: '/silks/oak-tasar', shopId: 'tasar', title: 'Oak Tasar silk',
    intro: 'The fourth silk of Assam’s sericulture system: textured, earthy, and made on a small scale in the hills.',
    image: { src: 'oak-tasar', alt: 'Hanging earthy brown Tasar cloth with fine woven zigzags' },
    feel: 'Textured and earthy', uses: 'Small-scale textiles and craft', occasions: [],
    facts: [
      ['Silkworm', 'Oak-associated tasar silkworms'], ['Yarn', 'Reeled or spun, depending on processing'], ['Feel', 'More textured and earthy than fine mulberry silk'],
      ['Where', 'Hill regions, including North Cachar Hills and Karbi Anglong'], ['Best for', 'Smaller-scale textile and craft production'],
    ],
    sections: [
      { id: 'about', title: 'The silk of the hills', blocks: [
        { kind: 'text', text: 'Oak Tasar is the fourth commercially exploited silk category recognised by the Assam sericulture system. Its production in the state is much more limited than the others, and is concentrated in parts of the hill regions, including North Cachar Hills and Karbi Anglong.' },
        { kind: 'text', text: 'Tasar silks tend to have a more textured, earthy character than very fine mulberry silk.' },
      ] },
      { id: 'place', title: 'Its place in Assam', blocks: [
        { kind: 'text', text: 'Because Oak Tasar is produced on a comparatively small scale in Assam, it is best seen as an important but less commercially dominant part of the state’s silk heritage.' },
      ] },
    ],
    sources: ['about'],
  },
  {
    path: '/silks/cotton', shopId: 'cotton', title: 'Assam cotton', assamese: 'কপাহ',
    intro: 'Not a silk, but the everyday cloth of Assam’s looms, and the fibre of most Gamosas.',
    image: { src: 'cotton', alt: 'Hanging white cotton cloth with a red woven border of birds and diamonds' },
    feel: 'Light, breathable and absorbent', uses: 'Gamosa and everyday garments', occasions: ['day'],
    facts: [
      ['Source', 'The cotton plant, Gossypium spp.'], ['Yarn', 'Ginned, then spun'], ['Colour', 'White to off-white'], ['Feel', 'Soft, light and breathable, with low to moderate shine'],
      ['Warmth', 'Low to moderate'], ['Best for', 'Gamosa, Mekhela, Chador and everyday textiles'],
    ],
    sections: [
      { id: 'about', title: 'A plant fibre', blocks: [
        { kind: 'text', text: 'Cotton is a plant fibre rather than an animal-derived silk. The useful fibre grows around the seeds inside cotton bolls. After harvesting, cotton is ginned to separate fibre from seed, then cleaned, carded and spun into yarn before weaving.' },
      ] },
      { id: 'making', title: 'From plant to cloth', blocks: [
        { kind: 'chain', items: ['Cotton plant', 'Flower', 'Boll', 'Harvesting', 'Ginning', 'Cleaning and carding', 'Spinning', 'Dyeing', 'Weaving', 'Finished textile'] },
      ] },
      { id: 'why', title: 'Why cotton matters in Assam', blocks: [
        { kind: 'list', items: ['Breathable and comfortable in warm, humid conditions', 'Absorbent and practical for everyday use', 'Important for the Gamosa, or Gamucha, and other handwoven products', 'Also used for Mekhela, Chador and contemporary garments'] },
      ] },
    ],
    sources: ['handlooms'],
  },
];
