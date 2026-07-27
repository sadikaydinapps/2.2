'use client';

import { motion } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const reasons = [
  {
    icon: '🔒',
    title: 'Yazılı Performans Garantisi',
    desc: 'SLA kapsamındaki her taahhüt sözleşmeye bağlıdır. Yerine getirilmeyen her yükümlülük için tam maliyet iadesi garantisi veriyoruz.',
  },
  {
    icon: '⚡',
    title: '45 Dakika Acil Müdahale',
    desc: 'İstanbul içinde 45 dakika, diğer büyük illerde 2 saat içinde sahaya giriyoruz. 7/24 aktif kriz masası, tatil beklemez.',
  },
  {
    icon: '🧠',
    title: 'AI Destekli Operasyon',
    desc: 'Kamera görüntülerinde gerçek zamanlı tehdit analizi, IoT sensörlerle prediktif arıza tespiti — makine yorulmaz, veri yanıltmaz.',
  },
  {
    icon: '📊',
    title: 'Gerçek Zamanlı Şeffaflık',
    desc: 'NGG Dijital Portalı üzerinden sahayı anlık izleyin. Hangi personel nerede, hangi görev tamamlandı, hangi KPI\'da duruyorsunuz — hepsi ekranınızda.',
  },
  {
    icon: '🏅',
    title: 'Bağımsız Denetimli ISO',
    desc: 'ISO 9001, 14001, OHSAS 18001 sertifikalarımız Bureau Veritas, TÜV SÜD ve Lloyd\'s Register tarafından her yıl bağımsız olarak denetleniyor.',
  },
  {
    icon: '🌿',
    title: 'Çevresel Yükümlülük',
    desc: 'ISO 14001 kapsamında karbon ayak izi takibi, yeşil temizlik ürünleri ve enerji verimliliği programları. Sürdürülebilirlik bir pazarlama aracı değil, operasyonel standartımız.',
  },
  {
    icon: '🔐',
    title: 'Kurumsal Gizlilik Zırhı',
    desc: 'NDA sözleşmeleri, ISO 27001 uyumlu sistemler ve çalışan güvenilirlik taramaları. Kurumunuzun içine giren her kişi, kurumunuzun güvenlik anlayışını taşır.',
  },
  {
    icon: '🏆',
    title: '3 Yıl Üst Üste Sektör Ödülü',
    desc: '"Yılın En İyi Entegre Kurumsal Hizmet Şirketi" ödülüyle sektör standartlarını biz belirliyoruz. Rakiplerimiz bizi referans alıyor.',
  },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="relative section-padding overflow-hidden" style={{ background: '#05070B' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(214,176,74,0.04) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <div className="lg:sticky lg:top-32">
            <RevealText>
              <SectionLabel className="mb-6">Rakiplerimizden Farkımız</SectionLabel>
            </RevealText>
            <RevealText delay={0.1}>
              <h2 className="text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
                İyi Değil,<br />
                <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Güvenilir</span><br />
                Olmak İstedik.
              </h2>
            </RevealText>
            <RevealText delay={0.2}>
              <p className="text-base leading-relaxed mb-10" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                Her tedarikçi kalite söyler. Biz ölçer, belgeler ve garantileriz. %98 sözleşme yenileme oranımız pazarlama değil, sonuçtur.
              </p>
            </RevealText>

            {/* Big stat */}
            <RevealText delay={0.3}>
              <div className="rounded-2xl p-8" style={{ background: 'rgba(214,176,74,0.06)', border: '1px solid rgba(214,176,74,0.2)' }}>
                <div className="text-8xl font-bold mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#D6B04A', lineHeight: 1 }}>
                  98%
                </div>
                <div className="text-sm font-semibold mb-1" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}>
                  Yıllık Sözleşme Yenileme Oranı
                </div>
                <div className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                  Müşterilerimizin %98'i geçen yıl sözleşmelerini yeniledi. Bu bir istatistik değil, 500 kurumun kararı.
                </div>
              </div>
            </RevealText>

            <RevealText delay={0.4}>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="mt-6 flex items-center gap-2 text-sm font-semibold transition-all duration-300 hover:gap-3"
                style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif' }}
              >
                Neden Bizi Seçmeliyim? Konuşalım.
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </RevealText>
          </div>

          {/* Right: reasons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((r, i) => (
              <RevealText key={r.title} delay={i * 0.06}>
                <motion.div
                  className="p-5 rounded-2xl group cursor-default"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                  whileHover={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(214,176,74,0.18)', y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-2xl mb-3 block">{r.icon}</span>
                  <h4 className="text-sm font-semibold mb-2" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}>
                    {r.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                    {r.desc}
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
