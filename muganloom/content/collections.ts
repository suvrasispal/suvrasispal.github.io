// Assamese occasions and traditions. Each one is a page under /collections.
import type { Occasion } from '../shared/types.ts';

export interface Collection {
  slug: Occasion;
  name: string;
  assamese: string;
  /** One line for the tiles. */
  line: string;
  text: string;
  facts: [string, string][];
  picks: string;
  /** Slug of the product whose picture stands for the collection. */
  cover: string;
  source?: { name: string; url: string };
}

export const COLLECTIONS: Collection[] = [
  {
    slug: 'bihu', name: 'Bihu', assamese: 'বিহু', line: 'For dance, song and new clothes', cover: 'bihu-morning-pat-mekhela-chador',
    text: 'Three festivals follow Assam’s farming year. Rongali Bihu, in spring, is the brightest, with dancing and new clothes. Kongali Bihu is quiet, and Bhogali Bihu is a harvest feast.',
    facts: [['When', 'Mid-April (Rongali), mid-October (Kongali) and mid-January (Bhogali)'], ['Often worn', 'Mekhela Chador in Pat, Muga or cotton, and dhoti with a Gamosa']],
    picks: 'Red and white, natural gold, and a few bright colours.',
    source: { name: 'Assam Tourism: Bihu festival', url: 'https://assamtourism.gov.in/bihu-festival.php' },
  },
  {
    slug: 'bridal', name: 'Bridal', assamese: 'বিয়া', line: 'Biya, the Assamese wedding', cover: 'golden-grove-muga-mekhela-chador',
    text: 'Biya is the Assamese wedding, carried along by the women’s wedding songs, the biya naam. The bride’s Mekhela Chador is the centre of it all.',
    facts: [['When', 'The wedding day, and the ceremonies around it'], ['Often worn', 'Mekhela Chador in Muga or Pat, with fine woven work']],
    picks: 'Our richest Muga and Pat, with deep borders, and fabric for the blouse.',
  },
  {
    slug: 'juron', name: 'Juron', assamese: 'জোৰোণ', line: 'Gifts for the bride, before the wedding', cover: 'ivory-blossom-pat-mekhela-chador',
    text: 'Before the wedding, women of the groom’s family visit the bride with gifts and blessings. A Mekhela Chador is the gift that matters most, and white with gold is a favourite.',
    facts: [['When', 'Shortly before the wedding'], ['Often given', 'Mekhela Chador in Pat or Muga, jewellery and a Gamosa']],
    picks: 'Ivory and gold sets, and pieces that make a generous gift.',
    source: { name: 'AssamInfo: Jurun Diya', url: 'https://assaminfo.com/blogs/jurun-diya-assamese-pre-wedding-ceremony-mekhela-chador' },
  },
  {
    slug: 'naamghor', name: 'Naamghor', assamese: 'নামঘৰ', line: 'Quiet whites for prayer', cover: 'ivory-pat-stole',
    text: 'The Naamghor is the community prayer hall, where people gather to sing the naam together. The tradition began with the saint and reformer Srimanta Sankardev.',
    facts: [['When', 'Prayers and gatherings through the year'], ['Often worn', 'Mekhela Chador for women; dhoti for men, with a Gamosa around the neck']],
    picks: 'White, ivory and natural tones, with simple borders.',
    source: { name: 'AssamInfo: What is a Namghar?', url: 'https://assaminfo.com/general-knowledge-assam/414/what-is-namghar-in-assam.htm' },
  },
  {
    slug: 'raas', name: 'Raas', assamese: 'ৰাস', line: 'The full-moon festival of Majuli', cover: 'river-indigo-pat-mekhela-chador',
    text: 'Raas tells the life of Krishna through dance, music and drama. It is best known in the satras, or monasteries, of Majuli, the great river island.',
    facts: [['When', 'The full moon of Kati-Aghun, in October or November'], ['Goes well', 'Rich colours, with an Eri stole for cooler evenings']],
    picks: 'Deep evening colours, and warm Eri to wrap up in.',
    source: { name: 'Assam Tourism: Raas Mahotsav of Majuli', url: 'https://assamtourism.gov.in/blog-2.php' },
  },
  {
    slug: 'puja', name: 'Puja', assamese: 'পূজা', line: 'For Durga Puja and prayers at home', cover: 'festive-red-pat-dupatta',
    text: 'From the crowds and lights of Durga Puja in autumn to Saraswati Puja and small family prayers at home.',
    facts: [['When', 'Through the year, above all in autumn'], ['Goes well', 'A saree or Mekhela Chador in red, rose, green or ivory']],
    picks: 'Warm reds and greens in Pat, and dupattas to dress up a plain outfit.',
  },
  {
    slug: 'honour', name: 'Honour and gifting', assamese: 'সন্মান', line: 'The Gamosa, and other gifts', cover: 'bihu-gamosa',
    text: 'In Assam, offering a Gamosa is a way to honour or welcome someone. A stole or a length of silk carries the same thought.',
    facts: [['When', 'Felicitations, visits, farewells and thank-yous'], ['Often given', 'A handwoven Gamosa']],
    picks: 'Gamosa, stoles and smaller pieces that are easy to give.',
    source: { name: 'Government of India handloom documentation', url: 'https://www.handlooms.gov.in/assets/img/Weavers%20Database/Assam637322640163599080.pdf' },
  },
  {
    slug: 'everyday', name: 'Everyday', assamese: 'নিতৌ', line: 'Cotton and Eri for ordinary days', cover: 'slate-blue-eri-saree',
    text: 'Handloom is not only for festivals. Cotton breathes in warm, humid weather, and Eri is soft and warm when it turns cool.',
    facts: [['When', 'Work, travel and home'], ['Goes well', 'Cotton for warm days, Eri for cool ones']],
    picks: 'Light cotton, soft Eri and textured Oak Tasar.',
  },
];
