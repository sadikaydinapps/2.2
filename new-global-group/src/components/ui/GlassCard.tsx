'use client';

import { useRef, MouseEvent, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  enable3D?: boolean;
  glowOnHover?: boolean;
}

export default function GlassCard({ children, className = '', enable3D = true, glowOnHover = true }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enable3D) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(10px)`;
  };

  const handleMouseLeave = () => {
    if (!enable3D) return;
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0)';
    card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    setTimeout(() => {
      if (card) card.style.transition = '';
    }, 500);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-2xl overflow-hidden ${className}`}
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.1s ease',
        cursor: 'pointer',
      }}
      whileHover={glowOnHover ? {
        borderColor: 'rgba(214,176,74,0.3)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(214,176,74,0.1)',
      } : {}}
    >
      {/* Shine effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)',
          borderRadius: 'inherit',
        }}
      />
      {children}
    </motion.div>
  );
}
