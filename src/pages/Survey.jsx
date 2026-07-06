import { useState } from 'react';
import { Link } from 'react-router-dom';

const faces = ['😕', '🙂', '😍'];

export default function Survey() {
  const [rating, setRating] = useState(null);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="container" style={{ padding: '80px 24px', maxWidth: 480, textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.7rem' }}>Thanks, genuinely.</h1>
        <p style={{ color: 'var(--ink-soft)', marginBottom: 24 }}>
          I read every one of these myself. It helps us pick what colours and tools to bring in next.
        </p>
        <Link to="/" className="btn-primary" style={{ display: 'inline-block' }}>Back to home</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '56px 24px 80px', maxWidth: 480 }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: 6 }}>How'd your set turn out?</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 28 }}>
        Takes less than a minute, totally optional, but it really does help.
      </p>

      <form onSubmit={handleSubmit}>
        <p style={{ fontWeight: 700, marginBottom: 10 }}>Overall, how was it?</p>
        <div style={{ display: 'flex', gap: 14, marginBottom: 28 }}>
          {faces.map((face, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setRating(i)}
              style={{
                fontSize: '1.8rem',
                background: rating === i ? 'var(--bg-alt)' : 'var(--white)',
                border: rating === i ? '2px solid var(--accent)' : '1px solid var(--line)',
                borderRadius: 12,
                padding: '10px 16px',
                boxShadow: 'var(--shadow)',
              }}
            >
              {face}
            </button>
          ))}
        </div>

        <label style={{ fontWeight: 700, display: 'block', marginBottom: 8 }}>
          Anything you'd tell a friend before they order? (optional)
        </label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          placeholder="e.g. the matte top coat is a game changer..."
          style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid var(--line)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', marginBottom: 20 }}
        />

        <button type="submit" className="btn-primary" disabled={rating === null}>Send feedback</button>
      </form>
    </div>
  );
}
