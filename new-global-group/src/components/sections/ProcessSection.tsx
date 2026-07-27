'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const steps = [
  {
    num: '01',
    title: 'İlk Değerlendirme',
    desc: 'Kurumunuzun ihtiyaçlarını, mevcut durumunu ve hedeflerini derinlemesine analiz ediyoruz. Sahaya inen uzman ekibimiz yerinde keşif gerçekleştirir.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <circle cx="14" cy="14" r="8" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M20 20l6 6" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11 14h6M14 11v6" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    duration: '1-2 Gün',
  },
  {
    num: '02',
    title: 'Özel Teklif Hazırlama',
    desc: 'Keşif verilerine dayalı, kuruma özel hizmet kapsamı, fiyatlandırma ve SLA taahhütlerini içeren detaylı teklif hazırlanır.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <rect x="6" y="4" width="20" height="24" rx="2" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M10 10h12M10 15h12M10 20h8" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    duration: '2-3 Gün',
  },
  {
    num: '03',
    title: 'Sözleşme & Onay',
    desc: 'Hizmet seviyesi anlaşmaları (SLA), performans metrikleri ve garanti koşulları belirlenerek sözleşme imzalanır.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M10 16l4 4 8-8" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    duration: '1 Gün',
  },
  {
    num: '04',
    title: 'Kadro Kurulumu',
    desc: 'Seçim, eğitim ve sertifikasyon süreçlerinden geçmiş özel ekip, kurumunuz için hazırlanır. Tüm ekipman ve sistemler temin edilir.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <circle cx="16" cy="10" r="4" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M8 28v-2a8 8 0 0 1 16 0v2" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M22 14a4 4 0 0 1 4 4v2" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="23" cy="10" r="3" stroke="#D6B04A" strokeWidth="1.5"/>
      </svg>
    ),
    duration: '3-7 Gün',
  },
  {
    num: '05',
    title: 'Operasyon Başlangıcı',
    desc: 'Tüm hazırlıklar tamamlanarak hizmet operasyonu hayata geçirilir. İlk hafta yoğun denetim ve kalibrasyon süreci yürütülür.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <polygon points="16,6 20,14 30,15.3 23,22.1 24.7,32 16,27.6 7.3,32 9,22.1 2,15.3 12,14" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.1)"/>
      </svg>
    ),
    duration: 'Başlatıldı',
  },
  {
    num: '06',
    title: 'Sürekli Denetim & Raporlama',
    desc: 'Dijital yönetim portalımız üzerinden gerçek zamanlı raporlar, aylık performans değerlendirmeleri ve sürekli iyileştirme döngüsü.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
        <polyline points="4,24 10,16 16,20 22,10 28,14" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="4" y="4" width="24" height="24" rx="2" stroke="rgba(214,176,74,0.3)" strokeWidth="1"/>
      </svg>
    ),
    duration: 'Sürekli',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ['0%', '100%']);

  return (
    <section id="process" ref={sectionRef} className="relative section-padding overflow-hidden" style={{ background: '#0D1320' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full opacity-10" style={{ background: 'linear-gradient(to bottom, transparent, #D6B04A, transparent)' }} />
        <div
          className="absolute inset-0 opacity-15"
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
            <SectionLabel className="justify-center mb-6">Nasıl Çalışıyoruz</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2
              className="text-5xl lg:text-6xl font-bold mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
            >
              Şeffaf{' '}
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Çalışma Süreci</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              İlk görüşmeden kesintisiz operasyona kadar her adımı şeffaf, ölçülebilir
              ve müşteri odaklı bir yaklaşımla yönetiyoruz.
            </p>
          </RevealText>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Center line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <motion.div
              className="absolute top-0 left-0 right-0"
              style={{ height: lineHeight, background: 'linear-gradient(to bottom, #D6B04A, rgba(214,176,74,0.2))', boxShadow: '0 0 10px rgba(214,176,74,0.5)' }}
            />
          </div>

          <div className="space-y-8">
            {steps.map((step, i) => (
              <RevealText key={step.num} delay={i * 0.1}>
                <div className={`flex items-start gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  {/* Content card */}
                  <div className="flex-1">
                    <motion.div
                      className="rounded-2xl p-6 group"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.07)',
                      }}
                      whileHover={{
                        background: 'rgba(255,255,255,0.05)',
                        borderColor: 'rgba(214,176,74,0.2)',
                        y: -4,
                      }}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: 'rgba(214,176,74,0.08)', border: '1px solid rgba(214,176,74,0.15)' }}
                        >
                          {step.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-bold" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
                              {step.title}
                            </h3>
                            <span className="text-xs px-2 py-1 rounded-full" style={{ color: '#D6B04A', background: 'rgba(214,176,74,0.1)', border: '1px solid rgba(214,176,74,0.2)', fontFamily: 'Inter, sans-serif' }}>
                              {step.duration}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Center node */}
                  <div className="hidden lg:flex flex-shrink-0 w-12 items-center justify-center relative">
                    <motion.div
                      className="w-10 h-10 rounded-full flex items-center justify-center relative z-10"
                      style={{
                        background: 'linear-gradient(135deg, #D6B04A, #B8942E)',
                        boxShadow: '0 0 20px rgba(214,176,74,0.4)',
                      }}
                      whileInView={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-xs font-bold" style={{ color: '#05070B', fontFamily: 'Inter, sans-serif' }}>
                        {step.num}
                      </span>
                    </motion.div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden lg:block flex-1" />
                </div>
              </RevealText>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
