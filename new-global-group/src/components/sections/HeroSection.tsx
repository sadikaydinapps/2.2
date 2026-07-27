'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import ParticleField from '@/components/ui/ParticleField';
import MagneticButton from '@/components/ui/MagneticButton';

const stats = [
  { value: '15+', label: 'Yıllık Deneyim' },
  { value: '500+', label: 'Kurumsal Müşteri' },
  { value: '12K+', label: 'Profesyonel Kadro' },
  { value: '47', label: 'İl Kapsamı' },
];

const floatingCards = [
  {
    icon: '🛡',
    title: 'ISO 9001:2015',
    sub: 'Kalite Yönetim Sistemi',
    delay: 0,
    position: { top: '20%', right: '5%' },
  },
  {
    icon: '⭐',
    title: '4.9 / 5.0',
    sub: 'Müşteri Memnuniyeti',
    delay: 0.3,
    position: { bottom: '28%', right: '4%' },
  },
  {
    icon: '🏆',
    title: '#1 Lider',
    sub: 'Kurumsal Hizmetler',
    delay: 0.6,
    position: { bottom: '28%', left: '4%' },
  },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const parallaxX1 = useTransform(springX, [-1, 1], [-15, 15]);
  const parallaxY1 = useTransform(springY, [-1, 1], [-15, 15]);
  const parallaxX2 = useTransform(springX, [-1, 1], [10, -10]);
  const parallaxY2 = useTransform(springY, [-1, 1], [10, -10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#05070B' }}
    >
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 z-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(5,7,11,0.7) 0%, rgba(5,7,11,0.4) 40%, rgba(5,7,11,0.6) 80%, rgba(5,7,11,0.98) 100%)',
          }}
        />
        {/* Animated cityscape background using CSS */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(13,19,32,0.8) 0%, rgba(5,7,11,1) 100%)' }}>
          {/* Building silhouettes */}
          <svg className="absolute bottom-0 left-0 right-0 w-full" viewBox="0 0 1440 500" preserveAspectRatio="xMidYMax slice" fill="none">
            {/* City skyline */}
            <rect x="0" y="200" width="80" height="300" fill="rgba(13,19,32,0.9)" />
            <rect x="10" y="150" width="20" height="50" fill="rgba(13,19,32,0.9)" />
            <rect x="40" y="120" width="20" height="80" fill="rgba(13,19,32,0.9)" />
            <rect x="90" y="100" width="100" height="400" fill="rgba(11,16,27,0.95)" />
            <rect x="100" y="80" width="10" height="20" fill="rgba(214,176,74,0.6)" />
            <rect x="200" y="180" width="70" height="320" fill="rgba(13,19,32,0.9)" />
            <rect x="280" y="60" width="120" height="440" fill="rgba(11,16,27,0.95)" />
            <rect x="310" y="40" width="15" height="25" fill="rgba(214,176,74,0.4)" />
            <rect x="410" y="140" width="90" height="360" fill="rgba(13,19,32,0.9)" />
            <rect x="510" y="40" width="150" height="460" fill="rgba(10,14,24,0.98)" />
            <rect x="540" y="20" width="20" height="25" fill="rgba(214,176,74,0.5)" />
            <rect x="670" y="100" width="100" height="400" fill="rgba(13,19,32,0.9)" />
            <rect x="780" y="50" width="160" height="450" fill="rgba(11,16,27,0.95)" />
            <rect x="820" y="30" width="15" height="25" fill="rgba(214,176,74,0.4)" />
            <rect x="950" y="130" width="80" height="370" fill="rgba(13,19,32,0.9)" />
            <rect x="1040" y="70" width="130" height="430" fill="rgba(10,14,24,0.98)" />
            <rect x="1080" y="45" width="18" height="30" fill="rgba(214,176,74,0.6)" />
            <rect x="1180" y="160" width="90" height="340" fill="rgba(13,19,32,0.9)" />
            <rect x="1280" y="90" width="110" height="410" fill="rgba(11,16,27,0.95)" />
            <rect x="1300" y="70" width="12" height="25" fill="rgba(214,176,74,0.4)" />
            <rect x="1400" y="180" width="80" height="320" fill="rgba(13,19,32,0.9)" />

            {/* Windows */}
            {[...Array(30)].map((_, i) => (
              <rect
                key={i}
                x={90 + (i % 8) * 10 + Math.floor(i / 8) * 200}
                y={150 + (i % 6) * 20}
                width="5"
                height="8"
                fill={`rgba(214,176,74,${Math.random() * 0.4 + 0.1})`}
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Glow circles */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(214,176,74,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
          x: parallaxX1,
          y: parallaxY1,
          top: '10%',
          left: '30%',
          translateX: '-50%',
        }}
      />
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(13,19,32,0.8) 0%, rgba(214,176,74,0.05) 70%, transparent 100%)',
          filter: 'blur(60px)',
          x: parallaxX2,
          y: parallaxY2,
          bottom: '20%',
          right: '20%',
        }}
      />

      {/* Particle Field */}
      <ParticleField particleCount={120} enableNetwork enableGoldenParticles />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-[5]"
        style={{
          backgroundImage: 'linear-gradient(rgba(214,176,74,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Main content */}
      <div className="relative z-20 text-center px-6 max-w-7xl mx-auto w-full pt-24">
        {/* Label */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.8 }}
        >
          <div className="w-12 h-px" style={{ background: 'linear-gradient(90deg, transparent, #D6B04A)' }} />
          <span className="section-label">Türkiye&apos;nin Lider Kurumsal Hizmet Sağlayıcısı</span>
          <div className="w-12 h-px" style={{ background: 'linear-gradient(90deg, #D6B04A, transparent)' }} />
        </motion.div>

        {/* Main heading */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            className="hero-heading"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 3, ease: [0.16, 1, 0.3, 1] }}
          >
            <span style={{ color: '#F7F7F7' }}>Kurumsal</span>
            <br />
            <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Mükemmeliyetin</span>
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            className="hero-heading"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 3.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ color: '#F7F7F7' }}
          >
            Tek Adresi
          </motion.h1>
        </div>

        {/* Description */}
        <motion.p
          className="text-lg leading-relaxed max-w-2xl mx-auto mb-12"
          style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.3 }}
        >
          Holdingler, fabrikalar, AVM&apos;ler ve büyük ölçekli kurumsal yapılar için
          güvenlik, temizlik, personel tedarik ve tesis yönetimi alanında
          <span style={{ color: '#D6B04A' }}> 15 yılı aşkın</span> sektör deneyimi.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.5 }}
        >
          <MagneticButton
            onClick={() => scrollToSection('#contact')}
            className="group flex items-center gap-3 px-8 py-4 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #D6B04A, #B8942E)',
              color: '#05070B',
              fontFamily: 'Inter, sans-serif',
              boxShadow: '0 0 30px rgba(214,176,74,0.4)',
            } as React.CSSProperties}
          >
            <span>Ücretsiz Teklif Al</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </MagneticButton>

          <MagneticButton
            onClick={() => scrollToSection('#services')}
            className="group flex items-center gap-3 px-8 py-4 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300"
            style={{
              background: 'rgba(255,255,255,0.06)',
              color: '#F7F7F7',
              fontFamily: 'Inter, sans-serif',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)',
            } as React.CSSProperties}
          >
            <span>Hizmetlerimiz</span>
            <svg className="w-4 h-4 group-hover:translate-y-1 transition-transform" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </MagneticButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.7 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="relative rounded-2xl p-5 text-center"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                backdropFilter: 'blur(10px)',
              }}
              whileHover={{
                background: 'rgba(255,255,255,0.07)',
                borderColor: 'rgba(214,176,74,0.2)',
                y: -4,
              }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="stat-number text-3xl font-bold mb-1" style={{ color: '#D6B04A', fontFamily: 'Cormorant Garamond, serif' }}>
                {stat.value}
              </div>
              <div className="text-xs tracking-wide" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating Glass Cards */}
      {floatingCards.map((card, i) => (
        <motion.div
          key={i}
          className="hidden xl:block absolute z-30 rounded-xl px-4 py-3"
          style={{
            ...card.position,
            background: 'rgba(13,19,32,0.8)',
            border: '1px solid rgba(214,176,74,0.2)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: { duration: 0.6, delay: 3.8 + card.delay },
            y: {
              duration: 4 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            },
          }}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{card.icon}</span>
            <div>
              <div className="text-sm font-semibold" style={{ color: '#F7F7F7', fontFamily: 'Cormorant Garamond, serif' }}>
                {card.title}
              </div>
              <div className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                {card.sub}
              </div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5, duration: 1 }}
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif' }}>
          Keşfet
        </span>
        <motion.div
          className="w-px h-12"
          style={{ background: 'linear-gradient(to bottom, rgba(214,176,74,0.8), transparent)' }}
          animate={{ scaleY: [0, 1], transformOrigin: 'top' }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
