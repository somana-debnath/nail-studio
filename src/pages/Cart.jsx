import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CheckoutStepper from '../components/CheckoutStepper';
import ProductVisual from '../components/ProductVisual';

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const navigate = useNavigate();

  return (
    <div className="container" style={{ padding: '40px 24px 80px', maxWidth: 800 }}>
      <CheckoutStepper current={1} />
      <h1 style={{ fontSize: '1.9rem', margin: '24px 0 24px' }}>Your cart</h1>

      {items.length === 0 ? (
        <div>
          <p style={{ color: 'var(--ink-soft)' }}>Your cart is empty.</p>
          <Link to="/shop" className="btn-primary" style={{ display: 'inline-block', marginTop: 12 }}>Start shopping</Link>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {items.map((item) => (
              <div key={item.id} style={{ display: 'flex', gap: 16, alignItems: 'center', background: 'var(--white)', padding: 14, borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)' }}>
                <div style={{ width: 64 }}><ProductVisual img={item.img} hex={item.hex} /></div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, margin: 0 }}>{item.name}</p>
                  <p style={{ margin: '4px 0', color: 'var(--ink-soft)', fontSize: '0.9rem' }}>${item.price.toFixed(2)} CAD</p>
                </div>
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={(e) => updateQty(item.id, parseInt(e.target.value) || 1)}
                  style={{ width: 56, padding: 8, borderRadius: 8, border: '1px solid var(--line)', textAlign: 'center' }}
                />
                <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: 700, fontSize: '0.85rem' }}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 28, fontSize: '1.15rem', fontWeight: 700 }}>
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)} CAD</span>
          </div>

          <button onClick={() => navigate('/checkout/details')} className="btn-primary" style={{ width: '100%', marginTop: 24, fontSize: '1rem' }}>
            Continue to details
          </button>
        </>
      )}
    </div>
  );
}
