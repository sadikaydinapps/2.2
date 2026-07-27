'use client';

import { motion } from 'framer-motion';

const footerLinks = {
  'Hizmetler': [
    'Profesyonel Güvenlik',
    'Profesyonel Temizlik',
    'Personel Tedariki',
    'Tesis Yönetimi',
    'Kurumsal Danışmanlık',
    'Teknoloji Çözümleri',
  ],
  'Sektörler': [
    'Holdingler',
    'Fabrikalar & Sanayi',
    'Alışveriş Merkezleri',
    'Oteller & Konaklama',
    'Hastaneler',
    'İş Merkezleri',
  ],
  'Kurumsal': [
    'Hakkımızda',
    'Yönetim Kadrosu',
    'Sertifikalar',
    'Kariyer',
    'Basın Odası',
    'Kurumsal Sorumluluk',
  ],
  'Destek': [
    'İletişim',
    'Teklif Al',
    'Portal Girişi',
    'SSS',
    'Gizlilik Politikası',
    'Kullanım Koşulları',
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden" style={{ background: '#03050A' }}>
      {/* Top border */}
      <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(214,176,74,0.5), transparent)' }} />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]" style={{ background: 'radial-gradient(ellipse, rgba(214,176,74,0.04) 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10">
        {/* Main footer content */}
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
            {/* Brand column */}
            <div className="lg:col-span-2">
              {/* Logo */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12">
                  <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
                    <polygon points="24,4 38,13 38,35 24,44 10,35 10,13" fill="none" stroke="#D6B04A" strokeWidth="1.5" opacity="0.7"/>
                    <polygon points="24,10 33,17 33,31 24,38 15,31 15,17" fill="none" stroke="#D6B04A" strokeWidth="1" opacity="0.4"/>
                    <text x="24" y="28" textAnchor="middle" fill="#D6B04A" fontSize="11" fontFamily="Cormorant Garamond, serif" fontWeight="700">NG</text>
                  </svg>
                </div>
                <div>
                  <div
                    className="text-base font-semibold tracking-widest uppercase"
                    style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7', letterSpacing: '0.2em' }}
                  >
                    NEW GLOBAL
                  </div>
                  <div className="text-xs tracking-[0.5em] uppercase" style={{ color: '#D6B04A' }}>
                    GROUP
                  </div>
                </div>
              </div>

              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif', maxWidth: '280px' }}
              >
                Türkiye'nin lider kurumsal hizmet sağlayıcısı. 15 yılı aşkın deneyim, 500+ kurumsal müşteri, 47 il kapsamı.
              </p>

              {/* Certifications */}
              <div className="flex flex-wrap gap-2 mb-6">
                {['ISO 9001', 'ISO 14001', 'OHSAS 18001'].map(cert => (
                  <span
                    key={cert}
                    className="text-xs px-2 py-1 rounded"
                    style={{
                      background: 'rgba(214,176,74,0.08)',
                      border: '1px solid rgba(214,176,74,0.2)',
                      color: '#D6B04A',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    {cert}
                  </span>
                ))}
              </div>

              {/* Social */}
              <div className="flex gap-3">
                {[
                  {
                    name: 'LinkedIn',
                    icon: (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                        <circle cx="4" cy="4" r="2"/>
                      </svg>
                    ),
                  },
                  {
                    name: 'Instagram',
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                        <circle cx="12" cy="12" r="4"/>
                        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                      </svg>
                    ),
                  },
                  {
                    name: 'Twitter',
                    icon: (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                      </svg>
                    ),
                  },
                ].map((social) => (
                  <motion.a
                    key={social.name}
                    href="#"
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      color: '#9EA7B3',
                    }}
                    whileHover={{
                      background: 'rgba(214,176,74,0.1)',
                      borderColor: 'rgba(214,176,74,0.3)',
                      color: '#D6B04A',
                      y: -2,
                    }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Links columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4
                  className="text-sm font-semibold mb-5"
                  style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
                >
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-xs transition-all duration-200 hover:translate-x-1 inline-block"
                        style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = '#D6B04A'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = '#9EA7B3'; }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          <div className="container mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p
              className="text-xs"
              style={{ color: 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif' }}
            >
              © {year} New Global Group A.Ş. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-4">
              {['Gizlilik Politikası', 'Çerez Politikası', 'KVKK'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-xs transition-colors duration-200"
                  style={{ color: 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#9EA7B3'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(158,167,179,0.5)'; }}
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#4CAF50' }} />
              <span className="text-xs" style={{ color: 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif' }}>
                Tüm sistemler aktif
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
