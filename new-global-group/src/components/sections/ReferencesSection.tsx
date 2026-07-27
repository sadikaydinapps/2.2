'use client';

import { motion } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';

const references = [
  { name: 'OYAK Holding', sector: 'Holding' },
  { name: 'Koç Holding', sector: 'Holding' },
  { name: 'Sabancı Holding', sector: 'Holding' },
  { name: 'Forum İstanbul AVM', sector: 'Perakende' },
  { name: 'İstinye Park', sector: 'Perakende' },
  { name: 'Emaar Square Mall', sector: 'Perakende' },
  { name: 'Acıbadem Hastanesi', sector: 'Sağlık' },
  { name: 'Memorial Hospital', sector: 'Sağlık' },
  { name: 'Hilton İstanbul', sector: 'Otelcilik' },
  { name: 'Swissôtel', sector: 'Otelcilik' },
  { name: 'Radisson Blu', sector: 'Otelcilik' },
  { name: 'Torunlar GYO', sector: 'GYO' },
  { name: 'Zorlu Center', sector: 'Karma Kullanım' },
  { name: 'Nidapark', sector: 'Konut' },
  { name: 'Türk Telekom', sector: 'Teknoloji' },
  { name: 'Bosch Türkiye', sector: 'Sanayi' },
  { name: 'Ford Otosan', sector: 'Otomotiv' },
  { name: 'İETT', sector: 'Kamu' },
];

export default function ReferencesSection() {
  const doubled = [...references, ...references];

  return (
    <section id="references" className="relative py-20 overflow-hidden" style={{ background: '#0D1320' }}>
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(214,176,74,0.4), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(214,176,74,0.2), transparent)' }} />

      <div className="container mx-auto px-6 mb-14">
        <RevealText className="text-center">
          <p className="section-label mb-3">Türkiye'nin Köklü Kurumları Bizi Seçti</p>
          <h2
            className="text-3xl font-bold"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
          >
            Güveni <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Kazandık, Koruduk.</span>
          </h2>
        </RevealText>
      </div>

      {/* Marquee row 1 */}
      <div className="relative mb-4 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(90deg, #0D1320, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(-90deg, #0D1320, transparent)' }} />
        <div className="marquee-inner">
          {doubled.map((ref, i) => (
            <div
              key={i}
              className="flex items-center gap-3 mx-4 px-6 py-4 rounded-xl whitespace-nowrap flex-shrink-0"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: '#D6B04A' }}
              />
              <span
                className="text-sm font-medium"
                style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}
              >
                {ref.name}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  color: '#D6B04A',
                  background: 'rgba(214,176,74,0.1)',
                  border: '1px solid rgba(214,176,74,0.2)',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {ref.sector}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee row 2 - reversed */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(90deg, #0D1320, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(-90deg, #0D1320, transparent)' }} />
        <div className="marquee-inner" style={{ animationDirection: 'reverse', animationDuration: '40s' }}>
          {doubled.slice().reverse().map((ref, i) => (
            <div
              key={i}
              className="flex items-center gap-3 mx-4 px-6 py-4 rounded-xl whitespace-nowrap flex-shrink-0"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: 'rgba(214,176,74,0.5)' }}
              />
              <span
                className="text-sm"
                style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
              >
                {ref.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
