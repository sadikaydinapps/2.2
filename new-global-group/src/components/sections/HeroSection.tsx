'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import ParticleField from '@/components/ui/ParticleField';
import MagneticButton from '@/components/ui/MagneticButton';

const heroVariants = [
  {
    eyebrow: 'Kurumsal Operasyonlarda Yeni Otorite',
    line1: 'Standartları Biz',
    line2: 'Belirledik.',
    desc: 'Türkiye\'nin en büyük holdingleri, fabrikaları ve kurumsal yapıları için entegre güvenlik, temizlik, personel ve tesis çözümleri. Tek sözleşme. Sıfır risk. Ölçülebilir sonuç.',
  },
  {
    eyebrow: 'Büyük Yapılar Güçlü Temeller İster',
    line1: '500 Kurumun',
    line2: 'Tercihi.',
    desc: 'Bir operasyonu yönetmek sorumluluk ister. Biz bu sorumluluğu 15 yıldır, Türkiye\'nin 47 ilinde, hiçbir istisnasız taşıyoruz.',
  },
  {
    eyebrow: 'Kesintisiz Operasyon. Ölçülebilir Performans.',
    line1: 'Güveni',
    line2: 'Yönetiyoruz.',
    desc: '12.000 eğitimli personel, yapay zeka destekli izleme sistemleri ve 7/24 aktif operasyon merkeziyle kurumunuz her daim güvende.',
  },
  {
    eyebrow: 'ISO Sertifikalı. Teknoloji Entegreli.',
    line1: 'Kurumsal',
    line2: 'Disiplin.',
    desc: 'Titiz süreç yönetimi, anlık raporlama ve sözleşmeye bağlı performans garantisiyle operasyonlarınız kontrol altında — daima.',
  },
  {
    eyebrow: 'Holdingler, AVM\'ler ve Fabrikalar İçin',
    line1: 'Tek Adres.',
    line2: 'Tam Çözüm.',
    desc: 'Güvenlikten temizliğe, personel tedariğinden tesis yönetimine — tüm kurumsal operasyon ihtiyaçlarınız tek çatı altında, tek standart ile.',
  },
];

const stats = [
  { value: '15+', label: 'Yıl Operasyon', sub: 'Sahada kesintisiz deneyim' },
  { value: '500+', label: 'Kurumsal Müşteri', sub: 'Aktif hizmet sözleşmesi' },
  { value: '12K+', label: 'Uzman Personel', sub: 'Sertifikalı & eğitimli kadro' },
  { value: '47', label: 'İl Kapsamı', sub: 'Türkiye geneli ağ' },
];

const floatingCards = [
  {
    icon: '🛡',
    title: 'ISO 9001:2015',
    sub: 'Uluslararası Kalite Güvencesi',
    delay: 0,
    position: { top: '22%', right: '5%' },
  },
  {
    icon: '⭐',
    title: '%98 Yenileme',
    sub: 'Müşteri Sözleşme Yenileme Oranı',
    delay: 0.3,
    position: { bottom: '30%', right: '4%' },
  },
  {
    icon: '🏆',
    title: 'Sektör Lideri',
    sub: '3 Yıl Üst Üste Ödül Sahibi',
    delay: 0.6,
    position: { bottom: '30%', left: '4%' },
  },
];

