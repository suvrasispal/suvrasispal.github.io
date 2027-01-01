import { Link } from 'react-router-dom';
import { useTitle } from '../state/useTitle.ts';

export function NotFound({ what = 'page' }: { what?: string }) {
  useTitle('Not found');
  return <main className="page empty"><h1>We can’t find that {what}</h1><p>It may have moved. Try the menu, or start again from the home page.</p><Link className="button" to="/collections">See the collections</Link></main>;
}
