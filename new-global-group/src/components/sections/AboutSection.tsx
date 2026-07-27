'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const pillars = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Sözleşme Disiplini',
    desc: 'Her taahhüt, her teslimat, her gün. Yazılı SLA\'larımızın dışına çıkmayız.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Anlık Şeffaflık',
    desc: 'Dijital portalımızdan sahayı gerçek zamanlı izleyin. Tüm veriler sizin elinizde.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <circle cx="12" cy="12" r="3" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Teknoloji ile Güçlendirilmiş',
    desc: 'AI destekli izleme, IoT sensörler ve otomatik raporlama. Operasyon asla kör değil.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="7" r="4" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'İnsan Odaklı Sistem',
    desc: '12.000 uzman personel; sistematik eğitim, sürekli denetim ve kariyer gelişimi ile.',
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={sectionRef} className="relative overflow-hidden section-padding" style={{ background: '#05070B' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px]" style={{ background: 'radial-gradient(circle, rgba(214,176,74,0.05) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(214,176,74,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.02) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left: Visual */}
          <RevealText direction="left">
            <motion.div style={{ y }} className="relative">
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{ background: 'linear-gradient(135deg, rgba(13,19,32,0.9) 0%, rgba(5,7,11,0.95) 100%)', border: '1px solid rgba(214,176,74,0.12)', aspectRatio: '4/5' }}
              >
                <svg viewBox="0 0 400 500" className="w-full h-full" fill="none">
                  <rect x="80" y="100" width="240" height="380" fill="rgba(13,19,32,0.7)" stroke="rgba(214,176,74,0.08)" strokeWidth="1"/>
                  <rect x="100" y="80" width="200" height="40" fill="rgba(214,176,74,0.08)" stroke="rgba(214,176,74,0.25)" strokeWidth="1"/>
                  <rect x="160" y="60" width="80" height="25" fill="rgba(214,176,74,0.12)" stroke="rgba(214,176,74,0.35)" strokeWidth="1"/>
                  <rect x="190" y="40" width="20" height="25" fill="rgba(214,176,74,0.25)" stroke="rgba(214,176,74,0.6)" strokeWidth="1"/>
                  {[...Array(6)].map((_, row) =>
                    [...Array(5)].map((_, col) => (
                      <rect key={`${row}-${col}`} x={100 + col * 44} y={140 + row * 55} width="28" height="38"
                        fill={`rgba(214,176,74,${(row + col) % 3 === 0 ? 0.12 : (row + col) % 5 === 0 ? 0.06 : 0.02})`}
                        stroke="rgba(214,176,74,0.06)" strokeWidth="0.5" rx="1"
                      />
                    ))
                  )}
                  <rect x="140" y="440" width="120" height="40" fill="rgba(214,176,74,0.06)" stroke="rgba(214,176,74,0.18)" strokeWidth="1"/>
                  <circle cx="200" cy="250" r="80" fill="none" stroke="rgba(214,176,74,0.04)" strokeWidth="1" strokeDasharray="4 8"/>
                  <circle cx="200" cy="250" r="130" fill="none" stroke="rgba(214,176,74,0.025)" strokeWidth="1" strokeDasharray="2 10"/>
                </svg>
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(5,7,11,0.85) 0%, transparent 50%)' }} />

                {/* Bottom badge */}
                <div className="absolute bottom-6 left-6 right-6 rounded-xl p-5" style={{ background: 'rgba(5,7,11,0.9)', border: '1px solid rgba(214,176,74,0.18)', backdropFilter: 'blur(12px)' }}>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-xs mb-1" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>Yönetilen Toplam Alan</div>
                      <div className="text-2xl font-bold" style={{ color: '#D6B04A', fontFamily: 'Cormorant Garamond, serif' }}>2.4M m²</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs mb-1" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>Aktif Sözleşme</div>
                      <div className="text-2xl font-bold" style={{ color: '#D6B04A', fontFamily: 'Cormorant Garamond, serif' }}>834</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Side badge */}
              <motion.div
                className="absolute -right-5 top-1/3 rounded-xl p-4 w-44"
                style={{ background: 'rgba(13,19,32,0.92)', border: '1px solid rgba(214,176,74,0.2)', backdropFilter: 'blur(20px)' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#4CAF50' }} />
                  <span className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>Canlı Sistem</span>
                </div>
                <div className="text-xl font-bold" style={{ color: '#F7F7F7', fontFamily: 'Cormorant Garamond, serif' }}>7/24/365</div>
                <div className="text-xs mt-0.5" style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif' }}>Operasyon Merkezi Aktif</div>
              </motion.div>
            </motion.div>
          </RevealText>

          {/* Right: Content */}
          <div>
            <RevealText delay={0.1}>
              <SectionLabel className="mb-6">Kimiz, Ne Yapıyoruz</SectionLabel>
            </RevealText>

            <RevealText delay={0.2}>
              <h2 className="text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
                Büyük Yapılar<br />
                <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Küçük Risklere</span><br />
                Tahammül Etmez.
              </h2>
            </RevealText>

            <RevealText delay={0.3}>
              <p className="text-base leading-relaxed mb-4" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                2009'dan bu yana Türkiye'nin en büyük holdingleri, üretim tesisleri, lüks oteller ve kamu kurumları için güvenlik, temizlik, personel tedariki ve tesis yönetimi operasyonlarını yürütüyoruz.
              </p>
              <p className="text-base leading-relaxed mb-10" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                Rakiplerimizin sunduğu hizmet değil, <span style={{ color: '#F7F7F7', fontWeight: 500 }}>kurumunuzu rekabetten koruyacak operasyonel altyapı</span> sunuyoruz. Fark burada.
              </p>
            </RevealText>

            {/* Pillars */}
            <div className="grid grid-cols-2 gap-3">
              {pillars.map((p, i) => (
                <RevealText key={p.title} delay={0.4 + i * 0.08}>
                  <div
                    className="p-4 rounded-xl group cursor-default transition-all duration-300"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(214,176,74,0.05)'; e.currentTarget.style.borderColor = 'rgba(214,176,74,0.18)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
                  >
                    <div className="mb-2">{p.icon}</div>
                    <h4 className="text-sm font-semibold mb-1" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}>{p.title}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>{p.desc}</p>
                  </div>
                </RevealText>
              ))}
            </div>

            {/* CTA */}
            <RevealText delay={0.7}>
              <div className="mt-8 flex items-center gap-4">
                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3"
                  style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif' }}
                >
                  Operasyonunuzu Birlikte Planlayalım
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </RevealText>
          </div>
        </div>
      </div>
    </section>
  );
}
