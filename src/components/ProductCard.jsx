import { Link } from 'react-router-dom';
import ProductVisual from './ProductVisual';

export default function ProductCard({ product, kind }) {
  const isPolish = kind === 'polish';
  return (
    <Link
      to={`/product/${kind}/${product.id}`}
      style={{
        display: 'block',
        background: 'var(--white)',
        borderRadius: 'var(--radius)',
        padding: 14,
        boxShadow: 'var(--shadow)',
        transition: 'transform 0.15s ease',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
    >
      <ProductVisual img={product.img} hex={product.hex} />
      <div style={{ marginTop: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
          {isPolish ? (
            <>
              <span className="tag-swatch">
                <span className="dot" style={{ background: product.hex }} />
                {product.colourFamily}
              </span>
              <span className="tag">{product.finish}</span>
            </>
          ) : (
            <>
              <span className="tag">{product.category}</span>
              <span className="tag">{product.skillLevel}</span>
            </>
          )}
        </div>
        <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>{product.name}</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', margin: 0 }}>
          ${product.price.toFixed(2)} CAD
        </p>
      </div>
    </Link>
  );
}
