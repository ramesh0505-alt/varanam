import { useRef, type CSSProperties } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export interface PlaceholderPhotoProps {
  alt: string;
  src?: string;
  ratio?: string;
  label?: string;
  tone?: 'dark' | 'warm' | 'terracotta';
  eager?: boolean;
  parallax?: boolean;
  className?: string;
  style?: CSSProperties;
}

function resolvePhotoSrc(alt: string, label?: string, explicitSrc?: string): string {
  if (explicitSrc) return explicitSrc;
  const hay = `${label ?? ''} ${alt}`.toLowerCase();
  if (hay.includes('dosa')) return '/photos/dosa-stone.jpg';
  if (hay.includes('biryani') || hay.includes('beef fry') || hay.includes('malabar')) {
    return '/photos/biryani-wood.jpg';
  }
  if (hay.includes('kappa') || hay.includes('backwater') || hay.includes('kochi')) {
    return '/photos/kappa-meen.jpg';
  }
  if (hay.includes('sadya') || hay.includes('brass')) return '/photos/sadya-brass.jpg';
  if (hay.includes('feast') || hay.includes('banana leaf') || hay.includes('full table')) {
    return '/photos/full-table.jpg';
  }
  if (hay.includes('private') || hay.includes('candlelit') || hay.includes('friends')) {
    return '/photos/friends-dinner.jpg';
  }
  if (hay.includes('shopfront') || hay.includes('frontage')) return '/photos/shopfront.jpg';
  if (hay.includes('tempering') || hay.includes('kitchen') || hay.includes('hills')) {
    return '/photos/kitchen.jpg';
  }
  if (hay.includes('clay-pot') || hay.includes('fish curry') || hay.includes('meen') || hay.includes('muziris')) {
    return '/photos/meen-curry-oak.jpg';
  }
  return '/photos/dining-room.jpg';
}

export function PlaceholderPhoto({
  alt,
  src,
  ratio = '4 / 3',
  label,
  eager = true,
  parallax = true,
  className = '',
  style,
}: PlaceholderPhotoProps) {
  const resolvedSrc = resolvePhotoSrc(alt, label, src);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div
      ref={containerRef}
      className={`wipe relative overflow-hidden max-w-full bg-[#15100e] ${className}`}
      style={{ aspectRatio: ratio, ...style }}
    >
      <motion.img
        src={resolvedSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={parallax && !prefersReducedMotion ? { y, scale: 1.09 } : undefined}
        className="w-full h-full object-cover block will-change-transform"
      />
    </div>
  );
}
