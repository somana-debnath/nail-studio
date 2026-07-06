import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Navbar() {
  const { count } = useCart();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  function handleSearch(e) {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <header style={{ background: 'var(--white)', borderBottom: '1px solid var(--line)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '16px 24px', flexWrap: 'wrap' }}>
        <Link to="/" style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
          The Nail Studio
        </Link>

        <form onSubmit={handleSearch} style={{ flex: 1, minWidth: 180, position: 'relative' }}>
          <Search size={16} color="var(--ink-soft)" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search gel polish, tips, tools…"
            style={{
              width: '100%',
              padding: '10px 14px 10px 38px',
              borderRadius: 999,
              border: '1px solid var(--line)',
              background: 'var(--bg)',
              fontSize: '0.9rem',
              fontFamily: 'var(--font-body)',
            }}
          />
        </form>

        <nav style={{ display: 'flex', gap: 20, alignItems: 'center', fontSize: '0.92rem', fontWeight: 600 }}>
          <Link to="/shop">Shop Tools</Link>
          <Link to="/gel-polish">Shop Gel Polishes</Link>
          <Link to="/beginner-guide">Beginner Guide</Link>
          <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ShoppingBag size={20} />
            {count > 0 && (
              <span style={{
                background: 'var(--accent)', color: 'white', fontSize: '0.72rem',
                borderRadius: '50%', width: 18, height: 18, display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontWeight: 700,
              }}>{count}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
