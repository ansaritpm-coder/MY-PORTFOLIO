import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, Star, Award } from 'lucide-react';
import { sound } from '../../audio/soundEngine';

export const Scene5FaceName: React.FC = () => {
  useEffect(() => {
    sound.playMetallicReveal();
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 pt-16 sm:p-8 md:p-16 pb-24 md:pb-16 pointer-events-none z-10 overflow-hidden">
      {/* Top Cleared Smoke Status */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-md bg-black/60 border-l-2 border-emerald-500 p-3 sm:p-4 backdrop-blur-sm"
      >
        <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono text-emerald-400 mb-1">
          <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
          <span className="tracking-wider sm:tracking-widest uppercase font-bold">
            THREAT NEUTRALIZED // SMOKE REDUCING
          </span>
        </div>
        <p className="text-gray-300 text-[10px] sm:text-xs font-mono">
          FACIAL IDENTIFICATION CONFIRMED: 99.8% MATCH // ADVANCING TO CAMERA
        </p>
      </motion.div>

      {/* Center Cinematic Name Reveal */}
      <div className="my-auto text-center px-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block relative max-w-4xl"
        >
          {/* Rank & Service Badge */}
          <div className="inline-flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1 bg-black/80 border border-gray-700 rounded-full mb-3 sm:mb-4 shadow-lg">
            <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-[9px] sm:text-[11px] font-mono tracking-[0.2em] sm:tracking-[0.3em] text-gray-300 uppercase">
              INDIAN ARMY OFFICER // CHIEF ARCHITECT
            </span>
            <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 fill-amber-400" />
          </div>

          {/* Large Metallic 3D Typography: THAMEEMUL in one line and ANSARI in next line */}
          <h1 className="font-display font-black uppercase text-metallic-silver filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] leading-tight">
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wider">
              THAMEEMUL
            </span>
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-widest text-metallic-silver mt-1 sm:mt-2">
              ANSARI
            </span>
          </h1>

          {/* Subtitle Banner */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-4 sm:mt-6 inline-block py-2 sm:py-2.5 px-4 sm:px-10 bg-gradient-to-r from-orange-950/80 via-black/90 to-orange-950/80 border-y-2 border-orange-500/70 shadow-[0_0_30px_rgba(255,85,0,0.3)] backdrop-blur-md"
          >
            <p className="text-[10px] sm:text-sm md:text-lg font-mono font-bold tracking-wider sm:tracking-widest text-orange-300 uppercase">
              FULL STACK DEVELOPER
              <span className="text-gray-500 mx-1.5 sm:mx-3">|</span>
              FOUNDER &amp; CEO – ZARAXDIGITAL
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Hint */}
      <div className="flex items-center justify-between text-xs font-mono text-gray-500">
        <span className="text-emerald-400/80">HERO STRIDE // OPTICAL TRACKING IN SYNC</span>
        <span className="text-orange-400/80 animate-pulse">
          ▼ SCROLL DOWN TO ENGAGE TECHNICAL AIR SUPERIORITY
        </span>
      </div>
    </div>
  );
};
