import { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import FacetFilter from '../components/FacetFilter';
import { polishes } from '../data/products';

const colourMap = {
  Nude: '#D8B79A', Pink: '#E8A0B4', Red: '#B5222E', Black: '#1C1418',
  White: '#F5F1EA', Blue: '#3E5C76', Green: '#0F6B4C', Purple: '#6B3FA0',
  Orange: '#E0793C', Yellow: '#EAC13E', Glitter: '#C9D4E0',
};

const facetGroups = [
  { key: 'colourFamily', label: 'Colour family', options: Object.keys(colourMap), colourMap },
  { key: 'finish', label: 'Finish', options: ['Glossy', 'Matte'] },
];

export default function GelPolish() {
  const [selected, setSelected] = useState({ colourFamily: [], finish: [] });

  function toggle(key, value) {
    setSelected((prev) => {
      const arr = prev[key];
      const next = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
      return { ...prev, [key]: next };
    });
  }

  function clear() {
    setSelected({ colourFamily: [], finish: [] });
  }

  const filtered = useMemo(() => {
    return polishes.filter((p) => {
      const colourOk = selected.colourFamily.length === 0 || selected.colourFamily.includes(p.colourFamily);
      const finishOk = selected.finish.length === 0 || selected.finish.includes(p.finish);
      return colourOk && finishOk;
    });
  }, [selected]);

  return (
    <div className="container" style={{ padding: '40px 24px 80px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: 6 }}>Shop Gel Polishes</h1>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 32 }}>
        Every colour on the shelf. Combine colour family and finish to find your shade fast.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 32, alignItems: 'start' }}>
        <FacetFilter facetGroups={facetGroups} selected={selected} onToggle={toggle} onClear={clear} />
        <div>
          <p style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', marginBottom: 16 }}>{filtered.length} colours</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 20 }}>
            {filtered.map((p) => <ProductCard key={p.id} product={p} kind="polish" />)}
          </div>
          {filtered.length === 0 && <p>No colours match those filters yet. Try clearing one.</p>}
        </div>
      </div>
    </div>
  );
}
