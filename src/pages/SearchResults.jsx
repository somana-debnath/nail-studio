import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { tools, polishes } from '../data/products';

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').toLowerCase();

  const matchedTools = tools.filter((t) => t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
  const matchedPolishes = polishes.filter((p) => p.name.toLowerCase().includes(q) || p.colourFamily.toLowerCase().includes(q));

  const total = matchedTools.length + matchedPolishes.length;

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: 6 }}>Results for "{params.get('q')}"</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 32 }}>{total} products found</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 20 }}>
        {matchedTools.map((t) => <ProductCard key={t.id} product={t} kind="tool" />)}
        {matchedPolishes.map((p) => <ProductCard key={p.id} product={p} kind="polish" />)}
      </div>
      {total === 0 && <p>Nothing matched that search. Try a colour name, a tool name, or a category like "nail art".</p>}
    </div>
  );
}
