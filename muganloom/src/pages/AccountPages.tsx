import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthForm, type AuthMode } from '../components/AuthForm.tsx';
import { ProductCard } from '../components/ProductCard.tsx';
import { messageOf } from '../api/index.ts';
import { useShop } from '../state/shop.tsx';
import { useTitle } from '../state/useTitle.ts';

/** Only pages of this shop are allowed as the place to go after signing in. */
const safeNext = (next: string | null) => (next && /^\/(?![/\\])/.test(next) ? next : '/account');

export function AuthPage({ mode }: { mode: AuthMode }) {
  const { user } = useShop();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const joining = mode === 'register';
  useTitle(joining ? 'Create an account' : 'Sign in');
  if (user) return <Navigate to={safeNext(params.get('next'))} replace />;
  return (
    <main className="page narrow">
      <h1>{joining ? 'Create an account' : 'Sign in'}</h1>
      <p className="soft">{joining ? 'Keep your saved pieces and your bag in one place, on any device.' : 'See your saved pieces and pick up your bag where you left it.'}</p>
      <AuthForm key={mode} mode={mode} onMode={(m) => navigate(`/${m}?${params}`, { replace: true })} />
    </main>
  );
}

function SavedGrid() {
  const { savedProducts } = useShop();
  if (!savedProducts.length)
    return <div className="empty"><p>Nothing saved yet. Tap the heart on any piece to keep it here.</p><Link className="button" to="/collections">See the collections</Link></div>;
  return <div className="grid four">{savedProducts.map((p) => <ProductCard key={p.id} product={p} />)}</div>;
}

export function SavedPage() {
  const { user, saved } = useShop();
  useTitle('Saved for later');
  if (user === undefined) return <main className="page" aria-busy="true" />;
  if (!user) return <Navigate to="/login?next=/saved" replace />;
  return <main className="page"><h1>Saved for later{saved.length > 0 && ` (${saved.length})`}</h1><SavedGrid /></main>;
}

export function AccountPage() {
  const { user, logout, say, saved, count, setCartOpen } = useShop();
  useTitle('Your account');
  if (user === undefined) return <main className="page" aria-busy="true" />;
  if (!user) return <Navigate to="/login" replace />;
  const since = new Date(user.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <main className="page">
      <h1>Hello, {user.name.split(' ')[0]}</h1>
      <div className="account">
        <dl>
          <div><dt>Name</dt><dd>{user.name}</dd></div>
          <div><dt>Email</dt><dd>{user.email}</dd></div>
          <div><dt>Member since</dt><dd>{since}</dd></div>
          <div><dt>In your bag</dt><dd>{count} {count > 0 && <button type="button" className="link" onClick={() => setCartOpen(true)}>Open bag</button>}</dd></div>
        </dl>
        <button type="button" className="button quiet" onClick={() => logout().catch((e) => say(messageOf(e)))}>Sign out</button>
      </div>
      <section className="more"><h2>Saved for later{saved.length > 0 && ` (${saved.length})`}</h2><SavedGrid /></section>
    </main>
  );
}
