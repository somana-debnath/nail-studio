import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CheckoutStepper from '../components/CheckoutStepper';
import { useCart } from '../context/CartContext';

export default function CheckoutPayment() {
  const navigate = useNavigate();
  const { subtotal, clearCart } = useCart();
  const [form, setForm] = useState({ card: '', expiry: '', cvv: '' });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    navigate('/checkout/confirmation');
    clearCart();
  }

  return (
    <div className="container" style={{ padding: '40px 24px 80px', maxWidth: 560 }}>
      <CheckoutStepper current={3} />
      <h1 style={{ fontSize: '1.9rem', margin: '24px 0 8px' }}>Payment</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 24 }}>
        Total due: <strong>${subtotal.toFixed(2)} CAD</strong>
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Field label="Card number" name="card" value={form.card} onChange={handleChange} placeholder="1234 5678 9012 3456" />
        <div style={{ display: 'flex', gap: 14 }}>
          <Field label="Expiry" name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" />
          <Field label="CVV" name="cvv" value={form.cvv} onChange={handleChange} placeholder="123" />
        </div>
        <button type="submit" className="btn-primary" style={{ marginTop: 12 }}>Place order</button>
      </form>
    </div>
  );
}

function Field({ label, name, value, onChange, placeholder }) {
  return (
    <label style={{ flex: 1, fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-soft)' }}>
      {label}
      <input
        required
        type="text"
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        style={{ display: 'block', width: '100%', marginTop: 6, padding: '10px 12px', borderRadius: 8, border: '1px solid var(--line)', fontSize: '0.95rem', fontFamily: 'var(--font-body)' }}
      />
    </label>
  );
}
