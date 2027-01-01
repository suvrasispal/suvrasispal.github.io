import { asset } from '../asset.ts';
// Small explanatory drawings for the guide pages.
import { MUGA_CROPS } from '../../content/silks.ts';
const MAROON = '#741a2b', GOLD = '#c39a4e', INK = '#1e1a18';

const STAGES = [
  { name: 'Egg', text: 'The female moth lays eggs', art: <g>{[[34, 62], [48, 54], [62, 60], [44, 70], [58, 74], [72, 70], [52, 86], [68, 84]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="7" ry="5.500" />)}<path d="M18 96C30 40 78 26 104 34 104 66 74 104 18 96Zc20-16 44-34 70-46" opacity=".55" /></g> },
  { name: 'Larva', text: 'It feeds, grows and makes silk', art: <g><path d="M22 78c0-14 12-16 18-10s10-12 20-10 8 14 16 12 8-14 18-12 12 14 6 22-14 8-20 6-12 2-20 2-10-4-18-2-20 6-20-8Z" /><path d="M42 68v18M58 60v26M74 70v17M90 60v26" opacity=".6" /><circle cx="97" cy="68" r="1.800" fill={INK} /></g> },
  { name: 'Pupa', text: 'It rests inside the cocoon', art: <g><ellipse cx="60" cy="68" rx="38" ry="23" transform="rotate(-14 60 68)" /><path d="M26 74c18-20 46-28 68-20M28 82c20-16 46-24 68-18M36 88c18-10 38-16 58-14M34 62c14-10 32-15 46-15" opacity=".55" /></g> },
  { name: 'Moth', text: 'An adult emerges', art: <g><path d="M60 58C44 34 18 34 14 44s10 28 40 26c-16 6-22 18-14 24s18-6 20-18c2 12 12 24 20 18s2-18-14-24c30 2 44-16 40-26S76 34 60 58Z" /><path d="M60 54v30M57 54c-3-8-8-12-13-13M63 54c3-8 8-12 13-13" /><circle cx="33" cy="54" r="4.500" opacity=".6" /><circle cx="87" cy="54" r="4.500" opacity=".6" /></g> },
];

export const LifeCycle = () => (
  <ol className="stages">
    {STAGES.map((s) => (
      <li key={s.name}><svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke={MAROON} strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round">{s.art}</svg><strong>{s.name}</strong><span className="soft">{s.text}</span></li>
    ))}
  </ol>
);

const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];

export const Seasons = () => (
  <div className="seasons">
    <div className="season months" aria-hidden="true"><span /><div>{MONTHS.map((m) => <span key={m}><b>{m[0]}</b>{m.slice(1)}</span>)}</div></div>
    {MUGA_CROPS.map((c) => {
      const right = c.from > 8;
      return (
        <div className="season" key={c.name}>
          <p><strong>{c.name}</strong><span className="soft">{c.when}</span></p>
          <div>
            <i data-role={c.role} style={{ gridColumn: `${c.from} / ${c.to + 1}` }} />
            <span style={right ? { gridColumn: `1 / ${c.to + 1}`, textAlign: 'right' } : { gridColumn: `${c.from} / -1` }}>{c.role}</span>
          </div>
        </div>
      );
    })}
  </div>
);

export const ReeledSpun = () => (
  <div className="two">
    <figure>
      <svg viewBox="0 0 400 60" role="img" aria-label="Unbroken threads running side by side"><path d="M0 24C70 14 130 34 200 24S330 14 400 24M0 30C70 20 130 40 200 30S330 20 400 30M0 36C70 26 130 46 200 36S330 26 400 36" fill="none" stroke={GOLD} strokeWidth="2.500" /></svg>
      <figcaption><strong>Reeled: Muga and Pat</strong>One continuous filament from each cocoon, several drawn off together.</figcaption>
    </figure>
    <figure>
      <svg viewBox="0 0 400 60" role="img" aria-label="Many short fibres overlapping"><path d="M0 32 58 22M30 24l62 14M70 36l64-14M108 22l62 14M146 38l66-14M186 22l64 16M226 36l64-14M264 24l62 14M302 38l60-16M340 22l60 14M16 40l60-10M94 30l58 12M170 30l62 14M248 30l58 12M322 30l62 12" fill="none" stroke="#8b6b46" strokeWidth="2.500" strokeLinecap="round" /></svg>
      <figcaption><strong>Spun: Eri</strong>Shorter fibres from open cocoons, twisted together into yarn.</figcaption>
    </figure>
  </div>
);

export function Weave() {
  const warp = Array.from({ length: 9 }, (_, i) => 60 + i * 34);
  const weft = Array.from({ length: 5 }, (_, i) => 56 + i * 34);
  return (
    <figure className="weave">
    <svg viewBox="36 10 320 230" role="img" aria-label="A plain weave. Warp threads run from top to bottom. The weft passes over one and under the next.">
      {weft.map((y) => <rect key={y} x="40" y={y} width="312" height="18" rx="4" fill={MAROON} />)}
      {warp.map((x, i) => <g key={x} fill="#d9bf8d" stroke="#fff" strokeWidth="2"><rect x={x} y="16" width="18" height={36} rx="3" />{weft.map((y, j) => (i + j) % 2 === 0 ? <rect key={y} x={x} y={y - 9} width="18" height="36" rx="3" /> : <rect key={y} x={x} y={y + 19} width="18" height="14" rx="3" />)}<rect x={x} y="210" width="18" height="24" rx="3" /></g>)}
    </svg>
    <figcaption><span><i style={{ background: '#d9bf8d' }} />Warp, running lengthwise</span><span><i style={{ background: MAROON }} />Weft, running across</span></figcaption>
    </figure>
  );
}

const MOTIFS = [['tree', 'Plant', 'Trees, leaves and vines'], ['flower', 'Floral', 'Small repeated flowers'], ['diamond', 'Geometric', 'Diamonds and borders'], ['bird', 'Bird and animal', 'Forms from local life']] as const;
export const Motifs = () => (
  <div className="motifs">{MOTIFS.map(([file, name, text]) => <figure key={file}><img src={asset(`images/guide/motif-${file}.svg`)} alt={`Woven ${file} motif`} width="116" height="104" /><figcaption><strong>{name}</strong>{text}</figcaption></figure>)}</div>
);
