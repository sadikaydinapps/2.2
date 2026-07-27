'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const galleryItems = [
  {
    id: 1,
    title: 'Kontrol Merkezi',
    category: 'Operasyon',
    desc: 'İstanbul\'daki 7/24 aktif operasyon ve güvenlik kontrol merkezimiz',
    bgColor: 'from-[#0D1320] to-[#05070B]',
    icon: '🖥',
    accent: '#D6B04A',
    span: 'lg:col-span-2',
  },
  {
    id: 2,
    title: 'Güvenlik Kadrosu',
    category: 'Güvenlik',
    desc: 'Özel eğitimli profesyonel güvenlik personelimiz',
    bgColor: 'from-[#080E1A] to-[#0D1320]',
    icon: '🛡',
    accent: '#93C5FD',
    span: 'lg:col-span-1',
  },
  {
    id: 3,
    title: 'Robotik Temizlik',
    category: 'Temizlik',
    desc: 'Endüstriyel robotik temizlik sistemlerimiz',
    bgColor: 'from-[#05070B] to-[#0A0F1A]',
    icon: '🤖',
    accent: '#6EE7B7',
    span: 'lg:col-span-1',
  },
  {
    id: 4,
    title: 'Akıllı Bina Yönetimi',
    category: 'Teknoloji',
    desc: 'IoT entegreli akıllı bina yönetim sistemleri',
    bgColor: 'from-[#0D1320] to-[#05070B]',
    icon: '🏢',
    accent: '#C4B5FD',
    span: 'lg:col-span-1',
  },
  {
    id: 5,
    title: 'Kurumsal Eğitim',
    category: 'Kadro',
    desc: 'Kapsamlı personel eğitim ve sertifikasyon programları',
    bgColor: 'from-[#080E1A] to-[#0D1320]',
    icon: '🎓',
    accent: '#FDA4AF',
    span: 'lg:col-span-1',
  },
  {
    id: 6,
    title: 'Gece Operasyonları',
    category: 'Güvenlik',
    desc: 'Gece görüşlü kamera ve 24 saat devriye hizmetleri',
    bgColor: 'from-[#030508] to-[#0D1320]',
    icon: '🌙',
    accent: '#D6B04A',
    span: 'lg:col-span-2',
  },
];

const categories = ['Tümü', 'Güvenlik', 'Temizlik', 'Operasyon', 'Teknoloji', 'Kadro'];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('Tümü');

  const filtered = activeCategory === 'Tümü'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="relative section-padding overflow-hidden" style={{ background: '#05070B' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <RevealText>
            <SectionLabel className="justify-center mb-6">Sahnelerin Arkası</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2
              className="text-5xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
            >
              Operasyon<br />
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Konuşur.</span>
            </h2>
          </RevealText>

          {/* Category filter */}
          <RevealText delay={0.2}>
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-2 rounded-xl text-xs font-medium transition-all duration-300"
                  style={{
                    background: activeCategory === cat ? 'rgba(214,176,74,0.15)' : 'rgba(255,255,255,0.04)',
                    border: activeCategory === cat ? '1px solid rgba(214,176,74,0.4)' : '1px solid rgba(255,255,255,0.07)',
                    color: activeCategory === cat ? '#D6B04A' : '#9EA7B3',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </RevealText>
        </div>

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${item.span}`}
                style={{ minHeight: '280px' }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ scale: 1.01 }}
              >
                {/* Background visualization */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.bgColor}`}
                />

                {/* Grid pattern */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />

                {/* Center visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      className="text-8xl mb-4 block"
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      {item.icon}
                    </motion.div>
                    <div
                      className="w-32 h-px mx-auto"
                      style={{ background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)` }}
                    />
                  </div>
                </div>

                {/* Glow circles */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full opacity-20"
                  style={{ background: `radial-gradient(circle, ${item.accent} 0%, transparent 70%)`, filter: 'blur(20px)' }}
                />

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${item.accent}15 0%, rgba(5,7,11,0.8) 100%)` }}
                />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6" style={{ background: 'linear-gradient(to top, rgba(5,7,11,0.95) 0%, transparent 100%)' }}>
                  <div
                    className="text-xs font-semibold tracking-widest mb-1"
                    style={{ color: item.accent, fontFamily: 'Inter, sans-serif', letterSpacing: '0.2em' }}
                  >
                    {item.category.toUpperCase()}
                  </div>
                  <h3
                    className="text-lg font-bold mb-1"
                    style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
                  >
                    {item.desc}
                  </p>
                </div>

                {/* Border on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ border: `1px solid ${item.accent}30` }}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
