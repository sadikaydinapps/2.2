'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const testimonials = [
  {
    id: 1,
    name: 'Ahmet Öztürk',
    title: 'Genel Müdür',
    company: 'Forum İstanbul AVM',
    sector: 'Perakende',
    rating: 5,
    text: 'New Global Group ile çalışmaya başladığımızdan bu yana AVM\'mizin güvenlik ve temizlik standartları radikal biçimde yükseldi. 5.000+ günlük ziyaretçiyle birlikte oluşan operasyonel baskıyı kusursuz yönetiyorlar. Ekiplerin profesyonelliği ve teknoloji altyapıları gerçekten etkileyici.',
    color: '#D6B04A',
  },
  {
    id: 2,
    name: 'Dr. Selin Çelik',
    title: 'Hastane Müdürü',
    company: 'Acıbadem Hastanesi Şişli',
    sector: 'Sağlık',
    rating: 5,
    text: 'Hastane ortamında temizlik ve güvenlik hizmetleri son derece kritik. New Global Group\'un enfeksiyon kontrol protokolleri ve steril temizlik standartları beklentilerimizi her ay düzenli olarak aşıyor. JCI akreditasyonumuzun yenilenmesinde büyük payları var.',
    color: '#93C5FD',
  },
  {
    id: 3,
    name: 'Murat Baran',
    title: 'Tesis Direktörü',
    company: 'Hilton İstanbul Bomonti',
    sector: 'Otelcilik',
    rating: 5,
    text: 'Lüks otelcilik sektöründe mükemmeliyetten taviz vermiyoruz. New Global Group misafir konforumuzu ve güvenliğimizi 5 yıldız standartlarında korurken operasyonel maliyetlerimizi önceki tedarikçiye kıyasla %23 düşürdü. Dijital raporlama sistemi de çok değerli.',
    color: '#6EE7B7',
  },
  {
    id: 4,
    name: 'Emre Kılıç',
    title: 'İdari Direktör',
    company: 'Torunlar GYO — Nidapark',
    sector: 'GYO',
    rating: 5,
    text: 'Çok lokasyonlu tesis yönetimimizi tek bir çatı altında topladık. NGG\'nin koordinasyon kapasitesi ve dijital yönetim portalı sayesinde 12 farklı projemizi anlık takip edebiliyoruz. Şeffaf raporlama anlayışları bize büyük güven veriyor.',
    color: '#FDA4AF',
  },
  {
    id: 5,
    name: 'Hasan Güler',
    title: 'Fabrika Genel Müdürü',
    company: 'Bosch Türkiye — Bursa Tesisi',
    sector: 'Sanayi',
    rating: 5,
    text: 'ISO standartlarına tam uyum konusunda kesinlikle özenli davranıyorlar. Fabrikamızdaki tehlikeli madde yönetimi ve endüstriyel temizlik konusunda uluslararası standartları tartışmasız karşılıyorlar. Almanya merkezimizden bağımsız denetçiler de memnuniyetlerini dile getirdi.',
    color: '#C4B5FD',
  },
  {
    id: 6,
    name: 'Nilüfer Arslan',
    title: 'Koordinatör',
    company: 'Sabancı Holding Merkez Ofis',
    sector: 'Holding',
    rating: 5,
    text: 'Holdingler için güvenlik ve hizmet kalitesi tartışma konusu bile olamaz. New Global Group\'un çok lokasyonlu yönetim modeli ve 7/24 acil müdahale kapasitesi tam ihtiyacımıza yanıt veriyor. 3 yıldır yenilediğimiz sözleşme, hizmet kalitesinin en büyük göstergesi.',
    color: '#D6B04A',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg key={i} viewBox="0 0 12 12" fill={i < rating ? '#D6B04A' : 'none'} className="w-3 h-3">
          <path d="M6 1L7.5 4.5H11L8.5 6.5L9.5 10L6 8L2.5 10L3.5 6.5L1 4.5H4.5L6 1Z" stroke="#D6B04A" strokeWidth="0.8"/>
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive(prev => (prev + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="relative section-padding overflow-hidden" style={{ background: '#05070B' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(214,176,74,0.04) 0%, transparent 70%)' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">Müşteri Görüşleri</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2
              className="text-5xl lg:text-6xl font-bold mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
            >
              Müşterilerimiz{' '}
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Ne Diyor?</span>
            </h2>
          </RevealText>
        </div>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl p-10"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${testimonials[active].color}20`,
                boxShadow: `0 20px 60px rgba(0,0,0,0.3), 0 0 40px ${testimonials[active].color}08`,
              }}
            >
              {/* Quote mark */}
              <div
                className="absolute top-6 left-8 text-8xl font-serif leading-none opacity-10"
                style={{ color: testimonials[active].color, fontFamily: 'Georgia, serif' }}
              >
                "
              </div>

              {/* Stars */}
              <div className="mb-6">
                <StarRating rating={testimonials[active].rating} />
              </div>

              {/* Text */}
              <p
                className="text-lg leading-relaxed mb-8 relative z-10"
                style={{ color: '#D0D5DD', fontFamily: 'Inter, sans-serif' }}
              >
                {testimonials[active].text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold"
                  style={{
                    background: `${testimonials[active].color}20`,
                    border: `2px solid ${testimonials[active].color}40`,
                    color: testimonials[active].color,
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.1rem',
                  }}
                >
                  {testimonials[active].name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}>
                    {testimonials[active].name}
                  </div>
                  <div className="text-sm" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                    {testimonials[active].title} — {testimonials[active].company}
                  </div>
                </div>
                <div className="ml-auto">
                  <span
                    className="text-xs px-3 py-1 rounded-full"
                    style={{
                      background: `${testimonials[active].color}10`,
                      border: `1px solid ${testimonials[active].color}30`,
                      color: testimonials[active].color,
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    {testimonials[active].sector}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnails */}
        <div className="flex flex-wrap justify-center gap-3">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300"
              style={{
                background: active === i ? `${t.color}12` : 'rgba(255,255,255,0.03)',
                border: active === i ? `1px solid ${t.color}30` : '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  background: active === i ? `${t.color}20` : 'rgba(255,255,255,0.05)',
                  color: active === i ? t.color : '#9EA7B3',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {t.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-medium" style={{ color: active === i ? '#F7F7F7' : '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                  {t.name.split(' ')[0]}
                </div>
                <div className="text-xs" style={{ color: active === i ? t.color : 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif' }}>
                  {t.sector}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
