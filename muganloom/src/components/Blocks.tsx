import { asset } from '../asset.ts';
import type { Block } from '../../content/types.ts';
import { LifeCycle, Motifs, ReeledSpun, Seasons, Weave } from './Drawings.tsx';

const DRAWINGS = { 'life-cycle': LifeCycle, seasons: Seasons, 'reeled-spun': ReeledSpun, weave: Weave, motifs: Motifs };
const LATIN = /(Antheraea assamensis|Bombyx mori|Samia ricini|Gossypium)/;
/** Scientific names are set in italics. */
const text = (value: string) => value.split(LATIN).map((part, i) => (LATIN.test(part) ? <em key={i}>{part}</em> : part));

function Draw({ block }: { block: Block }) {
  switch (block.kind) {
    case 'text':
      return <p>{text(block.text)}</p>;
    case 'list':
      return <>{block.title && <h3>{block.title}</h3>}<ul className="plain">{block.items.map((i) => <li key={i}>{i}</li>)}</ul></>;
    case 'terms':
      return <>{block.title && <h3>{block.title}</h3>}<dl className="terms">{block.items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{text(d)}</dd></div>)}</dl></>;
    case 'steps':
      return <>{block.title && <h3>{block.title}</h3>}<ol className="steps" start={block.start}>{block.items.map(([t, d], i) => <li key={t}><span aria-hidden="true">{(block.start ?? 1) + i}</span><p><strong>{t}</strong>{d}</p></li>)}</ol></>;
    case 'chain':
      return <>{block.title && <h3>{block.title}</h3>}<ol className="chain">{block.items.map((i) => <li key={i}>{i}</li>)}</ol></>;
    case 'table':
      return (
        <>
        {block.head.length > 3 && <p className="swipe soft">Swipe the table to see every column.</p>}
        <div className={block.head.length > 3 ? 'table wide' : 'table'} tabIndex={block.head.length > 3 ? 0 : undefined} role={block.head.length > 3 ? 'region' : undefined} aria-label={block.head.length > 3 ? 'Comparison table, scrolls sideways' : undefined}>
          <table>
            <thead><tr>{block.head.map((h, i) => (h ? <th key={h} scope="col">{h}</th> : <td key={i} />))}</tr></thead>
            <tbody>{block.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i ? <td key={i}>{text(c)}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody>
          </table>
        </div>
        </>
      );
    case 'note':
      return <aside className="callout"><h3>{block.title}</h3><p>{block.text}</p></aside>;
    case 'image':
      return <img className="band" src={asset(`images/guide/${block.src}.webp`)} alt={block.alt} loading="lazy" />;
    case 'drawing': {
      const Drawing = DRAWINGS[block.name];
      return <Drawing />;
    }
  }
}

export const Blocks = ({ blocks }: { blocks: Block[] }) => <>{blocks.map((b, i) => <Draw key={i} block={b} />)}</>;
