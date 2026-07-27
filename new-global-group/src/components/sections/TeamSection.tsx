'use client';

import { motion } from 'framer-motion';
import RevealText from '@/components/ui/RevealText';
import SectionLabel from '@/components/ui/SectionLabel';

const team = [
  {
    name: 'Mehmet Yılmaz',
    title: 'CEO & Kurucu Ortak',
    exp: '22 Yıl Deneyim',
    bg: 'from-[#1a1200] to-[#0D1320]',
    initials: 'MY',
    color: '#D6B04A',
    expertise: ['Kurumsal Strateji', 'Büyüme Yönetimi', 'Uluslararası İlişkiler'],
    linkedin: '#',
  },
  {
    name: 'Ayşe Kaya',
    title: 'COO — Operasyon Direktörü',
    exp: '18 Yıl Deneyim',
    bg: 'from-[#001a12] to-[#0D1320]',
    initials: 'AK',
    color: '#6EE7B7',
    expertise: ['Operasyon Yönetimi', 'Süreç Optimizasyonu', 'Kalite Sistemleri'],
    linkedin: '#',
  },
  {
    name: 'Ali Demir',
    title: 'CISO — Güvenlik Direktörü',
    exp: '20 Yıl Deneyim',
    bg: 'from-[#001226] to-[#0D1320]',
    initials: 'AD',
    color: '#93C5FD',
    expertise: ['Risk Yönetimi', 'Güvenlik Protokolleri', 'Kriz Müdahale'],
    linkedin: '#',
  },
  {
    name: 'Fatma Şahin',
    title: 'CFO — Mali İşler Direktörü',
    exp: '15 Yıl Deneyim',
    bg: 'from-[#1a0012] to-[#0D1320]',
    initials: 'FŞ',
    color: '#FDA4AF',
    expertise: ['Finansal Planlama', 'Risk Analizi', 'Yatırımcı İlişkileri'],
    linkedin: '#',
  },
  {
    name: 'Kemal Arslan',
    title: 'CTO — Teknoloji Direktörü',
    exp: '14 Yıl Deneyim',
    bg: 'from-[#12001a] to-[#0D1320]',
    initials: 'KA',
    color: '#C4B5FD',
    expertise: ['Dijital Dönüşüm', 'AI & IoT Sistemleri', 'Siber Güvenlik'],
    linkedin: '#',
  },
  {
    name: 'Zeynep Öztürk',
    title: 'CHRO — İnsan Kaynakları Direktörü',
    exp: '12 Yıl Deneyim',
    bg: 'from-[#1a0f00] to-[#0D1320]',
    initials: 'ZÖ',
    color: '#FCD34D',
    expertise: ['Yetenek Yönetimi', 'Eğitim & Gelişim', 'Kurumsal Kültür'],
    linkedin: '#',
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="relative section-padding overflow-hidden" style={{ background: '#0D1320' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'linear-gradient(rgba(214,176,74,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(214,176,74,0.03) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <RevealText>
            <SectionLabel className="justify-center mb-6">Arkasında İnsan Olan Bir Şirket</SectionLabel>
          </RevealText>
          <RevealText delay={0.1}>
            <h2
              className="text-5xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
            >
              Kararları Verenler,<br />
              <span className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Sonuca Sahip Çıkar.</span>
            </h2>
          </RevealText>
          <RevealText delay={0.2}>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif' }}>
              100+ yıllık birleşik deneyim. Her C-seviye liderimiz, yönettiği alanda bizzat sahada çalışmıştır. Masadan değil, operasyonun içinden geliyor.
            </p>
          </RevealText>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <RevealText key={member.name} delay={i * 0.08}>
              <motion.div
                className={`relative rounded-2xl overflow-hidden group cursor-pointer`}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
                whileHover={{
                  y: -8,
                  borderColor: `${member.color}30`,
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Avatar area */}
                <div
                  className={`relative h-48 flex items-center justify-center bg-gradient-to-br ${member.bg}`}
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                >
                  {/* Abstract pattern */}
                  <div className="absolute inset-0">
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                  </div>

                  {/* Avatar circle */}
                  <div className="relative">
                    <div
                      className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold relative"
                      style={{
                        background: `linear-gradient(135deg, ${member.color}20, ${member.color}08)`,
                        border: `2px solid ${member.color}40`,
                        fontFamily: 'Cormorant Garamond, serif',
                        color: member.color,
                        boxShadow: `0 0 30px ${member.color}20`,
                      }}
                    >
                      {member.initials}
                    </div>
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `radial-gradient(circle, ${member.color}30 0%, transparent 70%)`,
                        filter: 'blur(10px)',
                      }}
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                    />
                  </div>

                  {/* Experience badge */}
                  <div
                    className="absolute top-4 right-4 text-xs px-2 py-1 rounded-full"
                    style={{
                      background: 'rgba(5,7,11,0.8)',
                      border: `1px solid ${member.color}30`,
                      color: member.color,
                      fontFamily: 'Inter, sans-serif',
                    }}
                  >
                    {member.exp}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3
                    className="text-xl font-bold mb-1"
                    style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7' }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="text-xs mb-4"
                    style={{ color: member.color, fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
                  >
                    {member.title}
                  </p>

                  {/* Expertise tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {member.expertise.map((exp) => (
                      <span
                        key={exp}
                        className="text-xs px-2 py-0.5 rounded"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.07)',
                          color: '#9EA7B3',
                          fontFamily: 'Inter, sans-serif',
                        }}
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${member.color}08 0%, transparent 60%)` }}
                />
              </motion.div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
