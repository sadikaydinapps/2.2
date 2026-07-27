'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ background: '#05070B' }}
          exit={{
            opacity: 0,
            scale: 1.05,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
          }}
        >
          {/* Background particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: Math.random() * 3 + 1,
                  height: Math.random() * 3 + 1,
                  background: '#D6B04A',
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  y: [0, -30, -60],
                }}
                transition={{
                  duration: Math.random() * 2 + 1,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-16"
          >
            <div className="flex flex-col items-center">
              {/* Logo mark */}
              <div className="relative mb-6">
                <div className="w-20 h-20 relative">
                  <div className="absolute inset-0 rounded-full border border-[rgba(214,176,74,0.3)]" />
                  <div className="absolute inset-2 rounded-full border border-[rgba(214,176,74,0.2)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg viewBox="0 0 80 80" className="w-full h-full">
                      <polygon
                        points="40,10 60,25 60,55 40,70 20,55 20,25"
                        fill="none"
                        stroke="#D6B04A"
                        strokeWidth="1.5"
                        opacity="0.6"
                      />
                      <polygon
                        points="40,20 54,30 54,50 40,60 26,50 26,30"
                        fill="none"
                        stroke="#D6B04A"
                        strokeWidth="1"
                        opacity="0.4"
                      />
                      <text
                        x="40"
                        y="44"
                        textAnchor="middle"
                        fill="#D6B04A"
                        fontSize="14"
                        fontFamily="Cormorant Garamond, serif"
                        fontWeight="700"
                        letterSpacing="1"
                      >
                        NG
                      </text>
                    </svg>
                  </div>
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(214,176,74,0.2) 0%, transparent 70%)',
                    filter: 'blur(10px)',
                  }}
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>

              <h1
                className="text-2xl tracking-[0.4em] uppercase"
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  color: '#F7F7F7',
                  letterSpacing: '0.4em',
                }}
              >
                NEW GLOBAL
              </h1>
              <p
                className="text-xs tracking-[0.6em] uppercase mt-1"
                style={{ color: '#D6B04A', letterSpacing: '0.6em' }}
              >
                GROUP
              </p>
              <p
                className="text-xs mt-3 tracking-wider"
                style={{ color: 'rgba(158,167,179,0.5)', fontFamily: 'Inter, sans-serif', letterSpacing: '0.15em' }}
              >
                Kurumsal Operasyonlarda Yeni Standart
              </p>
            </div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div
              className="w-64 h-px overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.1)' }}
            >
              <motion.div
                className="h-full"
                style={{
                  background: 'linear-gradient(90deg, #D6B04A, #E8C96A)',
                  width: `${Math.min(progress, 100)}%`,
                  transition: 'width 0.1s ease',
                  boxShadow: '0 0 10px rgba(214,176,74,0.8)',
                }}
              />
            </div>
            <div
              className="text-center mt-4 text-xs tracking-widest"
              style={{ color: 'rgba(158,167,179,0.6)', fontFamily: 'Inter, sans-serif' }}
            >
              {Math.round(Math.min(progress, 100))}%
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
