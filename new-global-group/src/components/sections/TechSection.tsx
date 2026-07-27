'use client';

import { motion } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const techCategories = [
  {
    title: 'Yapay Zeka & Analitik',
    color: '#D6B04A',
    items: [
      { name: 'AI Anomali Tespiti', desc: 'Kamera görüntülerinde gerçek zamanlı tehdit analizi' },
      { name: 'Prediktif Bakım', desc: 'Ekipman arızalarını önceden tahmin etme' },
      { name: 'NLP Raporlama', desc: 'Otomatik doğal dil raporlaması' },
      { name: 'Davranış Analizi', desc: 'Personel performansı akıllı değerlendirmesi' },
    ],
  },
  {
    title: 'IoT & Sensör Ağı',
    color: '#93C5FD',
    items: [
      { name: 'Akıllı Bina Sensörleri', desc: '10.000+ aktif IoT sensör ile anlık takip' },
      { name: 'Temizlik Sensörleri', desc: 'Hijyen ve doluluk oranı otomatik izleme' },
      { name: 'Enerji Yönetimi', desc: 'Gerçek zamanlı enerji optimizasyonu' },
      { name: 'Çevre Kalitesi', desc: 'Hava kalitesi ve gürültü izleme' },
    ],
  },
  {
    title: 'Dijital Platform',
    color: '#6EE7B7',
    items: [
      { name: 'NGG Yönetim Portalı', desc: 'Tüm operasyonları tek ekrandan yönetin' },
      { name: 'Mobil Uygulama', desc: 'iOS & Android gerçek zamanlı kontrol' },
      { name: 'API Entegrasyon', desc: 'ERP ve İK sistemlerinizle tam entegrasyon' },
      { name: 'Raporlama Paneli', desc: 'Özelleştirilebilir KPI dashboard' },
    ],
  },
  {
    title: 'Güvenlik Teknolojileri',
    color: '#FDA4AF',
    items: [
      { name: '4K IP Kamera Sistemleri', desc: 'Geniş alan ve gece görüşlü kamera ağı' },
      { name: 'Biyometrik Erişim', desc: 'Yüz tanıma ve parmak izi kontrol sistemleri' },
      { name: 'Drone Gözetim', desc: 'Dış alan güvenliği için otonom drone' },
      { name: 'ANPR Sistemleri', desc: 'Araç plaka tanıma ve kayıt sistemi' },
    ],
  },
];

export default function TechSection() {
  return (
    <section id="technology" className="relative section-padding overflow-hidden" style={{ background: '#0D1320' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.04) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]" style={{ background: 'radial-gradient(ellipse, rgba(214,176,74,0.06) 0%, transparent 70%)' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">Altyapımız</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2
              className="text-5xl lg:text-6xl font-bold mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
            >
              Teknoloji{' '}
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Altyapısı</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              Yapay zeka, IoT ve büyük veri teknolojileriyle sektörü dönüştürüyoruz.
              Rakiplerimizden 5 yıl önde olan dijital altyapımız ile operasyonlarınız
              daha akıllı, daha güvenli ve daha verimli.
            </p>
          </RevealText>
        </div>

        {/* Tech grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {techCategories.map((cat, i) => (
            <RevealText key={cat.title} delay={i * 0.1}>
              <motion.div
                className="rounded-2xl p-6 group"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
                whileHover={{
                  background: 'rgba(255,255,255,0.05)',
                  borderColor: `${cat.color}30`,
                }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: cat.color, boxShadow: `0 0 10px ${cat.color}` }}
                  />
                  <h3
                    className="text-lg font-bold"
                    style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
                  >
                    {cat.title}
                  </h3>
                </div>

                {/* Items */}
                <div className="space-y-3">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-start gap-3 p-3 rounded-xl transition-all duration-200"
                      style={{ background: 'rgba(255,255,255,0.02)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = `${cat.color}08`; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
                    >
                      <div
                        className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: `${cat.color}15`, border: `1px solid ${cat.color}30` }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: cat.color }} />
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-0.5" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}>
                          {item.name}
                        </div>
                        <div className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </RevealText>
          ))}
        </div>

        {/* Tech stack showcase */}
        <RevealText>
          <div
            className="rounded-2xl p-8 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(214,176,74,0.06) 0%, rgba(5,7,11,0.8) 100%)',
              border: '1px solid rgba(214,176,74,0.15)',
            }}
          >
            <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
              NGG Dijital Yönetim Portalı
            </h3>
            <p className="text-sm mb-6" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              Tüm operasyonlarınızı tek ekrandan gerçek zamanlı yönetin. 7/24 erişim, özelleştirilmiş raporlar, anlık bildirimler.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Gerçek Zamanlı Dashboard', 'Mobil Uygulama', 'API Entegrasyon', 'Otomatik Raporlama', 'SLA Takibi', 'Personel Konum İzleme'].map((feature) => (
                <span
                  key={feature}
                  className="px-4 py-2 rounded-lg text-xs font-medium"
                  style={{
                    background: 'rgba(214,176,74,0.08)',
                    border: '1px solid rgba(214,176,74,0.2)',
                    color: '#D6B04A',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </RevealText>
      </div>
    </section>
  );
}
