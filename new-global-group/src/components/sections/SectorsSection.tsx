'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const sectors = [
  {
    id: 'holding',
    title: 'Holdingler',
    icon: '🏛',
    count: '120+',
    desc: 'Türkiye\'nin önde gelen holdinglerine merkez ofis, fabrika ve iştiraklerin tamamında entegre kurumsal hizmet sunuyoruz. Çok lokasyonlu yönetim modelimizle tüm operasyonları tek noktadan koordine ediyoruz.',
    services: ['Merkezi Yönetim', 'Çok Lokasyon Koordinasyonu', 'Holding Güvenlik Protokolleri', 'Kurumsal Danışmanlık'],
    color: '#D6B04A',
  },
  {
    id: 'factory',
    title: 'Fabrikalar & Sanayi',
    icon: '🏭',
    count: '85+',
    desc: 'Endüstriyel üretim tesislerinde özel güvenlik protokolleri, ağır endüstri temizlik teknolojileri ve uzman personel ile operasyonel verimliliği maksimize ediyoruz.',
    services: ['Endüstriyel Güvenlik', 'Ağır Temizlik Ekipmanları', 'Tehlikeli Madde Yönetimi', 'Üretim Alanı Optimizasyonu'],
    color: '#8BA3FF',
  },
  {
    id: 'avm',
    title: 'Alışveriş Merkezleri',
    icon: '🏬',
    count: '45+',
    desc: 'Kalabalık ziyaretçi trafiği olan AVM\'lerde kalabalık yönetimi, hijyen standartları ve 7/24 güvenlik operasyonlarıyla kusursuz alışveriş deneyimi yaratıyoruz.',
    services: ['Kalabalık Yönetimi', 'Yoğun Trafik Güvenlik', '7/24 Temizlik Rotasyonu', 'Müşteri Deneyimi Optimizasyonu'],
    color: '#6EE7B7',
  },
  {
    id: 'hotel',
    title: 'Oteller & Konaklama',
    icon: '🏨',
    count: '60+',
    desc: 'Lüks otel ve konaklama tesislerinde uluslararası standartlarda kat hizmetleri, 5 yıldızlı güvenlik ve misafir konforunu ön planda tutan özel personel yönetimi.',
    services: ['5 Yıldız Temizlik Standartları', 'Misafir Güvenliği', 'Kat Hizmetleri Yönetimi', 'Lüks Tesis Bakımı'],
    color: '#FDA4AF',
  },
  {
    id: 'hospital',
    title: 'Hastaneler & Klinikler',
    icon: '🏥',
    count: '35+',
    desc: 'Sağlık tesislerinde enfeksiyon kontrol protokollerine uygun steril temizlik, özel eğitimli güvenlik personeli ve hasta gizliliğini önceliklendiren tesis yönetimi.',
    services: ['Steril Temizlik Protokolleri', 'Enfeksiyon Kontrol', 'Güvenli Hasta Alanı', 'Tıbbi Atık Yönetimi'],
    color: '#93C5FD',
  },
  {
    id: 'office',
    title: 'İş Merkezleri & Plazalar',
    icon: '🏢',
    count: '200+',
    desc: 'Kurumsal plaza ve iş merkezlerinde premium işletme deneyimi. Giriş kontrol sistemleri, ortak alan yönetimi ve prestijli tesis işletiminde Türkiye\'nin tercihi.',
    services: ['Giriş Kontrol Sistemleri', 'Ortak Alan Yönetimi', 'Premium Lobı Hizmetleri', 'Kiracı İlişkileri Koordinasyonu'],
    color: '#D6B04A',
  },
];

export default function SectorsSection() {
  const [active, setActive] = useState('holding');
  const activeSector = sectors.find(s => s.id === active) || sectors[0];

  return (
    <section id="sectors" className="relative section-padding overflow-hidden" style={{ background: '#05070B' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-0 w-[600px] h-[600px]" style={{ background: 'radial-gradient(circle, rgba(214,176,74,0.04) 0%, transparent 60%)' }} />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">Sektöre Özel Uzmanlık</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2
              className="text-5xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
            >
              Her Sektörün Dili<br />
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Farklıdır.</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              Hastane ile fabrika aynı protokolle yönetilmez. Her sektörün kritik gereksinimlerine ve risklerine özel hizmet modeli oluşturuyoruz.
            </p>
          </RevealText>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Sector tabs */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            {sectors.map((sector, i) => (
              <RevealText key={sector.id} delay={i * 0.05}>
                <button
                  onClick={() => setActive(sector.id)}
                  className="w-full text-left rounded-xl px-5 py-4 transition-all duration-300 group flex items-center gap-4"
                  style={{
                    background: active === sector.id
                      ? 'rgba(214,176,74,0.08)'
                      : 'rgba(255,255,255,0.03)',
                    border: active === sector.id
                      ? '1px solid rgba(214,176,74,0.25)'
                      : '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <span className="text-2xl">{sector.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div
                      className="font-semibold text-sm truncate transition-colors duration-300"
                      style={{
                        color: active === sector.id ? '#F7F7F7' : '#9EA7B3',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      {sector.title}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: active === sector.id ? '#D6B04A' : 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif' }}>
                      {sector.count} Müşteri
                    </div>
                  </div>
                  <div
                    className="flex-shrink-0 w-1.5 h-8 rounded-full transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(180deg, ${sector.color}, transparent)`,
                      opacity: active === sector.id ? 1 : 0,
                    }}
                  />
                </button>
              </RevealText>
            ))}
          </div>

          {/* Active sector detail */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-2xl p-8"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  minHeight: '400px',
                }}
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                    style={{ background: `rgba(${activeSector.color === '#D6B04A' ? '214,176,74' : '255,255,255'},0.08)` }}
                  >
                    {activeSector.icon}
                  </div>
                  <div>
                    <h3
                      className="text-2xl font-bold"
                      style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
                    >
                      {activeSector.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-2 h-2 rounded-full" style={{ background: '#4CAF50' }} />
                      <span className="text-sm" style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif' }}>
                        {activeSector.count} Aktif Müşteri
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p
                  className="text-base leading-relaxed mb-8"
                  style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
                >
                  {activeSector.desc}
                </p>

                {/* Services */}
                <div>
                  <div className="text-xs font-semibold tracking-widest mb-4" style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif', letterSpacing: '0.2em' }}>
                    ÖZEL HİZMETLER
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {activeSector.services.map((svc) => (
                      <div
                        key={svc}
                        className="flex items-center gap-3 p-3 rounded-xl"
                        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                      >
                        <div
                          className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: 'rgba(214,176,74,0.1)' }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#D6B04A' }} />
                        </div>
                        <span className="text-xs font-medium" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                          {svc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <button
                    className="flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3"
                    style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif' }}
                  >
                    Bu Sektör için Teklif Al
                    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
