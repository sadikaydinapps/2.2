'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';

const stats = [
  { value: 15, suffix: '+', label: 'Yıllık Deneyim', desc: 'Sektörde kanıtlanmış liderlik' },
  { value: 500, suffix: '+', label: 'Kurumsal Müşteri', desc: 'Aktif hizmet verilen firma' },
  { value: 12000, suffix: '+', label: 'Profesyonel Personel', desc: 'Eğitimli ve sertifikalı kadro' },
  { value: 47, suffix: '', label: 'İl Kapsamı', desc: 'Türkiye geneli operasyon ağı' },
  { value: 2.4, suffix: 'M m²', label: 'Hizmet Alanı', desc: 'Yönetilen toplam alan' },
  { value: 98, suffix: '%', label: 'Müşteri Memnuniyeti', desc: 'Yıllık yenileme oranı' },
  { value: 834, suffix: '', label: 'Aktif Sözleşme', desc: 'Süregelen hizmet anlaşması' },
  { value: 24, suffix: '/7', label: 'Operasyon Merkezi', desc: 'Kesintisiz destek hattı' },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(eased * value);
      if (progress < 1) requestAnimationFrame(animate);
      else setCurrent(value);
    };
    requestAnimationFrame(animate);
  }, [isInView, value]);

  const formatted = value >= 1000 ? `${(current / 1000).toFixed(current >= 1000 ? 0 : 1)}K` :
    value < 10 ? current.toFixed(1) :
    Math.round(current).toString();

  return (
    <span ref={ref} className="counter">
      {value < 10 ? current.toFixed(1) : value >= 1000 ? `${(current / 1000).toFixed(0)}K` : Math.round(current)}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section id="stats" className="relative py-24 overflow-hidden" style={{ background: '#0D1320' }}>
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(214,176,74,0.5), transparent)' }} />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(214,176,74,0.06) 0%, transparent 70%)' }} />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.04) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <RevealText>
            <p className="section-label mb-3">Rakamlarla New Global Group</p>
            <h2
              className="text-5xl font-bold"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
            >
              Güven Veren{' '}
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>İstatistikler</span>
            </h2>
          </RevealText>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <RevealText key={stat.label} delay={i * 0.08}>
              <div
                className="relative rounded-2xl p-6 text-center group"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(214,176,74,0.06)';
                  e.currentTarget.style.borderColor = 'rgba(214,176,74,0.2)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  transition: 'all 0.3s ease',
                } as React.CSSProperties}
              >
                <div
                  className="text-5xl font-bold mb-2"
                  style={{ fontFamily: 'Cormorant Garamond, serif', color: '#D6B04A' }}
                >
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </div>
                <div
                  className="text-sm font-semibold mb-1"
                  style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}
                >
                  {stat.label}
                </div>
                <div
                  className="text-xs"
                  style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
                >
                  {stat.desc}
                </div>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(90deg, transparent, #D6B04A, transparent)' }}
                />
              </div>
            </RevealText>
          ))}
        </div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(214,176,74,0.3), transparent)' }} />
    </section>
  );
}
