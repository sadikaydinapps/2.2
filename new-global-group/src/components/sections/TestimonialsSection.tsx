'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const testimonials = [
  {
    id: 1,
    name: 'Ahmet Öztürk',
    title: 'Genel Müdür',
    company: 'Forum İstanbul AVM',
    sector: 'Perakende',
    rating: 5,
    text: 'Önceki tedarikçiyle yaşadığımız güvenlik açıklarını kapatmak için NGG\'ye başvurduk. Geçişten 3 ay sonra müşteri şikâyetlerimiz sıfıra indi. Aynı dönemde hizmet maliyetimiz %19 düştü. Bu ikisi aynı anda nadiren gerçekleşir.',
    color: '#D6B04A',
  },
  {
    id: 2,
    name: 'Dr. Selin Çelik',
    title: 'Hastane Müdürü',
    company: 'Acıbadem Hastanesi Şişli',
    sector: 'Sağlık',
    rating: 5,
    text: 'Hastane ortamında bir temizlik hatası enfeksiyon anlamına gelir. NGG\'nin steril temizlik protokolleri ve kriz müdahale kapasitesi, JCI denetimlerimizde bizi ciddi bir riskten korudu. Sözleşme değil, ortaklık bu.',
    color: '#93C5FD',
  },
  {
    id: 3,
    name: 'Murat Baran',
    title: 'Tesis Direktörü',
    company: 'Hilton İstanbul Bomonti',
    sector: 'Otelcilik',
    rating: 5,
    text: 'Beş yıldızlı konaklamada ziyaretçi beklentisi sınır tanımıyor. NGG sadece standartları karşılamakla kalmıyor — gerçek zamanlı raporlama sistemleriyle hangi noktada ne yapıldığını anlık görmemizi sağlıyor. Bu şeffaflık priceless.',
    color: '#6EE7B7',
  },
  {
    id: 4,
    name: 'Emre Kılıç',
    title: 'İdari Direktör',
    company: 'Torunlar GYO — Nidapark',
    sector: 'GYO',
    rating: 5,
    text: '12 lokasyonu tek sözleşmeyle yönetmek kulağa teoride basit gelir. Pratikte koordinasyon cehennemidir — NGG olmadan. Dijital portal ve tek nokta iletişim modeliyle idari yüküm %60 azaldı.',
    color: '#FDA4AF',
  },
  {
    id: 5,
    name: 'Hasan Güler',
    title: 'Fabrika Genel Müdürü',
    company: 'Bosch Türkiye — Bursa Tesisi',
    sector: 'Sanayi',
    rating: 5,
    text: 'Alman merkez yönetimimiz Türkiye tesislerimizin güvenlik standartlarını bağımsız olarak denetledi. NGG\'nin süreç disiplini ve ISO dokümantasyonu Avrupa standartlarını karşıladı. Beklediğimizden daha iyi bir sonuç.',
    color: '#C4B5FD',
  },
  {
    id: 6,
    name: 'Nilüfer Arslan',
    title: 'Koordinatör',
    company: 'Sabancı Holding Merkez Ofis',
    sector: 'Holding',
    rating: 5,
    text: 'Holding yapısında güvenlik açığı mali değil, itibar kaybıdır. NGG\'nin çok lokasyonlu yönetim modeli ve üst düzey personel profili, hem Yönetim Kurulu\'nun hem de iştiraklerin güvenini kazandı. 4. yılımızdayız.',
    color: '#D6B04A',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg key={i} viewBox="0 0 12 12" fill={i < rating ? '#D6B04A' : 'none'} className="w-3 h-3">
          <path d="M6 1L7.5 4.5H11L8.5 6.5L9.5 10L6 8L2.5 10L3.5 6.5L1 4.5H4.5L6 1Z" stroke="#D6B04A" strokeWidth="0.8"/>
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive(prev => (prev + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="relative section-padding overflow-hidden" style={{ background: '#05070B' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(214,176,74,0.04) 0%, transparent 70%)' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">500 Kurumun Sesi</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
              Biz Söylemedik.<br />
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Müşterilerimiz Söyledi.</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              Türkiye'nin en köklü kurumlarından unfiltered geribildirimler. Düzenlenmiş değil, alıntılanmış.
            </p>
          </RevealText>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative rounded-3xl p-10"
              style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${testimonials[active].color}20`, boxShadow: `0 20px 60px rgba(0,0,0,0.3), 0 0 40px ${testimonials[active].color}06` }}
            >
              {/* Big quote mark */}
              <div className="absolute top-6 left-8 text-9xl font-serif leading-none opacity-06" style={{ color: testimonials[active].color, fontFamily: 'Georgia, serif', opacity: 0.06, lineHeight: 1 }}>
                "
              </div>

              <div className="mb-6"><StarRating rating={testimonials[active].rating} /></div>

              <p className="text-lg leading-relaxed mb-8 relative z-10" style={{ color: '#D0D5DD', fontFamily: 'Inter, sans-serif' }}>
                {testimonials[active].text}
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
                    style={{ background: `${testimonials[active].color}20`, border: `2px solid ${testimonials[active].color}40`, color: testimonials[active].color, fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {testimonials[active].name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}>
                      {testimonials[active].name}
                    </div>
                    <div className="text-sm" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                      {testimonials[active].title} · {testimonials[active].company}
                    </div>
                  </div>
                </div>
                <span className="text-xs px-3 py-1 rounded-full" style={{ background: `${testimonials[active].color}10`, border: `1px solid ${testimonials[active].color}30`, color: testimonials[active].color, fontFamily: 'Inter, sans-serif' }}>
                  {testimonials[active].sector}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnails */}
        <div className="flex flex-wrap justify-center gap-3">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300"
              style={{ background: active === i ? `${t.color}10` : 'rgba(255,255,255,0.03)', border: active === i ? `1px solid ${t.color}28` : '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: active === i ? `${t.color}20` : 'rgba(255,255,255,0.05)', color: active === i ? t.color : '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                {t.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-medium" style={{ color: active === i ? '#F7F7F7' : '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                  {t.name.split(' ')[0]}
                </div>
                <div className="text-xs" style={{ color: active === i ? t.color : 'rgba(158,167,179,0.45)', fontFamily: 'Inter, sans-serif' }}>
                  {t.sector}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
