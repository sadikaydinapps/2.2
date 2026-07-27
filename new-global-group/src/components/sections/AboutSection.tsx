'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const values = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Güvenilirlik',
    desc: 'Her anlaşmada söz verilen kaliteyi eksiksiz teslim ederiz.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <circle cx="12" cy="12" r="3" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'İnovasyon',
    desc: 'Sektördeki teknolojik gelişmeleri takip ederek hizmet kalitemizi sürekli yükseltiyoruz.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="7" r="4" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Profesyonellik',
    desc: 'Eğitimli, sertifikalı ve deneyimli kadromuzla 7/24 hizmetinizdeyiz.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Sürdürülebilirlik',
    desc: 'Çevre dostu ürün ve yöntemlerle operasyonlarımızı sürdürülebilir kılıyoruz.',
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="about" ref={sectionRef} className="relative overflow-hidden section-padding" style={{ background: '#05070B' }}>
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96" style={{ background: 'radial-gradient(circle, rgba(214,176,74,0.06) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-80 h-80" style={{ background: 'radial-gradient(circle, rgba(13,19,32,0.8) 0%, transparent 70%)' }} />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.02) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <RevealText direction="left">
            <div className="relative">
              {/* Main visual block */}
              <motion.div style={{ y }} className="relative">
                <div
                  className="relative rounded-3xl overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(13,19,32,0.9) 0%, rgba(5,7,11,0.95) 100%)',
                    border: '1px solid rgba(214,176,74,0.15)',
                    aspectRatio: '4/5',
                  }}
                >
                  {/* Abstract visual - modern corporate building representation */}
                  <svg viewBox="0 0 400 500" className="w-full h-full" fill="none">
                    {/* Building structure */}
                    <rect x="80" y="100" width="240" height="380" fill="rgba(13,19,32,0.8)" stroke="rgba(214,176,74,0.1)" strokeWidth="1"/>
                    <rect x="100" y="80" width="200" height="40" fill="rgba(214,176,74,0.1)" stroke="rgba(214,176,74,0.3)" strokeWidth="1"/>
                    <rect x="160" y="60" width="80" height="25" fill="rgba(214,176,74,0.15)" stroke="rgba(214,176,74,0.4)" strokeWidth="1"/>
                    <rect x="190" y="40" width="20" height="25" fill="rgba(214,176,74,0.3)" stroke="rgba(214,176,74,0.6)" strokeWidth="1"/>

                    {/* Windows grid */}
                    {[...Array(6)].map((_, row) =>
                      [...Array(5)].map((_, col) => (
                        <rect
                          key={`${row}-${col}`}
                          x={100 + col * 44}
                          y={140 + row * 55}
                          width="28"
                          height="38"
                          fill={`rgba(214,176,74,${Math.random() * 0.15 + 0.03})`}
                          stroke="rgba(214,176,74,0.08)"
                          strokeWidth="0.5"
                          rx="1"
                        />
                      ))
                    )}

                    {/* Lobby */}
                    <rect x="140" y="440" width="120" height="40" fill="rgba(214,176,74,0.08)" stroke="rgba(214,176,74,0.2)" strokeWidth="1"/>

                    {/* Ground */}
                    <line x1="0" y1="480" x2="400" y2="480" stroke="rgba(214,176,74,0.1)" strokeWidth="1"/>

                    {/* Decorative circles */}
                    <circle cx="200" cy="250" r="80" fill="none" stroke="rgba(214,176,74,0.05)" strokeWidth="1" strokeDasharray="4 8"/>
                    <circle cx="200" cy="250" r="130" fill="none" stroke="rgba(214,176,74,0.03)" strokeWidth="1" strokeDasharray="2 10"/>

                    {/* Text overlay */}
                    <text x="200" y="510" textAnchor="middle" fill="rgba(214,176,74,0.4)" fontSize="10" fontFamily="Inter, sans-serif" letterSpacing="4">
                      HEADQUARTERS
                    </text>
                  </svg>

                  {/* Gradient overlay */}
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(5,7,11,0.8) 0%, transparent 50%)' }} />

                  {/* Stat badge */}
                  <div
                    className="absolute bottom-6 left-6 right-6 rounded-xl p-4"
                    style={{ background: 'rgba(5,7,11,0.85)', border: '1px solid rgba(214,176,74,0.2)', backdropFilter: 'blur(10px)' }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>Toplam Hizmet Alanı</div>
                        <div className="text-2xl font-bold mt-1" style={{ color: '#D6B04A', fontFamily: 'Cormorant Garamond, serif' }}>
                          2.4M m²
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>Aktif Sözleşme</div>
                        <div className="text-2xl font-bold mt-1" style={{ color: '#D6B04A', fontFamily: 'Cormorant Garamond, serif' }}>
                          834
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Side decorative card */}
                <motion.div
                  className="absolute -right-6 top-1/3 rounded-xl p-4 w-44"
                  style={{ background: 'rgba(13,19,32,0.9)', border: '1px solid rgba(214,176,74,0.2)', backdropFilter: 'blur(20px)' }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: '#4CAF50' }} />
                    <span className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>Canlı Operasyon</span>
                  </div>
                  <div className="text-xl font-bold" style={{ color: '#F7F7F7', fontFamily: 'Cormorant Garamond, serif' }}>
                    7/24
                  </div>
                  <div className="text-xs" style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif' }}>Kesintisiz Hizmet</div>
                </motion.div>
              </motion.div>
            </div>
          </RevealText>

          {/* Right: Content */}
          <div>
            <RevealText delay={0.1}>
              <SectionLabel className="mb-6">Hakkımızda</SectionLabel>
            </RevealText>

            <RevealText delay={0.2}>
              <h2
                className="text-5xl font-bold leading-tight mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
              >
                Büyük Ölçekli{' '}
                <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>
                  Operasyonların
                </span>{' '}
                Güvenilir Ortağı
              </h2>
            </RevealText>

            <RevealText delay={0.3}>
              <p className="text-base leading-relaxed mb-4" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                2009 yılında kurulan New Global Group, kurumsal hizmetler sektöründe Türkiye'nin en kapsamlı çözüm ortağı olarak konumlanmış, ISO sertifikalı bir profesyonel hizmet şirketidir.
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                Güvenlik, temizlik, personel tedariki ve tesis yönetimi alanlarındaki entegre hizmet modelimizle, müşterilerimize tek çatı altında dünya standartlarında kurumsal çözümler sunuyoruz.
              </p>
            </RevealText>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((val, i) => (
                <RevealText key={val.title} delay={0.4 + i * 0.1}>
                  <div
                    className="p-4 rounded-xl transition-all duration-300 cursor-pointer group"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(214,176,74,0.06)';
                      e.currentTarget.style.borderColor = 'rgba(214,176,74,0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                    }}
                  >
                    <div className="mb-2">{val.icon}</div>
                    <h4 className="text-sm font-semibold mb-1" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}>
                      {val.title}
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                      {val.desc}
                    </p>
                  </div>
                </RevealText>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
