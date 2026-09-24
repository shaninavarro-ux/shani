import { useMemo, type CSSProperties } from 'react';
import type { ChocolateType } from '../types';

const PARTICLE_COLORS: Record<ChocolateType, string[]> = {
  white: ['#D4AF37', '#F4E8D0', '#FFF8EC', '#C9A45C'],
  dark: ['#6B4423', '#8B5A2B', '#3D2215', '#A0714A'],
  silk: ['#93C5FD', '#CBD5E1', '#E2E8F0', '#60A5FA'],
  pista: ['#CDE8B5', '#A8D08D', '#E4F2D6', '#8DB266'],
};

const PARTICLE_COUNT = 25;

const random = (min: number, max: number) => Math.random() * (max - min) + min;

export default function ParticleSystem({ type }: { type: ChocolateType }) {
  const particles = useMemo(() => {
    const colors = PARTICLE_COLORS[type];
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: i,
      size: random(2, 6),
      x: random(0, 100),
      y: random(10, 110),
      duration: random(15, 30),
      delay: -random(0, 30),
      drift: random(-60, 60),
      color: colors[i % colors.length],
    }));
  }, [type]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full will-change-transform"
          style={
            {
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
              animation: `particle-float ${p.duration}s linear ${p.delay}s infinite`,
              '--drift-x': `${p.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
