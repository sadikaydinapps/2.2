'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from './MagneticButton';

const navLinks = [
  { label: 'Hakkımızda', href: '#about' },
  { label: 'Hizmetler', href: '#services' },
  { label: 'Sektörler', href: '#sectors' },
  { label: 'Süreç', href: '#process' },
  { label: 'Referanslar', href: '#references' },
  { label: 'İletişim', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-[100]"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="mx-4 mt-4 rounded-2xl px-6 py-4 flex items-center justify-between transition-all duration-500"
          style={{
            background: scrolled
              ? 'rgba(5,7,11,0.85)'
              : 'rgba(5,7,11,0.3)',
            backdropFilter: 'blur(20px)',
            border: scrolled
              ? '1px solid rgba(214,176,74,0.15)'
              : '1px solid rgba(255,255,255,0.06)',
            boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.4)' : 'none',
          }}
        >
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-3 group"
            onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }}
          >
            <div className="relative w-10 h-10">
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <polygon
                  points="20,3 32,11 32,29 20,37 8,29 8,11"
                  fill="none"
                  stroke="#D6B04A"
                  strokeWidth="1"
                  opacity="0.7"
                />
                <polygon
                  points="20,8 28,14 28,26 20,32 12,26 12,14"
                  fill="none"
                  stroke="#D6B04A"
                  strokeWidth="0.5"
                  opacity="0.4"
                />
                <text
                  x="20"
                  y="24"
                  textAnchor="middle"
                  fill="#D6B04A"
                  fontSize="9"
                  fontFamily="Cormorant Garamond, serif"
                  fontWeight="700"
                >
                  NG
                </text>
              </svg>
              <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(circle, rgba(214,176,74,0.2) 0%, transparent 70%)',
                  filter: 'blur(8px)',
                }}
              />
            </div>
            <div>
              <div
                className="text-sm font-semibold tracking-widest uppercase"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: '#F7F7F7', letterSpacing: '0.2em' }}
              >
                NEW GLOBAL
              </div>
              <div className="text-[9px] tracking-[0.4em] uppercase" style={{ color: '#D6B04A' }}>
                GROUP
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="relative text-sm font-medium transition-colors duration-300 group"
                style={{ color: '#9EA7B3', fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
              >
                <span className="group-hover:text-[#F7F7F7] transition-colors duration-300">
                  {link.label}
                </span>
                <span
                  className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                  style={{ background: '#D6B04A' }}
                />
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <MagneticButton
              onClick={() => scrollToSection('#contact')}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #D6B04A, #B8942E)',
                color: '#05070B',
                fontFamily: 'Inter, sans-serif',
                boxShadow: '0 0 20px rgba(214,176,74,0.3)',
              } as React.CSSProperties}
            >
              Teklif Al
            </MagneticButton>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: '#D6B04A',
                transform: menuOpen ? 'rotate(45deg) translate(2px, 2px)' : 'none',
              }}
            />
            <span
              className="block w-4 h-px transition-all duration-300"
              style={{
                background: '#D6B04A',
                opacity: menuOpen ? 0 : 1,
                transform: menuOpen ? 'translateX(-10px)' : 'none',
              }}
            />
            <span
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: '#D6B04A',
                transform: menuOpen ? 'rotate(-45deg) translate(2px, -2px)' : 'none',
              }}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[90] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0"
              style={{ background: 'rgba(5,7,11,0.95)', backdropFilter: 'blur(20px)' }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              className="absolute top-24 left-4 right-4 rounded-2xl p-8 flex flex-col gap-6"
              style={{
                background: 'rgba(13,19,32,0.95)',
                border: '1px solid rgba(214,176,74,0.15)',
                backdropFilter: 'blur(20px)',
              }}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left text-lg font-medium pb-4 border-b"
                  style={{
                    color: '#9EA7B3',
                    borderColor: 'rgba(255,255,255,0.05)',
                    fontFamily: 'Cormorant Garamond, serif',
                  }}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ color: '#F7F7F7', x: 8 }}
                >
                  {link.label}
                </motion.button>
              ))}
              <button
                onClick={() => scrollToSection('#contact')}
                className="w-full py-3 rounded-xl text-sm font-semibold tracking-wide mt-2"
                style={{
                  background: 'linear-gradient(135deg, #D6B04A, #B8942E)',
                  color: '#05070B',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                Teklif Al
              </button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
