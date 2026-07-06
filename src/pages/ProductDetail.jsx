import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { tools, polishes } from '../data/products';
import ProductVisual from '../components/ProductVisual';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { kind, id } = useParams();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const product = kind === 'polish'
    ? polishes.find((p) => p.id === id)
    : tools.find((t) => t.id === id);

  if (!product) return <div className="container" style={{ padding: 40 }}>Product not found.</div>;

  function handleAdd() {
    addItem({ id: product.id, name: product.name, price: product.price, hex: product.hex });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <Link to={kind === 'polish' ? '/gel-polish' : '/shop'} style={{ fontSize: '0.85rem', color: 'var(--ink-soft)' }}>
        ← Back
      </Link>
      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 48, marginTop: 20 }}>
        <div style={{ maxWidth: 380 }}>
          <ProductVisual img={product.img} hex={product.hex} />
        </div>
        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            {kind === 'polish' ? (
              <>
                <span className="tag-swatch"><span className="dot" style={{ background: product.hex }} />{product.colourFamily}</span>
                <span className="tag">{product.finish}</span>
              </>
            ) : (
              <>
                <span className="tag">{product.category}</span>
                <span className="tag">{product.skillLevel}</span>
              </>
            )}
          </div>
          <h1 style={{ fontSize: '2rem' }}>{product.name}</h1>
          <p style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)', marginBottom: 20 }}>
            ${product.price.toFixed(2)} CAD
          </p>
          <p style={{ color: 'var(--ink-soft)', fontSize: '1rem', lineHeight: 1.6, marginBottom: 28, maxWidth: 480 }}>
            {product.blurb}
          </p>
          <button onClick={handleAdd} className="btn-primary" style={{ fontSize: '1rem' }}>
            {added ? 'Added to cart ✓' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
