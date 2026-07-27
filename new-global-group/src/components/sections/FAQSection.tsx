'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const faqs = [
  {
    q: 'Hangi büyüklükte kurumlara hizmet veriyorsunuz?',
    a: 'New Global Group, 100 kişilik orta ölçekli iş merkezlerinden 10.000+ kişilik büyük fabrika ve AVM\'lere kadar her ölçekte kuruma hizmet vermektedir. Ölçeğe göre özelleştirilmiş hizmet modeli sunuyoruz.',
  },
  {
    q: 'Hizmetleriniz hangi illeri kapsıyor?',
    a: 'Türkiye\'nin 47 ilinde aktif operasyon yapıyoruz. İstanbul, Ankara, İzmir, Bursa ve Antalya başta olmak üzere büyük sanayi ve ticaret merkezlerinin tamamında güçlü operasyonel varlığımız bulunmaktadır.',
  },
  {
    q: 'Sözleşme süresi ne kadar ve fesih koşulları nasıl?',
    a: 'Standart sözleşme süremiz 1 yıldır, ancak 6 aylık ve 2+ yıllık uzun dönem seçenekler de mevcuttur. Uzun dönem sözleşmelerde önemli fiyat avantajları sunuyoruz. 30 günlük önceden bildirimle fesih hakkı her iki tarafa da tanınmaktadır.',
  },
  {
    q: 'Acil durumlarda müdahale süreniz nedir?',
    a: '7/24 aktif operasyon merkezimiz sayesinde İstanbul içinde maksimum 45 dakika, diğer büyük illerde 2 saat içinde acil müdahale garantisi veriyoruz. Kritik tesisler için 24 saat sahadaki yedek ekip standart protokolümüzdür.',
  },
  {
    q: 'Personellerinizin eğitim ve sertifikasyon süreçleri nasıl?',
    a: 'Tüm personelimiz işe başlamadan önce minimum 3 haftalık teknik eğitim, sektöre özel sertifikasyon programı ve arka plan güvenilirlik taramasından geçmektedir. Her 6 ayda bir yenileme eğitimi zorunludur.',
  },
  {
    q: 'Fiyatlandırma nasıl belirleniyor?',
    a: 'Fiyatlandırma, hizmet kapsamı, personel sayısı, lokasyon ve sözleşme süresine göre belirleniyor. İlk keşif ve teklif hazırlığı tamamen ücretsizdir. Rekabetçi fiyatlarımız için lütfen teklif talep edin.',
  },
  {
    q: 'Dijital yönetim portalına nasıl erişebilirim?',
    a: 'Sözleşme imzalanmasının ardından size özel portal hesabı açılır. Web ve mobil uygulama üzerinden 7/24 anlık raporlara, personel konum takibine, KPI paneline ve iletişim kanallarına erişebilirsiniz.',
  },
  {
    q: 'ISO sertifikalarınız bağımsız kuruluşlar tarafından mı denetleniyor?',
    a: 'Evet. ISO 9001, ISO 14001 ve OHSAS 18001 sertifikalarımız Bureau Veritas, TÜV SÜD ve Lloyd\'s Register gibi uluslararası tanınırlığa sahip bağımsız denetim kuruluşları tarafından yıllık olarak denetlenmektedir.',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="relative section-padding overflow-hidden" style={{ background: '#0D1320' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left */}
          <div className="lg:col-span-2">
            <RevealText>
              <SectionLabel className="mb-6">Sık Sorulan Sorular</SectionLabel>
            </RevealText>
            <RevealText delay={0.1}>
              <h2
                className="text-4xl lg:text-5xl font-bold leading-tight mb-6"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
              >
                Aklınızdaki{' '}
                <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>
                  Soruları
                </span>{' '}
                Yanıtlıyoruz
              </h2>
            </RevealText>
            <RevealText delay={0.2}>
              <p className="text-sm leading-relaxed mb-8" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                Burada yanıt bulamadığınız sorularınız için uzman ekibimizle doğrudan iletişime geçebilirsiniz.
              </p>
            </RevealText>
            <RevealText delay={0.3}>
              <button
                className="px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #D6B04A, #B8942E)',
                  color: '#05070B',
                  fontFamily: 'Inter, sans-serif',
                  boxShadow: '0 0 20px rgba(214,176,74,0.3)',
                }}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Bize Sorun
              </button>
            </RevealText>
          </div>

          {/* FAQs */}
          <div className="lg:col-span-3 space-y-3">
            {faqs.map((faq, i) => (
              <RevealText key={i} delay={i * 0.05}>
                <div
                  className="rounded-xl overflow-hidden"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: open === i ? '1px solid rgba(214,176,74,0.25)' : '1px solid rgba(255,255,255,0.06)',
                    transition: 'border-color 0.3s ease',
                  }}
                >
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                  >
                    <span
                      className="text-sm font-medium"
                      style={{ color: open === i ? '#F7F7F7' : '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
                    >
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: open === i ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{
                        background: open === i ? 'rgba(214,176,74,0.15)' : 'rgba(255,255,255,0.05)',
                        border: open === i ? '1px solid rgba(214,176,74,0.3)' : '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                        <path d="M6 2v8M2 6h8" stroke={open === i ? '#D6B04A' : '#9EA7B3'} strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div
                          className="px-6 pb-5"
                          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
                        >
                          <p
                            className="pt-4 text-sm leading-relaxed"
                            style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
                          >
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </RevealText>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a,
              },
            })),
          }),
        }}
      />
    </section>
  );
}