export default function HeroSection() {
  const [activeVariant, setActiveVariant] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const parallaxX1 = useTransform(springX, [-1, 1], [-15, 15]);
  const parallaxY1 = useTransform(springY, [-1, 1], [-15, 15]);
  const parallaxX2 = useTransform(springX, [-1, 1], [10, -10]);
  const parallaxY2 = useTransform(springY, [-1, 1], [10, -10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Auto-rotate variants
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveVariant(prev => (prev + 1) % heroVariants.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const current = heroVariants[activeVariant];

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#05070B' }}
    >
      {/* Video/Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 z-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(5,7,11,0.65) 0%, rgba(5,7,11,0.35) 40%, rgba(5,7,11,0.55) 75%, rgba(5,7,11,0.98) 100%)',
          }}
        />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(13,19,32,0.7) 0%, rgba(5,7,11,1) 100%)' }}>
          <svg className="absolute bottom-0 left-0 right-0 w-full" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" fill="none">
            <rect x="0" y="220" width="75" height="300" fill="rgba(13,19,32,0.95)" />
            <rect x="12" y="170" width="18" height="52" fill="rgba(13,19,32,0.95)" />
            <rect x="42" y="130" width="18" height="90" fill="rgba(13,19,32,0.95)" />
            <rect x="85" y="105" width="105" height="415" fill="rgba(11,16,27,0.98)" />
            <rect x="96" y="84" width="10" height="22" fill="rgba(214,176,74,0.7)" />
            <rect x="200" y="190" width="68" height="330" fill="rgba(13,19,32,0.95)" />
            <rect x="276" y="65" width="122" height="455" fill="rgba(11,16,27,0.98)" />
            <rect x="308" y="44" width="14" height="24" fill="rgba(214,176,74,0.5)" />
            <rect x="408" y="148" width="88" height="372" fill="rgba(13,19,32,0.95)" />
            <rect x="505" y="42" width="155" height="478" fill="rgba(10,14,24,0.99)" />
            <rect x="538" y="18" width="18" height="28" fill="rgba(214,176,74,0.6)" />
            <rect x="668" y="108" width="98" height="412" fill="rgba(13,19,32,0.95)" />
            <rect x="776" y="52" width="162" height="468" fill="rgba(11,16,27,0.98)" />
            <rect x="816" y="28" width="14" height="28" fill="rgba(214,176,74,0.5)" />
            <rect x="948" y="138" width="78" height="382" fill="rgba(13,19,32,0.95)" />
            <rect x="1036" y="72" width="132" height="448" fill="rgba(10,14,24,0.99)" />
            <rect x="1078" y="46" width="16" height="30" fill="rgba(214,176,74,0.65)" />
            <rect x="1178" y="168" width="88" height="352" fill="rgba(13,19,32,0.95)" />
            <rect x="1276" y="88" width="112" height="432" fill="rgba(11,16,27,0.98)" />
            <rect x="1298" y="66" width="12" height="26" fill="rgba(214,176,74,0.45)" />
            <rect x="1400" y="188" width="80" height="332" fill="rgba(13,19,32,0.95)" />
            {[...Array(40)].map((_, i) => (
              <rect key={i}
                x={88 + (i % 9) * 11 + Math.floor(i / 9) * 188}
                y={152 + (i % 7) * 22}
                width="5" height="9"
                fill={`rgba(214,176,74,${(i % 3 === 0 ? 0.35 : i % 5 === 0 ? 0.15 : 0.05)})`}
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Glow circles */}
      <motion.div className="absolute pointer-events-none" style={{ width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(214,176,74,0.07) 0%, transparent 70%)', filter: 'blur(50px)', x: parallaxX1, y: parallaxY1, top: '5%', left: '25%', translateX: '-50%' }} />
      <motion.div className="absolute pointer-events-none" style={{ width: 450, height: 450, borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,19,32,0.9) 0%, rgba(214,176,74,0.04) 70%, transparent 100%)', filter: 'blur(70px)', x: parallaxX2, y: parallaxY2, bottom: '15%', right: '15%' }} />

      <ParticleField particleCount={130} enableNetwork enableGoldenParticles />

      <div className="absolute inset-0 pointer-events-none z-[5]" style={{ backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      {/* Main content */}
      <div className="relative z-20 text-center px-6 max-w-7xl mx-auto w-full pt-28">

        {/* Eyebrow */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`eyebrow-${activeVariant}`}
            className="flex items-center justify-center gap-3 mb-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-12 h-px" style={{ background: 'linear-gradient(90deg, transparent, #D6B04A)' }} />
            <span className="section-label">{current.eyebrow}</span>
            <div className="w-12 h-px" style={{ background: 'linear-gradient(90deg, #D6B04A, transparent)' }} />
          </motion.div>
        </AnimatePresence>

        {/* Heading */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`heading-${activeVariant}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-8"
          >
            <h1 className="hero-heading">
              <span style={{ color: '#F7F7F7' }}>{current.line1}</span>
              <br />
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>{current.line2}</span>
            </h1>
          </motion.div>
        </AnimatePresence>

        {/* Description */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`desc-${activeVariant}`}
            className="text-lg leading-relaxed max-w-2xl mx-auto mb-12"
            style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {current.desc}
          </motion.p>
        </AnimatePresence>

        {/* Variant dots */}
        <div className="flex justify-center gap-2 mb-10">
          {heroVariants.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveVariant(i)}
              className="transition-all duration-300"
              style={{
                width: activeVariant === i ? 24 : 6,
                height: 6,
                borderRadius: 3,
                background: activeVariant === i ? '#D6B04A' : 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.6 }}
        >
          <MagneticButton
            onClick={() => scrollToSection('#contact')}
            className="group flex items-center gap-3 px-8 py-4 rounded-xl text-sm font-semibold tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #D6B04A, #B8942E)',
              color: '#05070B',
              fontFamily: 'Inter, sans-serif',
              boxShadow: '0 0 30px rgba(214,176,74,0.35)',
            } as React.CSSProperties}
          >
            <span>Kurumsal Çözüm Talep Et</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </MagneticButton>

          <MagneticButton
            onClick={() => scrollToSection('#services')}
            className="group flex items-center gap-3 px-8 py-4 rounded-xl text-sm font-semibold tracking-wide"
            style={{
              background: 'rgba(255,255,255,0.06)',
              color: '#F7F7F7',
              fontFamily: 'Inter, sans-serif',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)',
            } as React.CSSProperties}
          >
            <span>Hizmet Kapsamını İncele</span>
            <svg className="w-4 h-4 group-hover:translate-y-1 transition-transform" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </MagneticButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.8 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="relative rounded-2xl p-5 text-center group cursor-default"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', backdropFilter: 'blur(10px)' }}
              whileHover={{ background: 'rgba(255,255,255,0.07)', borderColor: 'rgba(214,176,74,0.2)', y: -4 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="text-3xl font-bold mb-1" style={{ color: '#D6B04A', fontFamily: 'Cormorant Garamond, serif' }}>
                {stat.value}
              </div>
              <div className="text-sm font-medium mb-0.5" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}>
                {stat.label}
              </div>
              <div className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating Glass Cards */}
      {floatingCards.map((card, i) => (
        <motion.div
          key={i}
          className="hidden xl:block absolute z-30 rounded-xl px-4 py-3"
          style={{ ...card.position, background: 'rgba(13,19,32,0.85)', border: '1px solid rgba(214,176,74,0.2)', backdropFilter: 'blur(20px)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: [0, -10, 0] }}
          transition={{ opacity: { duration: 0.6, delay: 4 + card.delay }, y: { duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 } }}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{card.icon}</span>
            <div>
              <div className="text-sm font-semibold" style={{ color: '#F7F7F7', fontFamily: 'Cormorant Garamond, serif' }}>{card.title}</div>
              <div className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>{card.sub}</div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5, duration: 1 }}
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(158,167,179,0.4)', fontFamily: 'Inter, sans-serif' }}>
          Aşağı Kaydır
        </span>
        <motion.div
          className="w-px h-12"
          style={{ background: 'linear-gradient(to bottom, rgba(214,176,74,0.8), transparent)' }}
          animate={{ scaleY: [0, 1], transformOrigin: 'top' }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
