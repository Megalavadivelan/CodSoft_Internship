import { useMemo } from 'react';
function makeParticles(count) {
  const colors = ['rgba(59,107,255,0.7)', 'rgba(255,46,154,0.65)'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 2 + Math.random() * 3,
    duration: 14 + Math.random() * 16,
    delay: Math.random() * 12,
    color: colors[i % 2]
  }));
}

export default function AnimatedBackground() {
  const particles = useMemo(() => makeParticles(24), []);

  return (
    <div className="bg-canvas" aria-hidden="true">
      <div className="bg-grid" />
      <div className="bg-blob blue" />
      <div className="bg-blob pink" />
      <div className="bg-blob small" />
      <div className="bg-particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="bg-particle"
            style={{
              left: `${p.left}%`,
              bottom: '-10px',
              width: p.size,
              height: p.size,
              background: p.color,
              boxShadow: `0 0 6px ${p.color}`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}
