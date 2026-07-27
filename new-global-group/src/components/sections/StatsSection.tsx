'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';

const stats = [
  { value: 15, suffix: '+', label: 'Yıl Sahadayız', desc: 'Sektörde her koşulda kanıtlanmış varlık' },
  { value: 500, suffix: '+', label: 'Aktif Sözleşme', desc: 'Türkiye\'nin köklü kurumları bizimle çalışıyor' },
  { value: 12000, suffix: '+', label: 'Uzman Personel', desc: 'Sertifikalı, eğitimli, denetlenen kadro' },
  { value: 47, suffix: '', label: 'İl Kapsama Alanı', desc: 'Ulusal operasyon ağı, yerel sahada güç' },
  { value: 2.4, suffix: 'M m²', label: 'Yönetilen Alan', desc: 'Fabrikadan fabrikaya, plazadan AVM\'ye' },
  { value: 98, suffix: '%', label: 'Yenileme Oranı', desc: 'Müşterilerimiz bizi bırakmıyor, biz de onları' },
  { value: 834, suffix: '', label: 'Süregelen Sözleşme', desc: 'Bugün itibariyle aktif hizmet anlaşması' },
  { value: 45, suffix: 'dk', label: 'Acil Müdahale', desc: 'İstanbul\'da maksimum saha varış süresi' },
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

  const display = value < 10 ? current.toFixed(1) : value >= 1000 ? `${Math.round(current / 1000)}K` : Math.round(current).toString();

  return <span ref={ref} className="counter">{display}{suffix}</span>;
}

export default function StatsSection() {
  return (
    <section id="stats" className="relative py-24 overflow-hidden" style={{ background: '#0D1320' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(214,176,74,0.5), transparent)' }} />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(214,176,74,0.05) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'linear-gradient(rgba(214,176,74,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.035) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <RevealText>
            <p className="section-label mb-4">Rakamlarla Konuşuyoruz</p>
            <h2 className="text-5xl font-bold" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
              Söz Değil,{' '}
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Veri.</span>
            </h2>
          </RevealText>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <RevealText key={stat.label} delay={i * 0.07}>
              <div
                className="relative rounded-2xl p-6 text-center group cursor-default"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', transition: 'all 0.3s ease' } as React.CSSProperties}
                onMouseEnter={e => { const el = e.currentTarget; el.style.background = 'rgba(214,176,74,0.06)'; el.style.borderColor = 'rgba(214,176,74,0.2)'; el.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.background = 'rgba(255,255,255,0.03)'; el.style.borderColor = 'rgba(255,255,255,0.07)'; el.style.transform = 'translateY(0)'; }}
              >
                <div className="text-5xl font-bold mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#D6B04A' }}>
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm font-semibold mb-1" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}>
                  {stat.label}
                </div>
                <div className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                  {stat.desc}
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(90deg, transparent, #D6B04A, transparent)' }} />
              </div>
            </RevealText>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(214,176,74,0.3), transparent)' }} />
    </section>
  );
}
