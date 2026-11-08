import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, ShieldAlert, Sparkles, Building2, Crown } from 'lucide-react';
import { sound } from '../../audio/soundEngine';

export const Scene4ZaraxCEO: React.FC = () => {
  const [shaking, setShaking] = useState(true);

  useEffect(() => {
    sound.playExplosion();
    const timer = setTimeout(() => setShaking(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`absolute inset-0 flex flex-col justify-between p-4 pt-16 sm:p-8 md:p-16 pb-24 md:pb-16 pointer-events-none z-10 overflow-hidden ${
        shaking ? 'shake-intense' : ''
      }`}
    >
      {/* Top Threat & Cover Alert */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md bg-black/70 border-l-2 border-orange-500 p-3 sm:p-4 backdrop-blur-sm"
      >
        <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono text-orange-400 mb-1">
          <ShieldAlert className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500 animate-bounce flex-shrink-0" />
          <span className="tracking-wider sm:tracking-widest uppercase font-bold">
            SOLDIER TAKING COVER // DETONATION PROTOCOL
          </span>
        </div>
        <p className="text-gray-300 text-[10px] sm:text-xs font-mono">
          ENEMY SILHOUETTES TARGETED // HIGH-YIELD BLAST WAVE INITIATED
        </p>
      </motion.div>

      {/* Dramatic Center Reveal of ZaraxDigital Logo & Title */}
      <div className="my-auto text-center relative px-2">
        {/* Fire Backdrop Glow Halo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-orange-600/30 rounded-full blur-[80px] sm:blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ scale: 0.2, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.175, 0.885, 0.32, 1.275] }}
          className="inline-block relative z-20 max-w-xl"
        >
          {/* Logo Frame Container */}
          <div className="relative mx-auto mb-3 sm:mb-6 p-1.5 sm:p-2 rounded-xl bg-gradient-to-b from-black/80 via-black/90 to-black/80 border-2 border-cyan-400/80 shadow-[0_0_50px_rgba(0,240,255,0.4),0_0_80px_rgba(255,85,0,0.5)] max-w-[200px] sm:max-w-sm md:max-w-md backdrop-blur-md">
            <img
              src="/assets/zarax-logo.jpg"
              alt="ZaraxDigital Logo"
              className="w-full h-auto rounded-lg object-contain filter drop-shadow-[0_0_20px_rgba(0,240,255,0.7)]"
            />
            {/* Corner Tactical Accents */}
            <div className="absolute -top-1 -left-1 w-3 sm:w-4 h-3 sm:h-4 border-t-2 border-l-2 border-cyan-400" />
            <div className="absolute -top-1 -right-1 w-3 sm:w-4 h-3 sm:h-4 border-t-2 border-r-2 border-cyan-400" />
            <div className="absolute -bottom-1 -left-1 w-3 sm:w-4 h-3 sm:h-4 border-b-2 border-l-2 border-cyan-400" />
            <div className="absolute -bottom-1 -right-1 w-3 sm:w-4 h-3 sm:h-4 border-b-2 border-r-2 border-cyan-400" />
          </div>

          {/* Executive Titles */}
          <div className="inline-flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1 sm:py-1.5 bg-gradient-to-r from-orange-600/30 to-amber-600/30 border border-orange-500/60 rounded-full mb-2 sm:mb-3 backdrop-blur-sm">
            <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-400" />
            <span className="text-[10px] sm:text-xs md:text-sm font-mono tracking-[0.2em] sm:tracking-[0.3em] text-orange-300 uppercase font-black">
              FOUNDER &amp; CEO
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-7xl font-display font-black tracking-wider sm:tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400 uppercase text-glow-cyan">
            ZARAXDIGITAL
          </h2>

          <p className="mt-1 sm:mt-2 text-[10px] sm:text-xs md:text-sm font-mono text-gray-300 max-w-md mx-auto tracking-wider uppercase">
            NEXT-GEN DIGITAL VENTURE &amp; SOFTWARE AGENCY
          </p>
        </motion.div>
      </div>

      {/* Bottom Hint */}
      <div className="flex items-center justify-between text-xs font-mono text-gray-500">
        <span className="text-orange-400/80">VOLUMETRIC BLAST // HEAT HAZE DISSIPATING</span>
        <span className="text-orange-400/80 animate-pulse">
          ▼ SCROLL DOWN TO REVEAL THE COMMANDING IDENTITY
        </span>
      </div>
    </div>
  );
};
