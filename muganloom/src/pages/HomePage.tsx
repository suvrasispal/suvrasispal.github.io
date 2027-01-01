import { asset } from '../asset.ts';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BUYING_QUESTIONS } from '../../content/guides.ts';
import { SILK_PAGES } from '../../content/silks.ts';
import { api } from '../api/index.ts';
import { CollectionTiles } from '../components/CollectionTiles.tsx';
import { Motifs } from '../components/Drawings.tsx';
import { MinusIcon, PlusIcon } from '../components/icons.tsx';
import { ProductCard } from '../components/ProductCard.tsx';
import { useLoad } from '../state/useLoad.ts';
import { useTitle } from '../state/useTitle.ts';
import { NextPages, SilkTiles } from './GuidePages.tsx';

const FEATURED = ['mc-01', 'sa-04', 'st-07', 'mc-05'];
const FILTERS = [['all', 'All'], ['wed', 'Weddings and festivals'], ['formal', 'Formal wear'], ['cool', 'Cooler days'], ['day', 'Every day']] as const;
const CRAFT = [
  ['Leaf and cocoon', 'Silkworms feed on their own host plant: Som and Soalu for Muga, mulberry for Pat, castor and kesseru for Eri.'],
  ['Reel or spin', 'Muga and Pat are reeled as one long filament. Eri is spun from shorter fibres, so it feels softer.'],
  ['Prepare the yarn', 'Yarn is dried, wound and sized, and dyed where colour is wanted. Muga’s gold is natural.'],
  ['Weave', 'Weft crosses warp by hand. Extra yarns build the borders and motifs, row by row.'],
] as const;

export function HomePage() {
  useTitle();
  const [filter, setFilter] = useState<(typeof FILTERS)[number][0]>('all');
  const [open, setOpen] = useState(0);
  const { data } = useLoad(() => api.productsByIds(FEATURED), 'featured');
  const silks = filter === 'all' ? SILK_PAGES : SILK_PAGES.filter((s) => s.occasions.includes(filter));
  return (
    <main className="home">
      <section className="hero">
        <img src={asset(`images/hero.webp`)} alt="Two handwoven cloths hanging side by side: champagne-gold Muga and ivory Pat, both with fine woven borders" width="1500" height="1500" />
        <div>
          <p lang="as" className="assamese">অসমৰ সোণালী সূতা</p>
          <h1>Handwoven silk from the looms of Assam</h1>
          <p className="soft">Golden Muga, ivory Pat and warm Eri. Learn what makes each one special, and choose with confidence.</p>
          <div className="actions"><Link className="button" to="/silks">Explore the silks</Link><Link className="button quiet" to="/collections">Collections</Link></div>
        </div>
      </section>

      <section className="page centred">
        <h2>Find the right cloth</h2>
        <div className="pills" role="group" aria-label="Show cloth for">{FILTERS.map(([id, name]) => <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{name}</button>)}</div>
        <SilkTiles pages={silks} />
      </section>

      <section className="split tint">
        <img src={asset(`images/guide/mekhela-chador.webp`)} alt="An ivory cloth and a deep red cloth with gold borders, hanging as a mekhela and chador pair" loading="lazy" />
        <div>
          <h2>The Mekhela Chador</h2>
          <p lang="as" className="assamese">মেখেলা চাদৰ</p>
          <p>Assam’s best-known traditional dress for women is a pair. The Mekhela wraps the lower body and is pleated at the waist. The Chador tucks into it, then drapes around the upper body.</p>
          <dl>
            <div><dt>In Muga</dt><dd>Golden and rich, for weddings and festivals</dd></div>
            <div><dt>In Pat</dt><dd>Smooth and fine, for formal wear</dd></div>
            <div><dt>In Eri</dt><dd>Soft and warm, for cooler days</dd></div>
            <div><dt>In cotton</dt><dd>Light and breathable, for every day</dd></div>
          </dl>
          <Link to="/garments">All the traditional garments</Link>
        </div>
      </section>

      <section className="page">
        <div className="intro"><h2>Made slowly, by many hands</h2><p className="soft">Rearers, reelers, spinners, dyers, designers and weavers all shape a single cloth before anyone wears it.</p></div>
        <img className="band" src={asset(`images/guide/loom.webp`)} alt="A loom seen close up: pale silk warp threads above, and a finished border of trees and diamonds below" loading="lazy" />
        <ol className="craft">{CRAFT.map(([t, d], i) => <li key={t}><h3>{i + 1}. {t}</h3><p className="soft">{d}</p></li>)}</ol>
        <Link to="/making">How silk is made, step by step</Link>
      </section>

      <section className="page centred ruled"><h2>The language of motifs</h2><Motifs /><Link to="/heritage">Motifs, colour and heritage</Link></section>

      <section className="split tint">
        <img src={asset(`images/guide/cotton.webp`)} alt="A white Gamosa with red woven borders of birds and diamonds" loading="lazy" className="whole" />
        <div>
          <h2>The Gamosa, and the town that weaves</h2>
          <p>The Gamosa is a rectangular cloth, often white cotton with red borders. It is given to honour people and used in Bihu dance.</p>
          <p>Much of Assam’s weaving centres on Sualkuchi, long associated with Muga, Pat and Eri. With Bamundi, it is a major cluster for reeling and weaving Muga.</p>
          <Link to="/garments#gamosa">More about the Gamosa</Link>
          <Link to="/heritage#sualkuchi">More about Sualkuchi</Link>
        </div>
      </section>

      <section className="page buying">
        <div><h2>Buy with confidence</h2>
          <p className="soft">Phrases such as “Assam silk”, “silk blend” or “Muga look” do not tell you what the cloth is. These questions will.</p>
          <p className="soft">Muga Silk of Assam and Eri Silk are registered Geographical Indications. Still ask for the seller’s own documents.</p>
          <Link to="/buying-guide">Read the buying guide</Link>
        </div>
        <div className="questions">
          {BUYING_QUESTIONS.map(([q, a], i) => (
            <div key={q}><h3><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}{open === i ? <MinusIcon /> : <PlusIcon />}</button></h3>{open === i && <p className="soft">{a}</p>}</div>
          ))}
        </div>
      </section>

      <section className="tint"><div className="page">
        <div className="more-head"><h2>Collections for every occasion</h2><Link to="/collections">See all collections</Link></div>
        <CollectionTiles />
        <h3 className="sub">A few to start with</h3>
        <div className="grid four">{data?.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </div></section>
      <div className="page"><NextPages /></div>
    </main>
  );
}
