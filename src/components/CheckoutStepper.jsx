import { Check } from 'lucide-react';

const steps = ['Cart', 'Details', 'Payment', 'Confirmation'];

export default function CheckoutStepper({ current }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const done = stepNum < current;
        const active = stepNum === current;
        return (
          <div key={label} style={{ display: 'flex', alignItems: 'center', flex: stepNum < steps.length ? 1 : 'none' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: done ? 'var(--accent)' : active ? 'var(--white)' : 'var(--bg-alt)',
                border: active ? '2px solid var(--accent)' : '2px solid transparent',
                color: done ? 'white' : active ? 'var(--accent)' : 'var(--ink-soft)',
                fontWeight: 700,
                flexShrink: 0,
              }}>
                {done ? <Check size={16} /> : stepNum}
              </div>
              <span style={{
                fontSize: '0.78rem',
                fontWeight: active ? 700 : 500,
                color: active ? 'var(--ink)' : 'var(--ink-soft)',
                whiteSpace: 'nowrap',
              }}>{label}</span>
            </div>
            {stepNum < steps.length && (
              <div style={{ flex: 1, height: 2, background: done ? 'var(--accent)' : 'var(--line)', margin: '0 8px 20px' }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
