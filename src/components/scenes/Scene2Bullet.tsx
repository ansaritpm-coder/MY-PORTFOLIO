import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Zap, Sparkles } from 'lucide-react';
import { sound } from '../../audio/soundEngine';

export const Scene2Bullet: React.FC = () => {
  const [impacted, setImpacted] = useState(false);

  useEffect(() => {
    sound.playGunshot();
    const whooshTimer = setTimeout(() => {
      sound.playBulletWhoosh();
    }, 400);

    const impactTimer = setTimeout(() => {
      sound.playImpactSparks();
      setImpacted(true);
    }, 2800);

    return () => {
      clearTimeout(whooshTimer);
      clearTimeout(impactTimer);
    };
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 pt-16 sm:p-8 md:p-16 pb-24 md:pb-16 pointer-events-none z-10 overflow-hidden">
      {/* Top Telemetry */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md bg-black/60 border-l-2 border-amber-400 p-3 sm:p-4 backdrop-blur-sm"
      >
        <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono text-amber-400 mb-1">
          <Zap className="w-3.5 h-3.5 animate-pulse text-amber-400" />
          <span className="tracking-widest uppercase">BALLISTIC TIME DILATION // SLOW MOTION</span>
        </div>
        <p className="text-gray-300 text-[10px] sm:text-xs font-mono tracking-wide">
          CALIBER: 5.56x45mm NATO // TRAJECTORY VELOCITY: 910 m/s [SCALED]
        </p>
      </motion.div>

      {/* Floating 3D Ballistic Typography Tracking Above the Bullet */}
      <div className="relative w-full my-auto px-2">
        <motion.div
          initial={{ x: '-20%', opacity: 0 }}
          animate={{ x: '0%', opacity: 1 }}
          transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-2xl mx-auto text-center"
        >
          {/* Glowing Golden Badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="inline-flex items-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3 py-1 bg-amber-500/10 border border-amber-500/50 rounded-full mb-2 sm:mb-3 shadow-[0_0_15px_rgba(255,184,0,0.3)]"
          >
            <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
            <span className="text-[10px] sm:text-xs font-mono tracking-wider sm:tracking-widest text-amber-300 uppercase font-bold">
              ACADEMIC QUALIFICATION MILESTONE
            </span>
          </motion.div>

          {/* Main Glowing Golden Typography */}
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-display font-black tracking-wide text-amber-300 uppercase text-glow-gold filter drop-shadow-[0_0_20px_rgba(255,184,0,0.6)]">
            B.E. COMPUTER SCIENCE
            <span className="block text-xl sm:text-3xl md:text-5xl text-white mt-1">
              AND ENGINEERING
            </span>
          </h2>

          {/* College Name in 3D Motion */}
          <div className="mt-3 sm:mt-4 inline-block px-4 sm:px-6 py-1.5 sm:py-2 bg-black/75 border border-amber-500/40 rounded backdrop-blur-md">
            <div className="flex items-center justify-center space-x-1.5 sm:space-x-2 text-[11px] sm:text-sm font-mono text-gray-200 tracking-wider">
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 flex-shrink-0" />
              <span className="font-semibold text-amber-100">
                Arunachala HiTech Engineering College
              </span>
            </div>
          </div>
        </motion.div>

        {/* Impact sparks visual trigger on right */}
        {impacted && (
          <motion.div
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute right-[15%] top-1/2 -translate-y-1/2 w-24 h-24 bg-radial from-amber-300 via-orange-500 to-transparent rounded-full pointer-events-none flex items-center justify-center"
          >
            <Sparkles className="w-8 h-8 text-white animate-spin" />
          </motion.div>
        )}
      </div>

      {/* Bottom Hint */}
      <div className="flex items-center justify-between text-xs font-mono text-gray-500">
        <span className="text-amber-400/80">NON-GRAPHIC IMPACT DETECTED // SPARKS EMITTED</span>
        <span className="text-orange-400/80 animate-pulse">
          ▼ SCROLL DOWN TO REVEAL FULL STACK ARCHITECTURE
        </span>
      </div>
    </div>
  );
};
