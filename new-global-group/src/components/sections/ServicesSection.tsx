'use client';

import { useRef, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const services = [
  {
    id: '01',
    shortTitle: 'GÜVENLİK',
    title: 'Profesyonel Güvenlik Hizmetleri',
    tagline: 'Görünür Güç. Ölçülmüş Risk.',
    desc: 'Tespit değil, önleme. Tepki değil, hazırlık. Kurumunuzun fiziksel ve elektronik güvenlik zincirini uçtan uca yönetiyor; sizi tehditten değil, risk ihtimalinden koruyan sistemler kuruyoruz.',
    features: ['Silahlı & Silahsız Koruma', 'VIP & Yönetici Güvenliği', 'Kamera & Erişim Kontrol Sistemleri', 'Periyodik Güvenlik Risk Analizi', 'Drone Destekli Dış Alan Gözetimi'],
    cta: 'Güvenlik Keşfi Talep Et',
    color: 'rgba(214,176,74,0.12)',
    borderColor: 'rgba(214,176,74,0.35)',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(214,176,74,0.2)" strokeWidth="1"/>
        <path d="M24 8L36 16V32L24 40L12 32V16L24 8Z" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.05)"/>
        <path d="M24 16L30 20V28L24 32L18 28V20L24 16Z" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.1)"/>
        <circle cx="24" cy="24" r="3" fill="#D6B04A"/>
      </svg>
    ),
  },
  {
    id: '02',
    shortTitle: 'TEMİZLİK',
    title: 'Profesyonel Temizlik Hizmetleri',
    tagline: 'Hijyen Bir Tercih Değil, Zorunluluktur.',
    desc: 'Görünüşte temiz ile gerçekten steril arasındaki fark sistemdedir. Endüstriyel ekipmanlarımız, sertifikalı ürünlerimiz ve denetim protokollerimizle uluslararası hijyen standartlarını her m²\'de karşılıyoruz.',
    features: ['Endüstriyel & Ağır Sanayi Temizliği', 'Cephe, Cam & Yüksek İrtifa', 'Steril Alan & Medikal Dezenfeksiyon', 'Robotik Temizlik Sistemleri', 'Çevre Dostu Sertifikalı Ürünler'],
    cta: 'Temizlik Planı Oluştur',
    color: 'rgba(100,200,255,0.07)',
    borderColor: 'rgba(100,200,255,0.25)',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(100,200,255,0.2)" strokeWidth="1"/>
        <path d="M16 20C16 16 20 14 24 14C28 14 32 16 32 20" stroke="#6EC8FF" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 30C14 24 20 22 24 22C28 22 34 24 36 30" stroke="#6EC8FF" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="14" r="4" stroke="#6EC8FF" strokeWidth="1.5" fill="rgba(110,200,255,0.1)"/>
        <path d="M18 36H30" stroke="#6EC8FF" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M20 36V38M28 36V38" stroke="#6EC8FF" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: '03',
    shortTitle: 'PERSONEL',
    title: 'Personel Tedarik Hizmetleri',
    tagline: 'Doğru İnsan. Doğru Pozisyon. Her Zaman.',
    desc: 'Personel temin etmiyoruz — kurumunuz için doğru insan profilini seçiyor, eğitiyor ve sahaya sürüyoruz. Her pozisyon için arka plan taraması, teknik eğitim ve sürekli performans izleme standardımızdır.',
    features: ['Pozisyona Özel Seçim Kriterleri', 'Kapsamlı Güvenlik & Yeterlilik Taraması', 'Sektöre Özel Teknik Eğitim', '7/24 Yedek Personel Havuzu', 'Bordro, SGK & İK Yönetimi'],
    cta: 'Personel İhtiyacınızı Aktarın',
    color: 'rgba(180,100,255,0.07)',
    borderColor: 'rgba(180,100,255,0.25)',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(180,100,255,0.2)" strokeWidth="1"/>
        <rect x="14" y="18" width="20" height="16" rx="2" stroke="#B464FF" strokeWidth="1.5" fill="rgba(180,100,255,0.06)"/>
        <path d="M20 18V16C20 14.9 20.9 14 22 14H26C27.1 14 28 14.9 28 16V18" stroke="#B464FF" strokeWidth="1.5"/>
        <line x1="14" y1="26" x2="34" y2="26" stroke="#B464FF" strokeWidth="1"/>
        <circle cx="24" cy="30" r="2" stroke="#B464FF" strokeWidth="1" fill="rgba(180,100,255,0.2)"/>
      </svg>
    ),
  },
  {
    id: '04',
    shortTitle: 'TESİS',
    title: 'Tesis Yönetimi',
    tagline: 'Binanız Çalışırken Siz Büyüyün.',
    desc: 'Teknik arıza, enerji israfı ve operasyonel aksaklık — hepsi maliyet. Entegre tesis yönetim modelimizle bu maliyetleri önceden tespit ediyor, sistematik olarak ortadan kaldırıyoruz.',
    features: ['Önleyici Teknik Bakım Programı', 'Enerji Verimliliği & Maliyet Optimizasyonu', 'Acil Durum Müdahale Protokolleri', 'Dijital Tesis Yönetim Sistemi', 'Kiracı & Çevre Yönetimi'],
    cta: 'Tesis Analizi Talep Et',
    color: 'rgba(100,255,180,0.06)',
    borderColor: 'rgba(100,255,180,0.25)',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(100,255,180,0.2)" strokeWidth="1"/>
        <rect x="12" y="28" width="24" height="10" rx="1" stroke="#64FFB4" strokeWidth="1.5" fill="rgba(100,255,180,0.05)"/>
        <rect x="16" y="20" width="16" height="8" rx="1" stroke="#64FFB4" strokeWidth="1.5" fill="rgba(100,255,180,0.05)"/>
        <rect x="20" y="14" width="8" height="6" rx="1" stroke="#64FFB4" strokeWidth="1.5" fill="rgba(100,255,180,0.1)"/>
        <path d="M24 10V14" stroke="#64FFB4" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: '05',
    shortTitle: 'DANIŞMANLIK',
    title: 'Kurumsal Danışmanlık',
    tagline: 'Sorunun Adını Koyuyoruz. Sistemi Kuruyoruz.',
    desc: 'Hizmet alıyor ama verim göremiyorsanız, sorun tedarikçide değil yapıdadır. Operasyonel denetim, süreç tasarımı ve standart geliştirme alanlarında kurumunuzu en üst performansa taşıyoruz.',
    features: ['Operasyonel Denetim & Gap Analizi', 'Süreç Yeniden Tasarımı', 'Hizmet Standardı Geliştirme', 'KPI Tasarımı & Ölçüm Sistemi', 'Maliyet Azaltım Stratejileri'],
    cta: 'Danışmanlık Görüşmesi Ayarla',
    color: 'rgba(255,210,80,0.06)',
    borderColor: 'rgba(255,210,80,0.25)',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(255,210,80,0.2)" strokeWidth="1"/>
        <path d="M16 24L20 28L32 16" stroke="#FFD250" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="24" cy="24" r="10" stroke="rgba(255,210,80,0.3)" strokeWidth="1" strokeDasharray="3 3"/>
      </svg>
    ),
  },
  {
    id: '06',
    shortTitle: 'TEKNOLOJİ',
    title: 'Teknoloji Çözümleri',
    tagline: 'Kurumunuzu Dijital Çağa Taşıyoruz.',
    desc: 'Akıllı bina teknolojisi artık lüks değil, rekabet avantajıdır. Yapay zeka, IoT ve otomasyon sistemleriyle operasyonel görünürlüğünüzü artırırken maliyetlerinizi düşürüyoruz.',
    features: ['AI Destekli Güvenlik & Anomali Tespiti', 'IoT Sensör Ağı & Akıllı Bina Sistemi', 'Dijital Tesis Yönetim Portalı', 'Biyometrik Erişim & ANPR Sistemleri', 'Gerçek Zamanlı Analitik & Raporlama'],
    cta: 'Teknoloji Değerlendirmesi Al',
    color: 'rgba(214,176,74,0.08)',
    borderColor: 'rgba(214,176,74,0.3)',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="20" stroke="rgba(214,176,74,0.2)" strokeWidth="1"/>
        <rect x="14" y="16" width="20" height="14" rx="2" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.05)"/>
        <path d="M18 30L16 36H32L30 30" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="20" y1="36" x2="28" y2="36" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="22" r="3" stroke="#D6B04A" strokeWidth="1" fill="rgba(214,176,74,0.2)"/>
      </svg>
    ),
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
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg) scale(1)';
    card.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    setTimeout(() => { if (card) card.style.transition = ''; }, 500);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-2xl p-8 cursor-pointer group"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', transformStyle: 'preserve-3d', transition: 'transform 0.1s ease' }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      viewport={{ once: true }}
      whileHover={{ borderColor: service.borderColor }}
    >
      {/* Number */}
      <div className="absolute top-6 right-6 text-xs font-mono" style={{ color: 'rgba(158,167,179,0.25)', fontFamily: 'Inter, sans-serif', letterSpacing: '0.1em' }}>
        {service.id}
      </div>

      {/* Glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: `radial-gradient(circle at 50% 0%, ${service.color} 0%, transparent 60%)` }} />

      {/* Icon */}
      <div className="mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1">
        {service.icon}
      </div>

      {/* Label */}
      <div className="mb-1">
        <span className="text-xs font-semibold tracking-widest" style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif', letterSpacing: '0.2em' }}>
          {service.shortTitle}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
        {service.title}
      </h3>

      {/* Tagline */}
      <p className="text-sm font-medium mb-3 italic" style={{ color: '#D6B04A', fontFamily: 'Cormorant Garamond, serif' }}>
        {service.tagline}
      </p>

      {/* Description */}
      <p className="text-sm leading-relaxed mb-6" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
        {service.desc}
      </p>

      {/* Features */}
      <ul className="space-y-2 mb-6">
        {service.features.map(f => (
          <li key={f} className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#D6B04A' }} />
            <span className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>{f}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
        <span className="text-xs font-semibold" style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif' }}>{service.cta}</span>
        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" style={{ color: '#D6B04A' }}>
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <div className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(90deg, transparent, ${service.borderColor}, transparent)` }} />
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative section-padding overflow-hidden" style={{ background: '#0D1320' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(214,176,74,0.04) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">Hizmet Portföyümüz</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
              Altı Hizmet.<br />
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Tek Standart.</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-base max-w-xl mx-auto leading-relaxed" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              Her hizmet kategorisinde sektörün en yüksek standardını uyguluyoruz.
              Çünkü ortalama operasyon, kurumunuzu ortalama kılar.
            </p>
          </RevealText>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}
