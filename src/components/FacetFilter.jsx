// facetGroups: [{ key: 'category', label: 'Category', options: [...], colourMap?: {option: hex} }]
export default function FacetFilter({ facetGroups, selected, onToggle, onClear }) {
  const activeCount = Object.values(selected).reduce((sum, arr) => sum + arr.length, 0);

  return (
    <aside style={{
      background: 'var(--white)',
      borderRadius: 'var(--radius)',
      padding: 20,
      boxShadow: 'var(--shadow)',
      height: 'fit-content',
      position: 'sticky',
      top: 90,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h3 style={{ fontSize: '1rem', margin: 0 }}>Filter</h3>
        {activeCount > 0 && (
          <button
            onClick={onClear}
            style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: '0.82rem', fontWeight: 700 }}
          >
            Clear ({activeCount})
          </button>
        )}
      </div>

      {facetGroups.map((group) => (
        <div key={group.key} style={{ marginBottom: 22 }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--ink-soft)', marginBottom: 10 }}>
            {group.label}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {group.options.map((opt) => {
              const isActive = selected[group.key]?.includes(opt);
              return (
                <label
                  key={opt}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    fontWeight: isActive ? 700 : 500,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={isActive || false}
                    onChange={() => onToggle(group.key, opt)}
                    style={{ accentColor: 'var(--accent)' }}
                  />
                  {group.colourMap && (
                    <span className="dot" style={{ background: group.colourMap[opt] || '#ccc' }} />
                  )}
                  {opt}
                </label>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}
