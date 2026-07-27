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
    label: 'Santral',
    value: '+90 212 000 0000',
    sub: 'Hafta içi 08:00–18:00',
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
    sub: 'En geç 24 saat içinde yanıt',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="10" r="3" stroke="#D6B04A" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Merkez Ofis',
    value: 'Büyükdere Cad. No:125, Levent',
    sub: 'Beşiktaş, İstanbul 34394',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" stroke="#D6B04A" strokeWidth="1.5"/>
        <polyline points="12,6 12,12 16,14" stroke="#D6B04A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Acil & Operasyon',
    value: '+90 532 000 0000',
    sub: '7/24/365 Aktif Kriz Hattı',
  },
];

const services = [
  'Profesyonel Güvenlik Hizmetleri',
  'Profesyonel Temizlik Hizmetleri',
  'Personel Tedarik Hizmetleri',
  'Tesis Yönetimi',
  'Kurumsal Danışmanlık',
  'Teknoloji Çözümleri',
  'Tüm Hizmetler (Entegre Paket)',
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', service: '', message: '' });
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
      <ParticleField particleCount={60} enableNetwork={false} enableGoldenParticles />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'linear-gradient(rgba(214,176,74,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.025) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px]" style={{ background: 'radial-gradient(ellipse, rgba(214,176,74,0.06) 0%, transparent 70%)' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">Operasyonunuzu Birlikte Tasarlayalım</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
              İlk Adım<br />
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Sizden.</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              Formu doldurun. 24 saat içinde uzman ekibimiz sizi arar, kurumunuza özel çözümü birlikte tasarlarız. Keşif ve teklif tamamen ücretsiz.
            </p>
          </RevealText>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((info, i) => (
              <RevealText key={info.label} delay={i * 0.08} direction="left">
                <div className="flex items-start gap-4 p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(214,176,74,0.08)', border: '1px solid rgba(214,176,74,0.18)' }}>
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

            {/* Trust badge */}
            <RevealText delay={0.4} direction="left">
              <div className="p-5 rounded-2xl" style={{ background: 'rgba(214,176,74,0.05)', border: '1px solid rgba(214,176,74,0.15)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#4CAF50' }} />
                  <span className="text-xs font-semibold" style={{ color: '#4CAF50', fontFamily: 'Inter, sans-serif' }}>
                    Sistem Aktif · 7/24 Yanıt
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                  Formdan gelen her talep iş saatleri içinde maksimum 2 saat, iş saatleri dışında ise en geç sabah 09:00'da cevaplanır.
                </p>
              </div>
            </RevealText>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <RevealText delay={0.2}>
              <div className="rounded-3xl p-8" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                {submitted ? (
                  <motion.div
                    className="text-center py-14"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: 'rgba(76,175,80,0.12)', border: '1px solid rgba(76,175,80,0.3)' }}>
                      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8">
                        <path d="M20 6L9 17l-5-5" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}>
                      Talebiniz Alındı.
                    </h3>
                    <p className="text-sm mb-2" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                      Uzman ekibimiz 24 saat içinde sizinle iletişime geçecek.
                    </p>
                    <p className="text-xs" style={{ color: 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif' }}>
                      Bu süre içinde aramamızı beklemeyin — beklemenizi beklemiyoruz.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { key: 'name', label: 'Adınız Soyadınız', placeholder: 'Mehmet Yılmaz', type: 'text' },
                        { key: 'company', label: 'Kurum / Şirket Adı', placeholder: 'ABC Holding A.Ş.', type: 'text' },
                        { key: 'email', label: 'Kurumsal E-posta', placeholder: 'myilmaz@sirket.com', type: 'email' },
                        { key: 'phone', label: 'Telefon Numaranız', placeholder: '+90 5xx xxx xx xx', type: 'tel' },
                      ].map(field => (
                        <div key={field.key}>
                          <label className="block text-xs font-medium mb-2" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}>
                            {field.label} *
                          </label>
                          <input
                            type={field.type}
                            placeholder={field.placeholder}
                            required
                            value={form[field.key as keyof typeof form]}
                            onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300"
                            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}
                            onFocus={e => { e.target.style.borderColor = 'rgba(214,176,74,0.4)'; e.target.style.background = 'rgba(255,255,255,0.06)'; }}
                            onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }}
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-2" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                        İlgilendiğiniz Hizmet *
                      </label>
                      <select
                        required
                        value={form.service}
                        onChange={e => setForm({ ...form, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 cursor-pointer"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: form.service ? '#F7F7F7' : '#9EA7B3', fontFamily: 'Inter, sans-serif' }}
                        onFocus={e => { e.target.style.borderColor = 'rgba(214,176,74,0.4)'; }}
                        onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                      >
                        <option value="" style={{ background: '#0D1320' }}>Hizmet seçin...</option>
                        {services.map(s => <option key={s} value={s} style={{ background: '#0D1320' }}>{s}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-2" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
                        Kurumunuz Hakkında Kısa Bilgi
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tesisinizin büyüklüğü, mevcut operasyonel sorunlar veya özel ihtiyaçlarınızı kısaca aktarın..."
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 resize-none"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#F7F7F7', fontFamily: 'Inter, sans-serif' }}
                        onFocus={e => { e.target.style.borderColor = 'rgba(214,176,74,0.4)'; e.target.style.background = 'rgba(255,255,255,0.06)'; }}
                        onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }}
                      />
                    </div>

                    <MagneticButton
                      type="submit"
                      className="w-full py-4 rounded-xl text-sm font-semibold tracking-wide flex items-center justify-center gap-3"
                      style={{
                        background: 'linear-gradient(135deg, #D6B04A, #B8942E)',
                        color: '#05070B',
                        fontFamily: 'Inter, sans-serif',
                        boxShadow: '0 0 30px rgba(214,176,74,0.3)',
                        opacity: loading ? 0.8 : 1,
                      } as React.CSSProperties}
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 animate-spin" style={{ borderColor: 'rgba(5,7,11,0.3)', borderTopColor: '#05070B' }} />
                          Gönderiliyor...
                        </>
                      ) : (
                        <>
                          Keşif Talebimi Gönder
                          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </>
                      )}
                    </MagneticButton>

                    <div className="text-center">
                      <p className="text-xs" style={{ color: 'rgba(158,167,179,0.45)', fontFamily: 'Inter, sans-serif' }}>
                        Bilgileriniz üçüncü taraflarla paylaşılmaz · KVKK kapsamında korunur
                      </p>
                    </div>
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
