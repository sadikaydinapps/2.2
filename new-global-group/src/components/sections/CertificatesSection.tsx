'use client';

import { motion } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const certificates = [
  {
    code: 'ISO 9001:2015',
    name: 'Kalite Yönetim Sistemi',
    body: 'Bureau Veritas',
    year: '2009',
    color: '#D6B04A',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
        <circle cx="30" cy="30" r="28" stroke="#D6B04A" strokeWidth="1.5" opacity="0.3"/>
        <circle cx="30" cy="30" r="22" stroke="#D6B04A" strokeWidth="1" opacity="0.2"/>
        <path d="M30 10L34 22H46L37 30L40 42L30 34L20 42L23 30L14 22H26L30 10Z" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.1)"/>
      </svg>
    ),
  },
  {
    code: 'ISO 14001:2015',
    name: 'Çevre Yönetim Sistemi',
    body: 'TÜV SÜD',
    year: '2012',
    color: '#6EE7B7',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
        <circle cx="30" cy="30" r="28" stroke="#6EE7B7" strokeWidth="1.5" opacity="0.3"/>
        <path d="M30 15C22 15 15 22 15 30C15 38 22 45 30 45" stroke="#6EE7B7" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M30 15C38 15 45 22 45 30C45 38 38 45 30 45" stroke="#6EE7B7" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3"/>
        <path d="M22 25C25 20 32 20 35 25C38 30 35 38 30 40C25 38 22 30 22 25Z" stroke="#6EE7B7" strokeWidth="1" fill="rgba(110,231,183,0.1)"/>
      </svg>
    ),
  },
  {
    code: 'OHSAS 18001',
    name: 'İş Sağlığı & Güvenliği',
    body: 'Lloyd\'s Register',
    year: '2010',
    color: '#93C5FD',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
        <circle cx="30" cy="30" r="28" stroke="#93C5FD" strokeWidth="1.5" opacity="0.3"/>
        <path d="M30 12L44 20V34C44 41 37 47 30 48C23 47 16 41 16 34V20L30 12Z" stroke="#93C5FD" strokeWidth="1.5" fill="rgba(147,197,253,0.1)"/>
        <path d="M22 30L27 35L38 24" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    code: 'EN 15341',
    name: 'Bakım Performans Göstergeleri',
    body: 'TÜRKAK',
    year: '2015',
    color: '#FDA4AF',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
        <circle cx="30" cy="30" r="28" stroke="#FDA4AF" strokeWidth="1.5" opacity="0.3"/>
        <rect x="20" y="18" width="20" height="24" rx="2" stroke="#FDA4AF" strokeWidth="1.5" fill="rgba(253,164,175,0.1)"/>
        <path d="M24 26h12M24 31h12M24 36h8" stroke="#FDA4AF" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="26" y="14" width="8" height="6" rx="1" stroke="#FDA4AF" strokeWidth="1"/>
      </svg>
    ),
  },
  {
    code: 'TS 12514',
    name: 'Özel Güvenlik Hizmetleri',
    body: 'TSE',
    year: '2009',
    color: '#D6B04A',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
        <circle cx="30" cy="30" r="28" stroke="#D6B04A" strokeWidth="1.5" opacity="0.3"/>
        <polygon points="30,16 42,24 42,36 30,44 18,36 18,24" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.1)"/>
        <circle cx="30" cy="30" r="5" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.2)"/>
      </svg>
    ),
  },
  {
    code: 'EN ISO 9001',
    name: 'Temizlik Hizmetleri Standardı',
    body: 'Intertek',
    year: '2011',
    color: '#C4B5FD',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
        <circle cx="30" cy="30" r="28" stroke="#C4B5FD" strokeWidth="1.5" opacity="0.3"/>
        <circle cx="30" cy="28" r="8" stroke="#C4B5FD" strokeWidth="1.5" fill="rgba(196,181,253,0.1)"/>
        <path d="M30 36v8M26 40h8" stroke="#C4B5FD" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M20 22c0-6 4-8 10-8s10 2 10 8" stroke="#C4B5FD" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3"/>
      </svg>
    ),
  },
];

export default function CertificatesSection() {
  return (
    <section id="certificates" className="relative section-padding overflow-hidden" style={{ background: '#05070B' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.02) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">Bağımsız Denetimle Kanıtlanmış Kalite</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2
              className="text-5xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
            >
              Söylemiyoruz,<br />
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Belgeliyoruz.</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              ISO sertifikalarımız, kendi beyanımız değil — Bureau Veritas, TÜV SÜD ve Lloyd&apos;s Register&apos;ın yıllık bağımsız denetim kararıdır.
            </p>
          </RevealText>
        </div>

        {/* Certificates grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <RevealText key={cert.code} delay={i * 0.08}>
              <motion.div
                className="relative rounded-2xl p-6 group"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
                whileHover={{
                  background: 'rgba(255,255,255,0.05)',
                  y: -6,
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${cert.color}15 0%, transparent 60%)`,
                    border: `1px solid ${cert.color}30`,
                  }}
                />

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="w-16 h-16 flex-shrink-0">
                    {cert.icon}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div
                      className="text-xs font-bold tracking-widest mb-1"
                      style={{ color: cert.color, fontFamily: 'Inter, sans-serif', letterSpacing: '0.15em' }}
                    >
                      {cert.code}
                    </div>
                    <h3
                      className="text-base font-semibold mb-2"
                      style={{ color: '#F7F7F7', fontFamily: 'Cormorant Garamond, serif' }}
                    >
                      {cert.name}
                    </h3>
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs px-2 py-0.5 rounded"
                        style={{
                          color: '#9EA7B3',
                          background: 'rgba(255,255,255,0.05)',
                          fontFamily: 'Inter, sans-serif',
                        }}
                      >
                        {cert.body}
                      </span>
                      <span className="text-xs" style={{ color: 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif' }}>
                        {cert.year}'den beri
                      </span>
                    </div>
                  </div>
                </div>

                {/* Verified badge */}
                <div
                  className="mt-4 flex items-center gap-2 pt-4"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: '#4CAF50' }}>
                    <svg viewBox="0 0 8 8" fill="none" className="w-2.5 h-2.5">
                      <path d="M1 4l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-xs" style={{ color: '#4CAF50', fontFamily: 'Inter, sans-serif' }}>
                    Aktif & Geçerli Sertifika
                  </span>
                </div>
              </motion.div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
