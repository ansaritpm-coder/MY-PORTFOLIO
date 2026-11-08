import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Layers } from 'lucide-react';
import { sound } from '../../audio/soundEngine';

export const Scene3FullStack: React.FC = () => {
  useEffect(() => {
    sound.playSubBassDrop();
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 pt-16 sm:p-8 md:p-16 pb-24 md:pb-16 pointer-events-none z-10 overflow-hidden">
      {/* Top Warning HUD */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md bg-black/60 border-l-2 border-red-500 p-3 sm:p-4 backdrop-blur-sm"
      >
        <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono text-red-500 mb-1">
          <Layers className="w-3.5 h-3.5 animate-pulse text-red-500" />
          <span className="tracking-widest uppercase">GROUND ZERO // ARCHITECTURAL REVEAL</span>
        </div>
        <p className="text-gray-300 text-[10px] sm:text-xs font-mono">
          ELEVATION: GROUND LEVEL // SECTOR OVERRIDE: FULL STACK CORE INITIATED
        </p>
      </motion.div>

      {/* Center Ground-Level Rising Text */}
      <div className="my-auto text-center px-2">
        <motion.div
          initial={{ y: 80, opacity: 0, rotateX: 45 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="perspective-1000 inline-block max-w-2xl"
        >
          {/* Subtitle Badge */}
          <div className="inline-flex items-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3 py-1 bg-red-950/60 border border-red-600/60 rounded mb-3 sm:mb-4">
            <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400" />
            <span className="text-[10px] sm:text-xs font-mono tracking-wider sm:tracking-widest text-red-300 uppercase font-bold">
              SUBSURFACE SYSTEM EMERGENCE
            </span>
          </div>

          {/* Huge Red Glowing Typography emerging from ground */}
          <h2 className="text-3xl sm:text-6xl md:text-8xl font-display font-black tracking-wider text-red-500 uppercase text-glow-red filter drop-shadow-[0_0_30px_rgba(229,62,62,0.8)]">
            FULL STACK
            <span className="block text-white text-2xl sm:text-5xl md:text-7xl mt-1 sm:mt-2 tracking-widest">
              DEVELOPER
            </span>
          </h2>

          {/* Core Stack Badges */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-4 sm:mt-6">
            <span className="px-2.5 sm:px-3 py-1 bg-black/70 border border-red-900/60 text-red-300 text-[10px] sm:text-xs font-mono flex items-center gap-1.5">
              <Server className="w-3 h-3 text-red-400" />
              BACKEND ENGINE
            </span>
            <span className="px-2.5 sm:px-3 py-1 bg-black/70 border border-red-900/60 text-red-300 text-[10px] sm:text-xs font-mono flex items-center gap-1.5">
              <Layers className="w-3 h-3 text-red-400" />
              FRONTEND INTERFACE
            </span>
            <span className="px-2.5 sm:px-3 py-1 bg-black/70 border border-red-900/60 text-red-300 text-[10px] sm:text-xs font-mono flex items-center gap-1.5">
              <Database className="w-3 h-3 text-red-400" />
              PERSISTENT DATA
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hint */}
      <div className="flex items-center justify-between text-xs font-mono text-gray-500">
        <span className="text-red-400/80">GROUND CAMERA ANGLE // VOLUMETRIC SMOKE CHARGE</span>
        <span className="text-orange-400/80 animate-pulse">
          ▼ SCROLL DOWN TO WITNESS EXECUTIVE BLAST IMPACT
        </span>
      </div>
    </div>
  );
};
