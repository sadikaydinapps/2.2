'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const steps = [
  {
    num: '01',
    title: 'Saha Keşfi & İhtiyaç Analizi',
    desc: 'Masa başında değil, sahada başlıyoruz. Uzman ekibimiz tesisinizdeyken hem fiziksel hem operasyonel riskleri, iş yükünü ve önceliklerinizi tespit eder. Çünkü gerçek çözüm, gerçek veriden doğar.',
    tag: '1–2 İş Günü',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7">
        <circle cx="12" cy="12" r="7" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M17 17l5 5" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M9 12h6M12 9v6" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Özel Çözüm Tasarımı',
    desc: 'Topladığımız verilerle kurumunuza özel hizmet mimarisi oluşturulur. Hangi hizmet, hangi sıklıkta, hangi standartla, kaç personelle — her parametre sizin için belirlenir.',
    tag: '2–3 İş Günü',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7">
        <rect x="5" y="3" width="18" height="22" rx="2" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M9 9h10M9 14h10M9 19h7" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'SLA Müzakeresi & Sözleşme',
    desc: 'Fiyat teklifi bir rakam değil, bir taahhüttür. Hizmet kapsamı, performans metrikleri, raporlama takvimi ve ihlal yaptırımları — hepsi sözleşmeye girer. Sözlü vaat, standartımız değildir.',
    tag: '1 İş Günü',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7">
        <path d="M14 3L25 10V20L14 27L3 20V10L14 3Z" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M9 14l4 4 7-8" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Kadro Kurulumu & Eğitim',
    desc: 'Sözleşme imzalandıktan sonra kurumunuza özel personel seçimi, oryantasyon ve saha eğitimi başlar. Kurumunuzun kültürüne, protokollerine ve güvenlik gereksinimlerine göre şekillendirilmiş özel bir ekip.',
    tag: '3–7 İş Günü',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7">
        <circle cx="14" cy="9" r="4" stroke="#D6B04A" strokeWidth="1.5"/>
        <path d="M7 25v-2a7 7 0 0 1 14 0v2" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M20 13a4 4 0 0 1 0 7.75" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="21" cy="9" r="3" stroke="#D6B04A" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    num: '05',
    title: 'Operasyon Başlatma',
    desc: 'Geçişi kesintisiz yönetiyoruz. İlk 30 gün yoğun denetim, günlük raporlama ve anlık geri bildirim dönemidir. Çünkü ilk izlenim sadece sizin için değil, ekibimiz için de belirleyicidir.',
    tag: 'Başlangıç',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7">
        <polygon points="14,4 18,13 28,14.3 21,21.1 22.7,31 14,26.6 5.3,31 7,21.1 0,14.3 10,13" stroke="#D6B04A" strokeWidth="1.5" fill="rgba(214,176,74,0.1)" transform="scale(0.88) translate(1.5, 1.5)"/>
      </svg>
    ),
  },
  {
    num: '06',
    title: 'Sürekli Denetim & Gelişim',
    desc: 'Operasyon başladıktan sonra da devam eden sorumluluk. Aylık performans görüşmeleri, çeyreklik raporlar ve yıllık hizmet değerlendirmesi. Durağan olmayan operasyon, büyüyen kurumlara eşlik eder.',
    tag: 'Süregelen',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7">
        <polyline points="3,21 9,14 15,18 21,8 27,12" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="3" y="3" width="22" height="22" rx="2" stroke="rgba(214,176,74,0.3)" strokeWidth="1"/>
      </svg>
    ),
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.85], ['0%', '100%']);

  return (
    <section id="process" ref={sectionRef} className="relative section-padding overflow-hidden" style={{ background: '#0D1320' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">İlk Görüşmeden Operasyona</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
              Hiçbir Adımda<br />
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Sizi Bırakmıyoruz.</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              İlk keşiften sözleşmeye, ekip kurulumundan kesintisiz operasyona — her aşamada şeffaf, hızlı ve sorumluluk sahibi bir süreç.
            </p>
          </RevealText>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Center timeline line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <motion.div className="absolute top-0 left-0 right-0" style={{ height: lineHeight, background: 'linear-gradient(to bottom, #D6B04A, rgba(214,176,74,0.2))', boxShadow: '0 0 12px rgba(214,176,74,0.5)' }} />
          </div>

          <div className="space-y-8">
            {steps.map((step, i) => (
              <RevealText key={step.num} delay={i * 0.1}>
                <div className={`flex items-start gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className="flex-1">
                    <motion.div
                      className="rounded-2xl p-6 group"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                      whileHover={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(214,176,74,0.2)', y: -4 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(214,176,74,0.07)', border: '1px solid rgba(214,176,74,0.15)' }}>
                          {step.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-bold" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
                              {step.title}
                            </h3>
                            <span className="text-xs px-2.5 py-1 rounded-full ml-2 flex-shrink-0" style={{ color: '#D6B04A', background: 'rgba(214,176,74,0.1)', border: '1px solid rgba(214,176,74,0.2)', fontFamily: 'Inter, sans-serif' }}>
                              {step.tag}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Node */}
                  <div className="hidden lg:flex flex-shrink-0 w-12 items-center justify-center relative">
                    <motion.div
                      className="w-10 h-10 rounded-full flex items-center justify-center relative z-10"
                      style={{ background: 'linear-gradient(135deg, #D6B04A, #B8942E)', boxShadow: '0 0 20px rgba(214,176,74,0.4)' }}
                      whileInView={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-xs font-bold" style={{ color: '#05070B', fontFamily: 'Inter, sans-serif' }}>{step.num}</span>
                    </motion.div>
                  </div>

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
