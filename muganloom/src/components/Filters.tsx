import { useEffect, useState, type FormEvent } from 'react';
import { OCCASIONS, PRICE_TIERS, SILKS, STYLES } from '../../shared/catalog.ts';
import type { Facets, ProductQuery } from '../../shared/types.ts';

type ListKey = 'silk' | 'style' | 'occasion';

export const filterCount = (q: ProductQuery) => q.garment.length + q.silk.length + q.style.length + q.occasion.length + (q.min !== undefined || q.max !== undefined ? 1 : 0);

export function Filters({ query, facets, onChange, inCollection }: { query: ProductQuery; facets?: Facets; onChange(next: ProductQuery): void; inCollection: boolean }) {
  const options = <T extends string>(key: ListKey, all: { id: T; name: string }[]) =>
    all.map(({ id, name }) => {
      const picked = query[key] as string[];
      const on = picked.includes(id);
      const n = (facets?.[key] as Record<string, number> | undefined)?.[id];
      return (
        <label key={id} className="check">
          <input type="checkbox" checked={on} disabled={!on && n === 0} onChange={() => onChange({ ...query, [key]: on ? picked.filter((x) => x !== id) : [...picked, id] })} />
          {name}
          {n !== undefined && <span className="soft count" aria-label={`${n} pieces`}>{n}</span>}
        </label>
      );
    });

  return (
    <div className="filters">
      <fieldset>
        <legend>Silk or cotton</legend>
        {options('silk', SILKS)}
        <hr />
        {options('style', STYLES)}
      </fieldset>
      <fieldset>
        <legend>Price</legend>
        {PRICE_TIERS.map((t) => {
          const on = query.min === t.min && query.max === t.max;
          return (
            <label key={t.name} className="check">
              <input type="checkbox" checked={on} onChange={() => onChange({ ...query, min: on ? undefined : t.min, max: on ? undefined : t.max })} />
              {t.name}
            </label>
          );
        })}
        <PriceRange query={query} onChange={onChange} />
      </fieldset>
      {!inCollection && (
        <fieldset>
          <legend>Occasion or tradition</legend>
          {options('occasion', OCCASIONS)}
        </fieldset>
      )}
    </div>
  );
}

function PriceRange({ query, onChange }: { query: ProductQuery; onChange(next: ProductQuery): void }) {
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  useEffect(() => {
    setMin(query.min?.toString() ?? '');
    setMax(query.max?.toString() ?? '');
  }, [query.min, query.max]);
  const read = (text: string) => (text ? Number(text) : undefined);
  const apply = (e: FormEvent) => {
    e.preventDefault();
    let [low, high] = [read(min), read(max)];
    if (low !== undefined && high !== undefined && low > high) [low, high] = [high, low];
    onChange({ ...query, min: low, max: high });
  };
  const input = (label: string, value: string, set: (v: string) => void) => (
    <label>{label}<input inputMode="numeric" value={value} placeholder="₹" maxLength={8} onChange={(e) => set(e.target.value.replace(/\D/g, ''))} /></label>
  );
  return (
    <form className="range" onSubmit={apply}>
      {input('From', min, setMin)}
      {input('To', max, setMax)}
      <button type="submit" className="button quiet">Set</button>
    </form>
  );
}
