'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const faqs = [
  {
    q: 'Hizmet almaya başlamak için ne kadar süre gerekiyor?',
    a: 'Saha keşfinden operasyon başlangıcına kadar olan süreç genellikle 7 ile 14 iş günü arasında tamamlanır. Bu süreç; keşif, özel teklif hazırlama, sözleşme imzalanması ve kadro kurulumunu kapsar. Acil geçişler için 72 saat içinde sahaya girme kapasitemiz mevcuttur.',
  },
  {
    q: 'Mevcut tedarikçimden geçiş sürecini nasıl yönetiyorsunuz?',
    a: 'Geçiş planını biz hazırlıyoruz, siz onaylıyorsunuz. Operasyonel boşluk yaratmadan devralma için örtüşen bir takvim oluşturuyoruz. Mevcut personel listeleri, ekipman envanteri ve güvenlik protokollerinin devri süreçlerini uçtan uca koordine ediyoruz. Geçiş döneminde hizmet kesintisi sıfırdır.',
  },
  {
    q: 'Hizmet kalitesini nasıl ölçüyorsunuz?',
    a: 'Her sözleşmede tanımlı KPI\'lar, aylık performans değerlendirmeleri ve dijital portal üzerinden anlık raporlama standartımızdır. Müşteri portalında; personel konum takibi, görev tamamlama oranları, müdahale süreleri ve SLA uyum metrikleri gerçek zamanlı görüntülenebilir.',
  },
  {
    q: 'Personellerinizin güvenilirliğini nasıl sağlıyorsunuz?',
    a: 'Tüm personelimiz işe başlamadan önce adli sicil kontrolü, referans doğrulama ve kimlik teyidi süreçlerinden geçiyor. Güvenlik hizmetlerinde ek olarak biyometrik kayıt ve düzenli performans değerlendirmesi uygulanıyor. Çalışanlarımız yıllık tazeleme eğitimine tabi tutulur.',
  },
  {
    q: 'SLA kapsamı dışında kalan durumlar ne olacak?',
    a: 'SLA ihlali tespit edildiğinde, ilgili hizmet kalemine ait maliyet otomatik olarak iade edilir. Bunu vadetmiyoruz — sözleşmeye bağlıyoruz. Aynı zamanda her ihlal bir aksiyon planı ve zaman çizelgesiyle belgelenerek yönetime raporlanır.',
  },
  {
    q: 'Hangi büyüklükteki kurumlara hizmet veriyorsunuz?',
    a: '100 çalışanlı orta ölçekli iş merkezlerinden 5.000+ kişilik fabrika ve hastane komplekslerine kadar her ölçekte deneyimimiz var. Hizmet modeli ölçeğe göre özelleştirilir — fiyatlandırma, operasyon büyüklüğüne ve sözleşme süresine göre belirlenir.',
  },
  {
    q: 'Acil durumda müdahale süreniz nedir?',
    a: 'İstanbul içi tesisler için maksimum 45 dakika. Diğer büyük illerde (Ankara, İzmir, Bursa, Antalya) 2 saat. Kritik tesisler için sözleşmeye 24 saat sahadaki yedek ekip maddesi eklenilebilir. 7/24 aktif kriz masasına doğrudan erişim tüm müşterilerimize tanınır.',
  },
  {
    q: 'Hizmet kapsamını sonradan genişletmek mümkün mü?',
    a: 'Evet ve bu sık karşılaştığımız bir durum. Tek hizmetle başlayan müşterilerimizin %60\'ı 12 ay içinde ikinci bir hizmet kategorisi eklemiştir. Sözleşme değişiklikleri ek ücret talebi olmaksızın 5 iş günü içinde yürürlüğe girer.',
  },
  {
    q: 'ISO sertifikalarınız bağımsız kuruluşlar tarafından mı denetleniyor?',
    a: 'ISO 9001, ISO 14001 ve OHSAS 18001 sertifikalarımız; Bureau Veritas, TÜV SÜD ve Lloyd\'s Register tarafından yıllık bağımsız gözetim denetimiyle korunmaktadır. Denetim raporlarına talep halinde erişim sağlanabilir.',
  },
  {
    q: 'Teknoloji portalına nasıl erişebilirim?',
    a: 'Sözleşme imzalanmasını takiben 48 saat içinde kurumunuza özel NGG Dijital Portal hesabı açılır. Web tarayıcısı ve iOS/Android uygulaması üzerinden erişilebilen portal; personel takibi, KPI paneli, raporlama ve iletişim kanallarını tek ekranda sunar.',
  },
  {
    q: 'Çevre ve sürdürülebilirlik konusunda ne yapıyorsunuz?',
    a: 'ISO 14001 çevre yönetim sistemimiz kapsamında tüm temizlik operasyonlarında çevre dostu, biyobozunur ürünler kullanıyoruz. Enerji yönetimi programlarımızla müşteri tesislerinde ortalama %18 enerji tasarrufu sağlıyoruz. Yıllık çevresel etki raporu tüm müşterilerle paylaşılır.',
  },
  {
    q: 'Birden fazla lokasyon için tek sözleşme mümkün mü?',
    a: 'Evet ve bu en verimli modelimizdir. Holding ve çok lokasyonlu GYO yapıları için merkezi sözleşme, tek fatura, tek iletişim noktası ve standart hizmet kalitesi garantisi sunuyoruz. Lokasyon bazlı özelleştirme merkezi sözleşme yapısına entegre edilir.',
  },
  {
    q: 'Sözleşme fesih koşulları nasıl?',
    a: 'Standart sözleşmelerde 30 günlük yazılı bildirim yeterlidir. 2+ yıllık uzun vadeli sözleşmelerde 60 günlük bildirim döngüsü uygulanır. Hizmet kalitesine bağlı fesihlerde ise sözleşmede tanımlı iyileştirme süresi tamamlanmadan fesih talep edilebilir.',
  },
  {
    q: 'Güvenlik hizmetlerinizde silahlı seçenek var mı?',
    a: 'Evet. İçişleri Bakanlığı lisanslı silahlı güvenlik görevlisi hizmetimiz mevcuttur. VIP koruma, banka ve finans kuruluşları ile yüksek değerli varlık koruması için uzman ekiplerimiz hazır durumdadır. Silahlı hizmetler ayrı sözleşme ve ek denetim protokolleriyle yürütülür.',
  },
  {
    q: 'Fiyatlandırma nasıl çalışıyor? Gizli ücret var mı?',
    a: 'Fiyatlandırma; hizmet kapsamı, personel sayısı, lokasyon ve sözleşme süresine göre belirlenir. Teklif aşamasında tüm kalemler şeffaf biçimde listelenir — kurulum ücreti, eğitim ücreti veya platform ücreti adı altında gizli ek maliyet yoktur. İlk keşif ve teklif hazırlama tamamen ücretsizdir.',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="relative section-padding overflow-hidden" style={{ background: '#0D1320' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-5 gap-16">

          {/* Left */}
          <div className="lg:col-span-2">
            <RevealText>
              <SectionLabel className="mb-6">Sık Sorulan Sorular</SectionLabel>
            </RevealText>
            <RevealText delay={0.1}>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
                Soru Sormak<br />
                <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Ücretsizdir.</span>
              </h2>
            </RevealText>
            <RevealText delay={0.2}>
              <p className="text-sm leading-relaxed mb-8" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                Her kurumun ihtiyacı farklıdır. Aklınızdaki soruya burada yanıt bulamazsanız, uzmanımız 24 saat içinde sizi arar.
              </p>
            </RevealText>
            <RevealText delay={0.3}>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300"
                style={{ background: 'linear-gradient(135deg, #D6B04A, #B8942E)', color: '#05070B', fontFamily: 'Inter, sans-serif', boxShadow: '0 0 20px rgba(214,176,74,0.3)' }}
              >
                Uzmanımız Sizi Arasın
              </button>
              <p className="mt-3 text-xs" style={{ color: 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif' }}>
                Yanıt süresi: En geç 24 saat · Ücretsiz
              </p>
            </RevealText>
          </div>

          {/* FAQs */}
          <div className="lg:col-span-3 space-y-2.5">
            {faqs.map((faq, i) => (
              <RevealText key={i} delay={i * 0.04}>
                <div
                  className="rounded-xl overflow-hidden transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.03)', border: open === i ? '1px solid rgba(214,176,74,0.22)' : '1px solid rgba(255,255,255,0.06)' }}
                >
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full text-left px-6 py-4.5 flex items-center justify-between gap-4"
                    style={{ padding: '1.1rem 1.5rem' }}
                  >
                    <span className="text-sm font-medium" style={{ color: open === i ? '#F7F7F7' : '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: open === i ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: open === i ? 'rgba(214,176,74,0.12)' : 'rgba(255,255,255,0.05)', border: open === i ? '1px solid rgba(214,176,74,0.28)' : '1px solid rgba(255,255,255,0.08)' }}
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
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                      >
                        <div className="px-6 pb-5" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                          <p className="pt-4 text-sm leading-relaxed" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.q, "acceptedAnswer": { "@type": "Answer", "text": faq.a } })),
          }),
        }}
      />
    </section>
  );
}
