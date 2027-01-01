// SAMPLE CATALOGUE. Names, prices, sizes and stock are placeholders for real stock.
// The server copies this into the database. The browser never imports it, except in preview builds.
import type { CategorySlug, Garment, Occasion, Product, Silk, Style } from '../shared/types.ts';

const MC = 'Mekhela about 2.7 m, Chador about 2.8 m';
const SAREE = '5.5 m, blouse piece not included';

type Row = [slug: string, name: string, silk: Silk, styles: Style[], occasions: Occasion[], price: number, stock: number, colour: string, motif: string, size: string, description: string];

const rows: Record<CategorySlug, Row[]> = {
  'mekhela-chador': [
    ['golden-grove-muga-mekhela-chador', 'Golden Grove Muga', 'muga', [], ['bridal', 'juron', 'bihu'], 42500, 2, 'Natural gold with maroon', 'Trees, diamonds and flowers', MC, 'Muga in its own natural gold, with a deep border of trees and diamonds. A piece for weddings and the days a family remembers.'],
    ['ivory-blossom-pat-mekhela-chador', 'Ivory Blossom Pat', 'pat', [], ['juron', 'bridal', 'naamghor'], 18900, 4, 'Ivory with gold', 'Small flowers', MC, 'Smooth ivory Pat scattered with small gold flowers. The border picks up a thread of maroon.'],
    ['crimson-vow-pat-mekhela-chador', 'Crimson Vow Pat', 'pat', [], ['bridal', 'puja'], 24500, 3, 'Wine and ivory', 'Trees, diamonds and flowers', MC, 'A wine Mekhela under an ivory Chador, tied together by matching gold borders.'],
    ['bihu-morning-pat-mekhela-chador', 'Bihu Morning Pat', 'pat', [], ['bihu', 'naamghor', 'puja'], 14800, 6, 'Ivory with red', 'Birds and diamonds', MC, 'The red and white of Bihu, with a row of small birds along the hem.'],
    ['river-indigo-pat-mekhela-chador', 'River Indigo Pat', 'pat', [], ['raas', 'puja'], 16200, 5, 'Indigo with cream', 'Flowers and diamonds', MC, 'Deep indigo Pat with a pale woven border. Dressy, and easy to wear in the evening.'],
    ['winter-courtyard-eri-mekhela-chador', 'Winter Courtyard Eri', 'eri', [], ['naamghor', 'everyday', 'raas'], 9400, 7, 'Oatmeal with brown', 'Diamonds and zigzags', MC, 'Soft, warm Eri with a quiet matte finish, for cooler days and long wear.'],
    ['forest-pat-ready-to-wear-mekhela-chador', 'Forest Pat, ready to wear', 'pat', ['ready-to-wear'], ['bihu', 'puja'], 15900, 4, 'Forest green and ivory', 'Trees, diamonds and flowers', 'Stitched Mekhela, waist 28 to 38 in, adjustable', 'The Mekhela comes stitched with its pleats set, so you only drape the Chador.'],
    ['heirloom-muga-ready-to-wear-mekhela-chador', 'Heirloom Muga, ready to wear', 'muga', ['ready-to-wear'], ['bridal', 'juron'], 36800, 1, 'Natural gold and ivory', 'Flowers', 'Stitched Mekhela, waist 28 to 38 in, adjustable', 'A stitched Muga Mekhela with an ivory Chador. The look of a full drape, ready in minutes.'],
    ['everyday-cotton-mekhela-chador', 'Everyday Cotton', 'cotton', [], ['naamghor', 'everyday', 'bihu'], 3200, 9, 'White with red', 'Birds and diamonds', MC, 'Light, breathable cotton in white and red, for warm days and ordinary ones.'],
  ],
  sarees: [
    ['sunlit-diamond-muga-saree', 'Sunlit Diamond Muga', 'muga', [], ['bridal', 'juron'], 38900, 2, 'Natural gold with maroon', 'Diamonds and trees', SAREE, 'A Muga saree with two rows of border: diamonds at the hem, trees above.'],
    ['maroon-pallu-muga-saree', 'Muga with wine pallu', 'muga', [], ['bridal'], 46000, 1, 'Natural gold and wine', 'Trees, diamonds and flowers', SAREE, 'Natural gold through the body, turning to deep wine at the pallu.'],
    ['rosewood-pat-saree', 'Rosewood Pat', 'pat', [], ['puja', 'bihu'], 15600, 5, 'Rose with cream', 'Trees, diamonds and flowers', SAREE, 'Dusty rose Pat with cream motifs. Bright enough for a festival, soft enough for lunch after.'],
    ['moonlight-pat-saree', 'Moonlight Pat', 'pat', [], ['juron', 'naamghor', 'raas'], 17400, 3, 'Pearl with silver grey', 'Trees, diamonds and flowers', SAREE, 'Pearl-white Pat worked in silver grey, for evenings and receptions.'],
    ['bottle-green-pat-saree', 'Bottle Green Pat', 'pat', [], ['puja', 'raas'], 16800, 4, 'Bottle green with gold', 'Trees, diamonds and flowers', SAREE, 'A rich green ground with gold flowers and a full woven border.'],
    ['oatmeal-eri-saree', 'Oatmeal Eri', 'eri', [], ['everyday', 'naamghor'], 8900, 8, 'Oatmeal with brown', 'Diamonds', SAREE, 'Natural-toned Eri with a single band of diamonds. Warm, soft and simple.'],
    ['slate-blue-eri-saree', 'Slate Blue Eri', 'eri', [], ['everyday', 'raas'], 9600, 6, 'Slate blue with cream', 'Trees', SAREE, 'A calm blue-grey Eri with cream trees at the pallu. Good for work and for travel.'],
    ['wine-ready-pleated-pat-saree', 'Wine Pat, ready pleated', 'pat', ['ready-to-wear'], ['bridal', 'puja'], 19800, 3, 'Wine with gold', 'Trees, diamonds and flowers', 'Pre-pleated, waist 28 to 38 in, adjustable', 'Pleats are stitched in place. Fasten at the waist and arrange the pallu.'],
  ],
  stoles: [
    ['natural-eri-stole', 'Natural Eri Stole', 'eri', [], ['everyday', 'naamghor', 'honour', 'raas'], 2400, 10, 'Oatmeal with brown', 'Zigzags', '200 × 70 cm', 'The everyday Eri stole: warm, light on the shoulder, and softer with each wear.'],
    ['indigo-eri-stole', 'Indigo Eri Stole', 'eri', [], ['raas', 'everyday', 'honour'], 2800, 10, 'Indigo with cream', 'Diamonds', '200 × 70 cm', 'Indigo Eri with a band of cream diamonds at each end.'],
    ['madder-eri-stole', 'Madder Eri Stole', 'eri', [], ['bihu', 'everyday', 'honour'], 2800, 9, 'Madder red with cream', 'Trees', '200 × 70 cm', 'Earthy red Eri finished with a row of woven trees.'],
    ['golden-muga-stole', 'Golden Muga Stole', 'muga', [], ['honour', 'juron', 'bihu'], 7900, 5, 'Natural gold with maroon', 'Flowers', '200 × 70 cm', 'A first piece of Muga, or a gift for someone who will know what it is.'],
    ['ivory-pat-stole', 'Ivory Pat Stole', 'pat', [], ['naamghor', 'honour'], 3600, 8, 'Ivory with gold', 'Trees and flowers', '200 × 70 cm', 'Fine ivory Pat with a slim gold border. It goes with everything.'],
    ['grove-muga-dupatta', 'Grove Muga Dupatta', 'muga', [], ['bridal', 'bihu'], 9800, 3, 'Natural gold with maroon', 'Trees, diamonds and flowers', '250 × 90 cm', 'A full-width Muga dupatta that turns a plain outfit into a wedding one.'],
    ['festive-red-pat-dupatta', 'Festive Red Pat Dupatta', 'pat', [], ['bihu', 'puja', 'bridal'], 4900, 7, 'Red with pale gold', 'Trees, diamonds and flowers', '250 × 90 cm', 'Bright red Pat with pale gold borders, made for Bihu evenings.'],
    ['olive-eri-dupatta', 'Olive Eri Dupatta', 'eri', [], ['everyday', 'raas'], 3400, 8, 'Olive with cream', 'Diamonds', '250 × 90 cm', 'A soft olive Eri dupatta for kurtas and cooler mornings.'],
    ['bihu-gamosa', 'Bihu Gamosa', 'cotton', [], ['bihu', 'naamghor', 'honour', 'juron'], 650, 10, 'White with red', 'Birds and diamonds', '150 × 70 cm', 'White cotton with red woven borders. Given to honour someone, and worn in Bihu dance.'],
    ['hill-tasar-stole', 'Hill Tasar Stole', 'tasar', [], ['everyday', 'honour'], 3100, 6, 'Earth brown', 'Zigzags', '200 × 70 cm', 'Oak Tasar with its own earthy colour and texture, and fine zigzags at each end.'],
  ],
  fabrics: [
    ['plain-muga-fabric', 'Plain Muga', 'muga', [], ['bridal', 'juron'], 4200, 18, 'Natural gold', 'Plain', '1 m wide, sold by the metre', 'Plain woven Muga that lets the natural gold do the work. For blouses, jackets and trims.'],
    ['flowered-muga-fabric', 'Flowered Muga', 'muga', [], ['bridal', 'bihu'], 5600, 12, 'Deep gold with brown', 'Small flowers', '1 m wide, sold by the metre', 'Muga with small flowers set across the whole width.'],
    ['ivory-pat-fabric', 'Ivory Pat', 'pat', [], ['naamghor', 'juron', 'bridal'], 1900, 25, 'Ivory', 'Plain', '1 m wide, sold by the metre', 'Smooth ivory Pat with a bright lustre. Ready to tailor as it is, or to dye.'],
    ['maroon-flowered-pat-fabric', 'Maroon Flowered Pat', 'pat', [], ['puja', 'bridal'], 2600, 16, 'Maroon with gold', 'Small flowers', '1 m wide, sold by the metre', 'Maroon Pat with gold flowers. A favourite for blouses.'],
    ['natural-eri-fabric', 'Natural Eri', 'eri', [], ['everyday'], 1350, 30, 'Oatmeal', 'Plain', '1 m wide, sold by the metre', 'Matte, textured Eri for jackets, shirts and home sewing.'],
    ['charcoal-zigzag-eri-fabric', 'Charcoal Zigzag Eri', 'eri', [], ['everyday', 'raas'], 1500, 20, 'Charcoal with stone', 'Zigzags', '1 m wide, sold by the metre', 'Charcoal Eri with fine woven zigzags. Tailors well into waistcoats and coats.'],
    ['natural-tasar-fabric', 'Natural Oak Tasar', 'tasar', [], ['everyday'], 1700, 14, 'Earth brown', 'Plain', '1 m wide, sold by the metre', 'Plain Oak Tasar with visible texture, for jackets and shawls.'],
    ['red-border-cotton-fabric', 'Red Border Cotton', 'cotton', [], ['bihu', 'everyday', 'naamghor'], 480, 30, 'White with red', 'Diamonds', '1 m wide, sold by the metre', 'White handloom cotton with a red diamond border.'],
  ],
};

const garmentOf = (category: CategorySlug, slug: string): Garment =>
  category === 'mekhela-chador' ? 'mekhela-chador' : category === 'sarees' ? 'saree' : category === 'fabrics' ? 'fabric' : slug.endsWith('dupatta') ? 'dupatta' : slug.endsWith('gamosa') ? 'gamosa' : 'stole';

const prefix: Record<CategorySlug, string> = { 'mekhela-chador': 'mc', sarees: 'sa', stoles: 'st', fabrics: 'fa' };

export const seedProducts: Product[] = (Object.keys(rows) as CategorySlug[]).flatMap((category) =>
  rows[category].map(([slug, name, silk, styles, occasions, price, stock, colour, motif, size, description], i) => ({
    id: `${prefix[category]}-${String(i + 1).padStart(2, '0')}`,
    slug, name, category, silk, styles, occasions, price, stock, colour, motif, size, description,
    garment: garmentOf(category, slug),
    unit: category === 'fabrics' ? ('metre' as const) : ('piece' as const),
  })),
);
