import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import CheckoutStepper from '../components/CheckoutStepper';

export default function CheckoutConfirmation() {
  const orderNum = 'NS-' + Math.floor(10000 + Math.random() * 89999);

  return (
    <div className="container" style={{ padding: '40px 24px 80px', maxWidth: 560, textAlign: 'center' }}>
      <CheckoutStepper current={4} />
      <div style={{ marginTop: 40 }}>
        <CheckCircle2 size={56} color="var(--accent)" strokeWidth={1.5} />
        <h1 style={{ fontSize: '1.9rem', margin: '16px 0 8px' }}>Order confirmed</h1>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 6 }}>Order #{orderNum}</p>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 32, maxWidth: 400, marginLeft: 'auto', marginRight: 'auto' }}>
          Your kit is being packed up. We'll email your tracking info once it ships.
        </p>

        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius)', padding: 24, boxShadow: 'var(--shadow)', marginBottom: 24 }}>
          <p style={{ fontWeight: 700, marginBottom: 6 }}>How'd your set turn out?</p>
          <p style={{ color: 'var(--ink-soft)', fontSize: '0.9rem', marginBottom: 16 }}>
            Let us know. It takes less than a minute, and it helps us pick what to stock next.
          </p>
          <Link to="/survey" className="btn-primary" style={{ display: 'inline-block' }}>Share feedback</Link>
        </div>

        <Link to="/" style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', fontWeight: 600 }}>Maybe later, back to home</Link>
      </div>
    </div>
  );
}
