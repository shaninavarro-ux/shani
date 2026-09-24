import { useEffect, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ParticleSystem from './ParticleSystem';
import { themeTextColor, type Chocolate, type ChocolateType } from '../types';

interface ChocolateSectionProps {
  chocolate: Chocolate;
  index: number;
  total: number;
  setCurrentTheme: (type: ChocolateType) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const VIEWPORT = { once: false, amount: 0.1 };

export default function ChocolateSection({
  chocolate,
  index,
  total,
  setCurrentTheme,
}: ChocolateSectionProps) {
  const { ref, inView } = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (inView) setCurrentTheme(chocolate.type);
  }, [inView, chocolate.type, setCurrentTheme]);

  // 3D mouse parallax: normalised pointer position (-0.5 → 0.5) drives rotation.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 25 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const color = themeTextColor(chocolate.type);

  return (
    <section
      id={chocolate.id}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[100dvh] w-full snap-start overflow-hidden"
      style={{ color }}
    >
      <ParticleSystem type={chocolate.type} />

      {/* Layer 1: massive watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
        <motion.span
          className="font-serif font-black text-[35vw] md:text-[25vw] leading-none tracking-[-0.08em] uppercase"
          initial={{ scale: 0.9, opacity: 0, y: 50 }}
          whileInView={{ scale: 1, opacity: 0.08, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.5, delay: 0.2, ease: EASE_OUT_EXPO }}
          aria-hidden="true"
        >
          {chocolate.name}
        </motion.span>
      </div>

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0 max-w-[1400px] w-full h-full mx-auto px-6 md:px-12">
        {/* Layer 2: product image */}
        <div
          className="order-last md:order-none flex-1 min-h-0 w-full md:w-1/2 md:h-full flex items-start md:items-end justify-center"
          style={{ perspective: 1200 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.5, delay: 0.4, ease: EASE_OUT_EXPO }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
                <img
                  src={chocolate.image}
                  alt={`CHÂTEAU ${chocolate.name} chocolate bar`}
                  className="h-[70vh] md:h-[100vh] w-auto max-w-none object-contain drop-shadow-2xl translate-y-12 md:translate-y-28"
                  draggable={false}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Layer 3: typography */}
        <motion.div
          className="relative z-10 w-full md:w-[42%] pt-24 md:pt-0 text-left"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.5, delay: 0.6, ease: EASE_OUT_EXPO }}
        >
          <p className="mb-6 text-[11px] md:text-xs font-medium uppercase tracking-[0.4em] opacity-70">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} — {chocolate.name} Collection
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-black tracking-tight leading-tight drop-shadow-lg whitespace-pre-line">
            {chocolate.subtitle}
          </h2>
          <div className="my-8 h-px w-16 bg-current opacity-40" />
          <p className="font-light text-base md:text-lg leading-relaxed drop-shadow-md whitespace-pre-line opacity-90">
            {chocolate.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
