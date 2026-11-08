import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Flame } from 'lucide-react';

export const Scene1Intro: React.FC = () => {
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 pt-16 sm:p-8 md:p-16 pb-24 md:pb-16 pointer-events-none z-10">
      {/* Top Tactical Brief */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="max-w-md bg-black/60 border-l-2 border-orange-500 p-3 sm:p-4 backdrop-blur-sm"
      >
        <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono text-orange-400 mb-1">
          <Flame className="w-3.5 h-3.5 animate-pulse text-orange-500" />
          <span className="tracking-widest uppercase">THEATER OF ENGAGEMENT // ACTIVE</span>
        </div>
        <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
          The battleground of high-performance architecture begins here. Stand by for tactical identity clearance.
        </p>
      </motion.div>

      {/* Center Cinematic Title */}
      <div className="text-center my-auto px-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="inline-block max-w-xl"
        >
          <div className="flex items-center justify-center space-x-2 sm:space-x-3 mb-2 sm:mb-3">
            <div className="h-[1px] w-8 sm:w-12 bg-gradient-to-r from-transparent to-orange-500" />
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] sm:tracking-[0.4em] text-orange-400 uppercase font-semibold">
              OPERATION CODE WARRIOR
            </span>
            <div className="h-[1px] w-8 sm:w-12 bg-gradient-to-l from-transparent to-orange-500" />
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-7xl font-display font-black tracking-wider text-white uppercase text-glow-orange mb-2 sm:mb-4">
            INDIAN ARMY
            <span className="block text-xl sm:text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 mt-1 font-mono tracking-widest">
              OFFICER PROTOCOL
            </span>
          </h1>

          <p className="text-[10px] sm:text-xs font-mono text-gray-300 max-w-md mx-auto tracking-wider uppercase bg-black/50 py-1.5 px-3 sm:px-4 border-y border-[#3A4B3A]/60">
            SOLDIER ON STATION // COMBAT RIFLE ENGAGED
          </p>
        </motion.div>
      </div>

      {/* Bottom Mission Cue */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="hidden md:flex items-center justify-between text-xs font-mono text-gray-500"
      >
        <span className="flex items-center gap-2">
          <Target className="w-3.5 h-3.5 text-orange-500" />
          CAMERA DOLLEYING FORWARD
        </span>
        <span className="tracking-widest text-orange-400/80 animate-pulse">
          ▼ SCROLL DOWN TO TRIGGER BALLISTIC TIMELINE
        </span>
      </motion.div>
    </div>
  );
};
