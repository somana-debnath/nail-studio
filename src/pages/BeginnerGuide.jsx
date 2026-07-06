import { Link } from 'react-router-dom';
import ProductVisual from '../components/ProductVisual';
import { tools } from '../data/products';

const guideSteps = [
  {
    productId: 't3',
    title: 'Prep your nail',
    detail: 'Push back cuticles with the cuticle pusher, then trim length with the clippers if needed. This gives the tip somewhere clean to stick.',
  },
  {
    productId: 't11',
    title: 'Size and apply your Gel-X tips',
    detail: 'Find the closest-matching tip size for each nail, apply a small dot of nail glue, and press the tip on at a slight angle to avoid air bubbles.',
  },
  {
    productId: 't10',
    title: '(Tip: keep glue nearby)',
    detail: 'Nail glue also comes in handy for quick fixes if a tip lifts later on. Keep a bottle in your kit.',
  },
  {
    productId: 't7',
    title: 'Apply base coat',
    detail: 'A thin layer of base coat protects your natural nail and helps everything after it stick and last longer.',
  },
  {
    productId: 't2',
    title: 'Cure under your UV lamp',
    detail: 'Cure each layer for 30 to 60 seconds under the UV lamp before moving to the next step. This is what "gel" actually means.',
  },
  {
    productId: 'polish',
    title: 'Add your colour',
    detail: 'Apply 1–2 thin coats of gel polish, curing between each layer. Thin coats cure evenly; thick coats can stay tacky.',
    isPolishStep: true,
  },
  {
    productId: 't8',
    title: 'Seal with top coat',
    detail: 'Finish with glossy or matte top coat and one last cure. This is what protects your set from chipping.',
  },
  {
    productId: 't13',
    title: '(Optional) Add nail art',
    detail: 'Once you\'re comfortable with the basics, rhinestones, dotting tools, and art brushes are a fun way to level up a set.',
  },
];

export default function BeginnerGuide() {
  return (
    <div className="container" style={{ padding: '40px 24px 80px', maxWidth: 720 }}>
      <h1 style={{ fontSize: '2rem', marginBottom: 6 }}>New to gel-x? Start here.</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 40 }}>
        Here's the order we'd do it in ourselves, plus which of our products fit at each step.
        No need to buy everything at once, the essentials are marked below.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {guideSteps.map((step, i) => {
          const product = step.isPolishStep ? null : tools.find((t) => t.id === step.productId);
          return (
            <div key={i} style={{ display: 'flex', gap: 20, background: 'var(--white)', padding: 20, borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)' }}>
              <div style={{
                width: 34, height: 34, borderRadius: '50%', background: 'var(--accent)', color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0,
              }}>{i + 1}</div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{step.title}</h3>
                <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem', marginBottom: 10 }}>{step.detail}</p>
                {step.isPolishStep ? (
                  <Link to="/gel-polish" style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '0.88rem' }}>Browse gel polish colours →</Link>
                ) : product ? (
                  <Link to={`/product/tool/${product.id}`} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 40 }}><ProductVisual img={product.img} size="small" /></div>
                    <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent)' }}>{product.name} →</span>
                  </Link>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', marginTop: 40 }}>
        <Link to="/shop" className="btn-primary">Shop the essentials</Link>
      </div>
    </div>
  );
}
