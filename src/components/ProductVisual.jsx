import {
  Drill, Sun, Wand2, Scissors, Slice, CircleDot, Droplet,
  Sparkles, Paintbrush, Gem, Brush, Pipette, Layers,
} from 'lucide-react';

const ICONS = {
  drill: Drill,
  lamp: Sun,
  pusher: Wand2,
  clippers: Scissors,
  trimmer: Slice,
  sanding: CircleDot,
  base: Droplet,
  topgloss: Sparkles,
  topmatte: Layers,
  glue: Droplet,
  tips: Layers,
  rhinestones: Gem,
  brushes: Brush,
  dotting: Pipette,
};

export default function ProductVisual({ img, hex, size = 'normal' }) {
  const Icon = ICONS[img];
  const dims = size === 'small' ? 56 : 120;

  if (hex) {
    // Gel polish — render as a little bottle-swatch
    return (
      <div
        style={{
          width: '100%',
          aspectRatio: '1',
          borderRadius: 16,
          background: `linear-gradient(160deg, ${hex} 0%, ${hex}dd 100%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: '38%',
            height: '55%',
            background: 'rgba(255,255,255,0.18)',
            borderRadius: '6px 6px 3px 3px',
            border: '2px solid rgba(255,255,255,0.35)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '1',
        borderRadius: 16,
        background: 'var(--bg-alt)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {Icon && <Icon size={dims / 2.2} color="var(--accent)" strokeWidth={1.5} />}
    </div>
  );
}
