import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CheckoutStepper from '../components/CheckoutStepper';
import { useCart } from '../context/CartContext';

export default function CheckoutDetails() {
  const navigate = useNavigate();
  const { items } = useCart();
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', postal: '' });

  if (items.length === 0) {
    navigate('/shop');
    return null;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    navigate('/checkout/payment');
  }

  return (
    <div className="container" style={{ padding: '40px 24px 80px', maxWidth: 560 }}>
      <CheckoutStepper current={2} />
      <h1 style={{ fontSize: '1.9rem', margin: '24px 0 8px' }}>Your details</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 24 }}>Just enough to get your kit shipped out.</p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Field label="Full name" name="name" value={form.name} onChange={handleChange} />
        <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
        <Field label="Address" name="address" value={form.address} onChange={handleChange} />
        <div style={{ display: 'flex', gap: 14 }}>
          <Field label="City" name="city" value={form.city} onChange={handleChange} />
          <Field label="Postal code" name="postal" value={form.postal} onChange={handleChange} />
        </div>
        <button type="submit" className="btn-primary" style={{ marginTop: 12 }}>Continue to payment</button>
      </form>
    </div>
  );
}

function Field({ label, name, type = 'text', value, onChange }) {
  return (
    <label style={{ flex: 1, fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-soft)' }}>
      {label}
      <input
        required
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        style={{ display: 'block', width: '100%', marginTop: 6, padding: '10px 12px', borderRadius: 8, border: '1px solid var(--line)', fontSize: '0.95rem', fontFamily: 'var(--font-body)' }}
      />
    </label>
  );
}
