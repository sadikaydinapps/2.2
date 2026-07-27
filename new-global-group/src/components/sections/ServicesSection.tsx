'use client';

import { useRef, MouseEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const services = [
  {
    id: '01',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(214,176,74,0.2)" strokeWidth="1"/>
        <path d="M24 8L36 16V32L24 40L12 32V16L24 8Z" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.05)"/>
        <path d="M24 16L30 20V28L24 32L18 28V20L24 16Z" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.1)"/>
        <circle cx="24" cy="24" r="3" fill="#D6B04A"/>
      </svg>
    ),
    title: 'Profesyonel Güvenlik',
    shortTitle: 'GÜVENLİK',
    desc: 'ISO sertifikalı güvenlik protokolleri, ileri teknoloji ekipmanlar ve özel eğitimli personel ile kurumunuzun tüm güvenlik ihtiyaçlarını karşılıyoruz.',
    features: ['Silahsız / Silahlı Koruma', 'VIP Koruma Hizmetleri', 'Elektronik Güvenlik Sistemleri', 'Güvenlik Danışmanlığı', 'Risk Analizi & Değerlendirme'],
    color: 'rgba(214,176,74,0.12)',
    borderColor: 'rgba(214,176,74,0.3)',
  },
  {
    id: '02',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(214,176,74,0.2)" strokeWidth="1"/>
        <path d="M16 20C16 16 20 14 24 14C28 14 32 16 32 20" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 30C14 24 20 22 24 22C28 22 34 24 36 30" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="14" r="4" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.1)"/>
        <path d="M18 36H30" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M20 36V38" stroke="#D6B04A" strokeWidth="1" strokeLinecap="round"/>
        <path d="M28 36V38" stroke="#D6B04A" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Profesyonel Temizlik',
    shortTitle: 'TEMİZLİK',
    desc: 'Endüstriyel ekipmanlar ve çevre dostu ürünlerle, en yüksek hijyen standartlarında kapsamlı temizlik ve dezenfeksiyon hizmetleri.',
    features: ['Endüstriyel Temizlik', 'Cephe & Cam Temizliği', 'Hijyenik Dezenfeksiyon', 'Çevre Dostu Ürünler', 'Periyodik Bakım Programları'],
    color: 'rgba(100,180,255,0.06)',
    borderColor: 'rgba(100,180,255,0.2)',
  },
  {
    id: '03',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(214,176,74,0.2)" strokeWidth="1"/>
        <rect x="14" y="18" width="20" height="16" rx="2" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.05)"/>
        <path d="M20 18V16C20 14.9 20.9 14 22 14H26C27.1 14 28 14.9 28 16V18" stroke="#D6B04A" strokeWidth="1.5"/>
        <line x1="14" y1="26" x2="34" y2="26" stroke="#D6B04A" strokeWidth="1"/>
        <circle cx="24" cy="30" r="2" stroke="#D6B04A" strokeWidth="1" fill="rgba(214,176,74,0.2)"/>
      </svg>
    ),
    title: 'Personel Tedariki',
    shortTitle: 'PERSONEL',
    desc: 'Özel seçim kriterleri, kapsamlı eğitim programları ve sürekli denetimle en nitelikli personeli kurumunuza kazandırıyoruz.',
    features: ['Özel Seçim Süreci', 'Kapsamlı Eğitim', 'Sürekli Denetim & Değerlendirme', 'Yedek Personel Havuzu', 'Bordro & İK Yönetimi'],
    color: 'rgba(180,100,255,0.06)',
    borderColor: 'rgba(180,100,255,0.2)',
  },
  {
    id: '04',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(214,176,74,0.2)" strokeWidth="1"/>
        <rect x="12" y="28" width="24" height="10" rx="1" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.05)"/>
        <rect x="16" y="20" width="16" height="8" rx="1" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.05)"/>
        <rect x="20" y="14" width="8" height="6" rx="1" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.1)"/>
        <path d="M24 10V14" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Tesis Yönetimi',
    shortTitle: 'TESİS',
    desc: 'Binanızın tüm teknik, operasyonel ve idari ihtiyaçlarını proaktif bir yaklaşımla yönetiyoruz. Kesintisiz ve verimli tesis işletimi sağlıyoruz.',
    features: ['Teknik Bakım & Onarım', 'Enerji Yönetimi', 'Acil Durum Planlaması', 'Çevre Yönetimi', 'Dijital Tesis Takibi'],
    color: 'rgba(100,255,180,0.05)',
    borderColor: 'rgba(100,255,180,0.2)',
  },
  {
    id: '05',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(214,176,74,0.2)" strokeWidth="1"/>
        <path d="M16 24L20 28L32 16" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="24" cy="24" r="10" stroke="rgba(214,176,74,0.3)" strokeWidth="1" strokeDasharray="3 3"/>
      </svg>
    ),
    title: 'Kurumsal Danışmanlık',
    shortTitle: 'DANIŞMANLIK',
    desc: 'Alanında uzman danışmanlarımızla kurumsal süreçlerinizi optimize ediyor, operasyonel verimliliğinizi maksimum düzeye çıkarıyoruz.',
    features: ['Süreç Optimizasyonu', 'Maliyet Analizi & Tasarrufu', 'Standart Geliştirme', 'Denetim & Uyum', 'Stratejik Planlama'],
    color: 'rgba(255,200,100,0.05)',
    borderColor: 'rgba(255,200,100,0.2)',
  },
  {
    id: '06',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(214,176,74,0.2)" strokeWidth="1"/>
        <rect x="14" y="16" width="20" height="14" rx="2" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.05)"/>
        <path d="M18 30L16 36H32L30 30" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="20" y1="36" x2="28" y2="36" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="22" r="3" stroke="#D6B04A" strokeWidth="1" fill="rgba(214,176,74,0.2)"/>
      </svg>
    ),
    title: 'Teknoloji Çözümleri',
    shortTitle: 'TEKNOLOJİ',
    desc: 'Yapay zeka destekli akıllı bina sistemleri, IoT çözümleri ve dijital yönetim platformlarıyla kurumunuzu geleceğe taşıyoruz.',
    features: ['Akıllı Bina Sistemleri', 'IoT & Otomasyon', 'AI Destekli Analizler', 'Dijital Yönetim Portalı', 'Gerçek Zamanlı Raporlama'],
    color: 'rgba(214,176,74,0.08)',
    borderColor: 'rgba(214,176,74,0.3)',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1200px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`;
    card.style.boxShadow = `${-x * 20}px ${-y * 20}px 40px rgba(0,0,0,0.3), 0 0 30px ${service.color}`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg) scale(1)';
    card.style.boxShadow = 'none';
    card.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    setTimeout(() => {
      if (card) card.style.transition = '';
    }, 500);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-2xl p-8 cursor-pointer group"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: `1px solid rgba(255,255,255,0.07)`,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.1s ease',
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      whileHover={{ borderColor: service.borderColor }}
    >
      {/* Number */}
      <div
        className="absolute top-6 right-6 text-xs font-mono"
        style={{ color: 'rgba(158,167,179,0.3)', fontFamily: 'Inter, sans-serif', letterSpacing: '0.1em' }}
      >
        {service.id}
      </div>

      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${service.color} 0%, transparent 60%)` }}
      />

      {/* Icon */}
      <div className="mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1">
        {service.icon}
      </div>

      {/* Category label */}
      <div className="mb-2">
        <span
          className="text-xs font-semibold tracking-widest"
          style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif', letterSpacing: '0.2em' }}
        >
          {service.shortTitle}
        </span>
      </div>

      {/* Title */}
      <h3
        className="text-xl font-bold mb-3 transition-colors duration-300"
        style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        className="text-sm leading-relaxed mb-6"
        style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
      >
        {service.desc}
      </p>

      {/* Features */}
      <ul className="space-y-2">
        {service.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#D6B04A' }} />
            <span className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* Hover arrow */}
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" style={{ color: '#D6B04A' }}>
          <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      {/* Animated border bottom */}
      <div
        className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${service.borderColor}, transparent)` }}
      />
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative section-padding overflow-hidden" style={{ background: '#0D1320' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(214,176,74,0.04) 0%, transparent 70%)' }} />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">Neler Sunuyoruz</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2
              className="text-5xl lg:text-6xl font-bold mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
            >
              Entegre Kurumsal{' '}
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Hizmetler</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p
              className="text-base max-w-2xl mx-auto leading-relaxed"
              style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
            >
              Tek çatı altında kapsamlı kurumsal hizmet çözümleri. Güvenlikten temizliğe,
              personel tedariğinden tesis yönetimine kadar her ihtiyacınıza profesyonel yanıt.
            </p>
          </RevealText>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
