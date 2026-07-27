'use client';

import { motion } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const reasons = [
  {
    icon: '🏅',
    title: 'ISO Sertifikalı Kalite',
    desc: 'ISO 9001:2015, ISO 14001 ve OHSAS 18001 sertifikalarımızla uluslararası kalite standartlarını garanti ediyoruz.',
  },
  {
    icon: '⚡',
    title: '7/24 Kesintisiz Hizmet',
    desc: 'Acil durum müdahale ekiplerimiz ve 7/24 aktif operasyon merkezimizle hiçbir zaman hizmet kesintisi yaşanmaz.',
  },
  {
    icon: '🤖',
    title: 'Teknoloji Entegrasyonu',
    desc: 'AI destekli takip sistemleri, IoT sensörler ve dijital yönetim platformuyla operasyonlarınızı gerçek zamanlı izleyin.',
  },
  {
    icon: '📊',
    title: 'Şeffaf Raporlama',
    desc: 'Aylık performans raporları, KPI takibi ve müşteri portalıyla tüm operasyonlarınızı anlık takip edin.',
  },
  {
    icon: '🌱',
    title: 'Çevre Dostu Yaklaşım',
    desc: 'Sürdürülebilir ürünler, yeşil temizlik teknolojileri ve karbon ayak izi takibiyle çevresel sorumluluğumuzu yerine getiriyoruz.',
  },
  {
    icon: '🔒',
    title: 'Veri Güvenliği',
    desc: 'Kurumsal gizlilik sözleşmeleri, ISO 27001 uyumlu sistemler ve personel güvenilirlik taramasıyla verileriniz güvende.',
  },
  {
    icon: '📋',
    title: 'Özelleştirilmiş SLA',
    desc: 'Her müşteri için özel hizmet seviyesi anlaşması hazırlıyoruz. Sözleşme dışı durumlarda tam maliyet iadesi taahhüdü veriyoruz.',
  },
  {
    icon: '🏆',
    title: 'Ödüllü Hizmet Kalitesi',
    desc: '3 yıl üst üste "Yılın En İyi Kurumsal Hizmet Sağlayıcısı" ödülüne layık görülen sektör lideri deneyim.',
  },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="relative section-padding overflow-hidden" style={{ background: '#05070B' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(214,176,74,0.04) 0%, transparent 70%)' }} />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: heading */}
          <div>
            <RevealText>
              <SectionLabel className="mb-6">Neden New Global Group</SectionLabel>
            </RevealText>
            <RevealText delay={0.1}>
              <h2
                className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
              >
                Rakiplerimizden{' '}
                <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>
                  Farkımız
                </span>{' '}
                Ne?
              </h2>
            </RevealText>
            <RevealText delay={0.2}>
              <p className="text-base leading-relaxed mb-8" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                15 yılı aşkın tecrübe, 500+ kurumsal müşteri ve 12.000+ profesyonel kadromuzla
                sektörün standardını biz belirliyoruz.
              </p>
            </RevealText>

            {/* Large stat */}
            <RevealText delay={0.3}>
              <div
                className="rounded-2xl p-8"
                style={{ background: 'rgba(214,176,74,0.06)', border: '1px solid rgba(214,176,74,0.2)' }}
              >
                <div className="text-7xl font-bold mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#D6B04A' }}>
                  98%
                </div>
                <div className="text-sm" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                  Müşteri Yenileme Oranı — Müşterilerimizin <strong style={{ color: '#F7F7F7' }}>%98'i</strong> her yıl sözleşmelerini yeniliyor.
                </div>
              </div>
            </RevealText>
          </div>

          {/* Right: reasons grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((reason, i) => (
              <RevealText key={reason.title} delay={i * 0.07}>
                <motion.div
                  className="p-5 rounded-2xl group cursor-pointer"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                  whileHover={{
                    background: 'rgba(255,255,255,0.06)',
                    borderColor: 'rgba(214,176,74,0.2)',
                    y: -4,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-2xl mb-3 block">{reason.icon}</span>
                  <h4
                    className="text-sm font-semibold mb-2"
                    style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}
                  >
                    {reason.title}
                  </h4>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
                  >
                    {reason.desc}
                  </p>
                </motion.div>
              </RevealText>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
