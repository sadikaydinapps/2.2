'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';
import MagneticButton from '@/components/ui/MagneticButton';
import ParticleField from '@/components/ui/ParticleField';

const contactInfo = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.24h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Telefon',
    value: '+90 212 000 0000',
    sub: 'Pzt-Cuma 08:00-18:00',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="22,6 12,13 2,6" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'E-posta',
    value: 'info@newglobalgroup.com',
    sub: '24 saat içinde yanıt',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="10" r="3" stroke="#D6B04A" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Adres',
    value: 'Levent Mahallesi, Büyükdere Cad. No:125',
    sub: 'Beşiktaş, İstanbul 34394',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" stroke="#D6B04A" strokeWidth="1.5"/>
        <polyline points="12,6 12,12 16,14" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Acil Hat',
    value: '+90 532 000 0000',
    sub: '7/24 Operasyon Merkezi',
  },
];

const services = [
  'Profesyonel Güvenlik',
  'Profesyonel Temizlik',
  'Personel Tedariki',
  'Tesis Yönetimi',
  'Kurumsal Danışmanlık',
  'Teknoloji Çözümleri',
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '', service: '', message: '', employees: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative section-padding overflow-hidden" style={{ background: '#05070B' }}>
      {/* Particles */}
      <ParticleField particleCount={60} enableNetwork={false} enableGoldenParticles />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px]" style={{ background: 'radial-gradient(ellipse, rgba(214,176,74,0.06) 0%, transparent 70%)' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">İletişime Geçin</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2
              className="text-5xl lg:text-6xl font-bold mb-6"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
            >
              Ücretsiz{' '}
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Teklif Alın</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              24 saat içinde uzman ekibimiz sizinle iletişime geçecek,
              kurumunuza özel hizmet teklifini hazırlayacak.
            </p>
          </RevealText>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((info, i) => (
              <RevealText key={info.label} delay={i * 0.08} direction="left">
                <div
                  className="flex items-start gap-4 p-5 rounded-2xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(214,176,74,0.1)', border: '1px solid rgba(214,176,74,0.2)' }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-xs mb-1" style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif', fontWeight: 600, letterSpacing: '0.1em' }}>
                      {info.label.toUpperCase()}
                    </div>
                    <div className="text-sm font-medium" style={{ color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}>
                      {info.value}
                    </div>
                    <div className="text-xs" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                      {info.sub}
                    </div>
                  </div>
                </div>
              </RevealText>
            ))}

            {/* Social links */}
            <RevealText delay={0.4} direction="left">
              <div
                className="p-5 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div className="text-xs mb-4" style={{ color: '#D6B04A', fontFamily: 'Inter, sans-serif', fontWeight: 600, letterSpacing: '0.1em' }}>
                  SOSYAL MEDYA
                </div>
                <div className="flex gap-3">
                  {['LinkedIn', 'Instagram', 'Twitter'].map((platform) => (
                    <button
                      key={platform}
                      className="px-3 py-2 rounded-lg text-xs transition-all duration-300"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        color: '#9EA7B3',
                        fontFamily: 'Inter, sans-serif',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(214,176,74,0.3)';
                        e.currentTarget.style.color = '#D6B04A';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                        e.currentTarget.style.color = '#9EA7B3';
                      }}
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>
            </RevealText>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <RevealText delay={0.2}>
              <div
                className="rounded-3xl p-8"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                {submitted ? (
                  <motion.div
                    className="text-center py-12"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                      style={{ background: 'rgba(76,175,80,0.15)', border: '1px solid rgba(76,175,80,0.3)' }}
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
                        <path d="M20 6L9 17l-5-5" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3
                      className="text-2xl font-bold mb-3"
                      style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
                    >
                      Talebiniz Alındı!
                    </h3>
                    <p className="text-sm" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                      Uzman ekibimiz en geç 24 saat içinde sizinle iletişime geçecek.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { key: 'name', label: 'Ad Soyad', placeholder: 'Mehmet Yılmaz', type: 'text' },
                        { key: 'company', label: 'Şirket Adı', placeholder: 'ABC Holding A.Ş.', type: 'text' },
                        { key: 'email', label: 'E-posta', placeholder: 'info@sirket.com', type: 'email' },
                        { key: 'phone', label: 'Telefon', placeholder: '+90 5xx xxx xx xx', type: 'tel' },
                      ].map((field) => (
                        <div key={field.key}>
                          <label
                            className="block text-xs font-medium mb-2"
                            style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
                          >
                            {field.label} *
                          </label>
                          <input
                            type={field.type}
                            placeholder={field.placeholder}
                            required
                            value={form[field.key as keyof typeof form]}
                            onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300"
                            style={{
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(255,255,255,0.08)',
                              color: '#F7F7F7',
                              fontFamily: 'Inter, sans-serif',
                            }}
                            onFocus={(e) => { e.target.style.borderColor = 'rgba(214,176,74,0.4)'; }}
                            onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Service select */}
                    <div>
                      <label className="block text-xs font-medium mb-2" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                        İlgilenilen Hizmet *
                      </label>
                      <select
                        required
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: form.service ? '#F7F7F7' : '#9EA7B3',
                          fontFamily: 'Inter, sans-serif',
                          cursor: 'pointer',
                        }}
                        onFocus={(e) => { e.target.style.borderColor = 'rgba(214,176,74,0.4)'; }}
                        onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                      >
                        <option value="" style={{ background: '#0D1320' }}>Hizmet seçin...</option>
                        {services.map(s => (
                          <option key={s} value={s} style={{ background: '#0D1320' }}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-medium mb-2" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                        Mesajınız
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Kurumunuz hakkında kısa bilgi ve hizmet ihtiyaçlarınızı paylaşın..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 resize-none"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: '#F7F7F7',
                          fontFamily: 'Inter, sans-serif',
                        }}
                        onFocus={(e) => { e.target.style.borderColor = 'rgba(214,176,74,0.4)'; }}
                        onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                      />
                    </div>

                    {/* Submit */}
                    <MagneticButton
                      className="w-full py-4 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-3"
                      style={{
                        background: 'linear-gradient(135deg, #D6B04A, #B8942E)',
                        color: '#05070B',
                        fontFamily: 'Inter, sans-serif',
                        boxShadow: '0 0 30px rgba(214,176,74,0.3)',
                        opacity: loading ? 0.8 : 1,
                      } as React.CSSProperties}
                      onClick={() => {}}
                    >
                      {loading ? (
                        <>
                          <div
                            className="w-4 h-4 rounded-full border-2 border-transparent animate-spin"
                            style={{ borderTopColor: '#05070B', borderRightColor: 'rgba(5,7,11,0.3)' }}
                          />
                          Gönderiliyor...
                        </>
                      ) : (
                        <>
                          Ücretsiz Teklif Talep Et
                          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </>
                      )}
                    </MagneticButton>

                    <p className="text-center text-xs" style={{ color: 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif' }}>
                      Bilgileriniz gizli tutulur ve yalnızca teklif hazırlama amacıyla kullanılır.
                    </p>
                  </form>
                )}
              </div>
            </RevealText>
          </div>
        </div>
      </div>
    </section>
  );
}
