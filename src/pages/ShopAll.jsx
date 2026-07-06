import { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import FacetFilter from '../components/FacetFilter';
import { tools } from '../data/products';

const facetGroups = [
  { key: 'category', label: 'Category', options: ['Equipment', 'Prep & Cleanup', 'Finishing', 'Application', 'Nail Art'] },
  { key: 'skillLevel', label: 'Skill level', options: ['Beginner', 'Intermediate', 'Advanced'] },
];

export default function ShopAll() {
  const [selected, setSelected] = useState({ category: [], skillLevel: [] });

  function toggle(key, value) {
    setSelected((prev) => {
      const arr = prev[key];
      const next = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
      return { ...prev, [key]: next };
    });
  }

  function clear() {
    setSelected({ category: [], skillLevel: [] });
  }

  const filtered = useMemo(() => {
    return tools.filter((t) => {
      const catOk = selected.category.length === 0 || selected.category.includes(t.category);
      const skillOk = selected.skillLevel.length === 0 || selected.skillLevel.includes(t.skillLevel);
      return catOk && skillOk;
    });
  }, [selected]);

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: 6 }}>Shop Tools</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 32 }}>
        Every tool and essential for building a set at home. Filter by category or skill level to narrow it down.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 32, alignItems: 'start' }}>
        <FacetFilter facetGroups={facetGroups} selected={selected} onToggle={toggle} onClear={clear} />
        <div>
          <p style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', marginBottom: 16 }}>{filtered.length} products</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 20 }}>
            {filtered.map((t) => <ProductCard key={t.id} product={t} kind="tool" />)}
          </div>
          {filtered.length === 0 && <p>No products match those filters yet. Try clearing one.</p>}
        </div>
      </div>
    </div>
  );
}
