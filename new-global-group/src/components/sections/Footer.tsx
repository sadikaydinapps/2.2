'use client';

import { motion } from 'framer-motion';

const footerLinks = {
  'Hizmetler': [
    { label: 'Profesyonel Güvenlik', href: '#services' },
    { label: 'Profesyonel Temizlik', href: '#services' },
    { label: 'Personel Tedariki', href: '#services' },
    { label: 'Tesis Yönetimi', href: '#services' },
    { label: 'Kurumsal Danışmanlık', href: '#services' },
    { label: 'Teknoloji Çözümleri', href: '#services' },
  ],
  'Sektörler': [
    { label: 'Holdingler & Konglomeralar', href: '#sectors' },
    { label: 'Fabrikalar & Sanayi', href: '#sectors' },
    { label: 'Alışveriş Merkezleri', href: '#sectors' },
    { label: 'Oteller & Konaklama', href: '#sectors' },
    { label: 'Hastaneler & Klinikler', href: '#sectors' },
    { label: 'İş Merkezleri & Plazalar', href: '#sectors' },
  ],
  'Kurumsal': [
    { label: 'Hakkımızda', href: '#about' },
    { label: 'Yönetim Kadrosu', href: '#team' },
    { label: 'Sertifikalar', href: '#certificates' },
    { label: 'Teknoloji Altyapısı', href: '#technology' },
    { label: 'Sık Sorulan Sorular', href: '#faq' },
    { label: 'İletişim', href: '#contact' },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden" style={{ background: '#03050A' }}>
      <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(214,176,74,0.5), transparent)' }} />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-08" style={{ backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]" style={{ background: 'radial-gradient(ellipse, rgba(214,176,74,0.04) 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">

            {/* Brand */}
            <div className="lg:col-span-3">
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
                  <div className="text-base font-semibold tracking-widest uppercase" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7', letterSpacing: '0.2em' }}>
                    NEW GLOBAL
                  </div>
                  <div className="text-xs tracking-[0.5em] uppercase" style={{ color: '#D6B04A' }}>GROUP</div>
                </div>
              </div>

              {/* Tagline */}
              <p className="text-sm leading-relaxed mb-3" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif', maxWidth: '360px' }}>
                Büyük kurumların operasyonlarını disiplin, teknoloji ve sorumlulukla yönetiyoruz. Türkiye genelinde 500+ kurumsal müşteri, 47 il, 12.000+ uzman personel.
              </p>
              <p className="text-xs italic mb-8" style={{ color: 'rgba(214,176,74,0.6)', fontFamily: 'Cormorant Garamond, serif' }}>
                "Kurumunuz büyürken operasyonunuz sizi durdurmayacak."
              </p>

              {/* Certs */}
              <div className="flex flex-wrap gap-2 mb-8">
                {['ISO 9001:2015', 'ISO 14001', 'OHSAS 18001', 'TS 12514'].map(cert => (
                  <span key={cert} className="text-xs px-2.5 py-1 rounded" style={{ background: 'rgba(214,176,74,0.07)', border: '1px solid rgba(214,176,74,0.18)', color: '#D6B04A', fontFamily: 'Inter, sans-serif' }}>
                    {cert}
                  </span>
                ))}
              </div>

              {/* Social */}
              <div className="flex gap-3">
                {[
                  { name: 'LinkedIn', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg> },
                  { name: 'Instagram', icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg> },
                  { name: 'X / Twitter', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
                ].map(social => (
                  <motion.a key={social.name} href="#" className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#9EA7B3' }}
                    whileHover={{ background: 'rgba(214,176,74,0.1)', borderColor: 'rgba(214,176,74,0.3)', color: '#D6B04A', y: -2 }}>
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-sm font-semibold mb-5" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}>
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map(link => (
                    <li key={link.label}>
                      <button
                        onClick={() => scrollTo(link.href)}
                        className="text-xs transition-all duration-200 hover:translate-x-1 text-left"
                        style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
                        onMouseEnter={e => { e.currentTarget.style.color = '#D6B04A'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = '#9EA7B3'; }}
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs" style={{ color: 'rgba(158,167,179,0.45)', fontFamily: 'Inter, sans-serif' }}>
              © {year} New Global Group A.Ş. — Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-5">
              {['KVKK Aydınlatma Metni', 'Gizlilik Politikası', 'Çerez Yönetimi'].map(item => (
                <a key={item} href="#" className="text-xs transition-colors duration-200" style={{ color: 'rgba(158,167,179,0.45)', fontFamily: 'Inter, sans-serif' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#9EA7B3'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(158,167,179,0.45)'; }}>
                  {item}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#4CAF50' }} />
              <span className="text-xs" style={{ color: 'rgba(158,167,179,0.4)', fontFamily: 'Inter, sans-serif' }}>
                Tüm sistemler aktif
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
