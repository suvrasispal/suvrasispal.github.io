import { Link } from 'react-router-dom';
import { COLLECTIONS } from '../../content/collections.ts';
import { asset } from '../asset.ts';

export const CollectionTiles = ({ except }: { except?: string }) => (
  <div className="collections">
    {COLLECTIONS.filter((c) => c.slug !== except).map((c) => (
      <Link key={c.slug} to={`/collections/${c.slug}`}>
        <img src={asset(`images/products/${c.cover}.webp`)} alt="" width="800" height="1022" loading="lazy" />
        <h3>{c.name} <span lang="as">{c.assamese}</span></h3>
        <p className="soft">{c.line}</p>
      </Link>
    ))}
  </div>
);
