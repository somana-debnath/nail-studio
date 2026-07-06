import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { tools, polishes, bestSellers } from '../data/products';

export default function Home() {
  const bestSellerProducts = bestSellers.map((id) => {
    const found = tools.find((t) => t.id === id) || polishes.find((p) => p.id === id);
    return { product: found, kind: found.colourFamily ? 'polish' : 'tool' };
  });

  return (
    <div>
      <section style={{ background: 'linear-gradient(180deg, var(--bg-alt), var(--bg))', padding: '64px 0 56px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 48, alignItems: 'center' }}>
          <div>
            <span className="tag" style={{ marginBottom: 16 }}>First kit's on us, 15% off this week only</span>
            <h1 style={{ fontSize: '2.8rem', maxWidth: 480 }}>Salon-quality gel-x, done at your kitchen table.</h1>
            <p style={{ fontSize: '1.05rem', color: 'var(--ink-soft)', maxWidth: 440, marginBottom: 28 }}>
              Everything you need for a full set at home: tips, tools, and colour, picked out
              by people who do this every week too.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <Link to="/shop" className="btn-primary">Shop All</Link>
              <Link to="/beginner-guide" className="btn-secondary">New here? Start here</Link>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {['#9C3D53', '#E0793C', '#3E5C76', '#7D8C6A'].map((c, i) => (
              <div key={i} style={{
                aspectRatio: '1', borderRadius: 20, background: c,
                transform: i % 2 ? 'translateY(20px)' : 'none',
              }} />
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: '56px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24 }}>
          <h2 style={{ fontSize: '1.7rem' }}>Best sellers</h2>
          <Link to="/shop" style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '0.9rem' }}>See everything →</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 20 }}>
          {bestSellerProducts.map(({ product, kind }) => (
            <ProductCard key={product.id} product={product} kind={kind} />
          ))}
        </div>
      </section>

      <section style={{ background: 'var(--bg-alt)', padding: '48px 0' }}>
        <div className="container" style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 240 }}>
            <h3 style={{ fontSize: '1.3rem' }}>Not sure where to start?</h3>
            <p style={{ color: 'var(--ink-soft)', maxWidth: 380 }}>
              Our beginner guide walks through exactly what to buy first and how to use it,
              no guesswork, no overbuying.
            </p>
            <Link to="/beginner-guide" style={{ fontWeight: 700, color: 'var(--accent)' }}>Read the guide →</Link>
          </div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <h3 style={{ fontSize: '1.3rem' }}>Find your colour</h3>
            <p style={{ color: 'var(--ink-soft)', maxWidth: 380 }}>
              Filter by colour family and finish to narrow down our full gel polish shelf in a couple of clicks.
            </p>
            <Link to="/gel-polish" style={{ fontWeight: 700, color: 'var(--accent)' }}>Browse gel polish →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
