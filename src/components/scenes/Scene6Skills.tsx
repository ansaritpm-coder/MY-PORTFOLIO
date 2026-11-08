import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, ChevronRight, Terminal, Cpu, Database, Cloud, Zap } from 'lucide-react';
import { SKILLS_CATEGORIES } from '../../data/portfolioData';
import { sound } from '../../audio/soundEngine';

export const Scene6Skills: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  useEffect(() => {
    // Jet flyby sound on scene start
    sound.playJetFlyby();

    // Auto cycle through the 4 categories progressively
    const interval = setInterval(() => {
      setActiveCategoryIndex((prev) => (prev + 1) % SKILLS_CATEGORIES.length);
      sound.playTacticalBeep(700 + Math.random() * 300);
    }, 4200);

    return () => clearInterval(interval);
  }, []);

  const currentCategory = SKILLS_CATEGORIES[activeCategoryIndex];

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'languages':
        return <Terminal className="w-5 h-5 text-orange-400" />;
      case 'frameworks':
        return <Cpu className="w-5 h-5 text-red-400" />;
      case 'databases':
        return <Database className="w-5 h-5 text-amber-400" />;
      case 'tools':
        return <Cloud className="w-5 h-5 text-cyan-400" />;
      default:
        return <Zap className="w-5 h-5 text-orange-400" />;
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-4 pt-16 sm:p-8 md:p-16 pb-24 md:pb-16 pointer-events-none z-10 overflow-hidden">
      {/* Top Jet Flyby Status Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-black/70 border-l-2 border-orange-500 p-2 sm:p-3 backdrop-blur-sm pointer-events-auto"
        >
          <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono text-orange-400">
            <Plane className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-pulse text-orange-400 flex-shrink-0" />
            <span className="font-bold tracking-wider sm:tracking-widest uppercase">
              SUPERSONIC AIR FLYBY ENGAGED // MACH 2.4
            </span>
          </div>
          <p className="text-gray-400 text-[9px] sm:text-[11px] font-mono mt-0.5 hidden xs:block">
            TWIN AFTERBURNER PLASMA TRAIL DEPLOYED // SYNCHRONIZING ARSENAL
          </p>
        </motion.div>

        {/* Category Selector Tabs - Horizontal Scroll on Mobile */}
        <div className="flex overflow-x-auto max-w-full gap-1.5 sm:gap-2 pointer-events-auto pb-1 no-scrollbar">
          {SKILLS_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.id}
              onClick={() => {
                sound.playTacticalBeep(800 + idx * 100);
                setActiveCategoryIndex(idx);
              }}
              className={`px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-mono tracking-wider transition-all rounded flex-shrink-0 ${
                activeCategoryIndex === idx
                  ? 'bg-orange-600 text-white font-bold border border-orange-400 shadow-[0_0_15px_rgba(255,85,0,0.5)]'
                  : 'bg-black/60 text-gray-400 hover:text-white border border-gray-800'
              }`}
            >
              {idx + 1}. {cat.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Progressive Skills Reveal Console */}
      <div className="my-auto max-w-4xl mx-auto w-full px-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="tactical-box p-4 sm:p-6 md:p-8 rounded-lg bg-black/85 border border-[#3A4B3A]/80 shadow-[0_0_40px_rgba(0,0,0,0.9)] backdrop-blur-md"
          >
            {/* Category Header */}
            <div className="flex items-center justify-between border-b border-[#3A4B3A] pb-3 sm:pb-4 mb-3 sm:mb-6">
              <div className="flex items-center space-x-2.5 sm:space-x-3">
                <div className="p-2 sm:p-2.5 bg-black/80 border border-orange-500/60 rounded">
                  {getCategoryIcon(currentCategory.id)}
                </div>
                <div>
                  <span className="text-[9px] sm:text-[10px] font-mono text-orange-400 tracking-[0.2em] sm:tracking-[0.25em] uppercase block">
                    ARSENAL CATEGORY 0{activeCategoryIndex + 1} // {currentCategory.badge}
                  </span>
                  <h3 className="text-lg sm:text-2xl md:text-3xl font-display font-black text-white uppercase tracking-wider text-glow-orange">
                    {currentCategory.name}
                  </h3>
                </div>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 text-xs font-mono text-gray-400 border border-gray-800 bg-black/50">
                {currentCategory.skills.length} MODULES READY
              </span>
            </div>

            {/* Individual Skills Grid - Revealed One by One */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 max-h-[48vh] sm:max-h-none overflow-y-auto sm:overflow-visible pr-1 sm:pr-0">
              {currentCategory.skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.12, duration: 0.4 }}
                  className="p-2.5 sm:p-3.5 bg-gradient-to-r from-[#0a0f0d] to-[#121a14] border border-[#1e2d22] hover:border-orange-500/80 transition-all rounded group relative overflow-hidden"
                >
                  {/* Glowing Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent group-hover:via-orange-400 transition-all" />

                  <div className="flex items-center justify-between mb-1">
                    <span className="font-display font-bold text-xs sm:text-sm tracking-wide text-white group-hover:text-orange-300 transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-mono text-orange-400 font-bold">
                      {skill.level}%
                    </span>
                  </div>

                  <p className="text-[10px] sm:text-[11px] font-mono text-gray-400 line-clamp-1 mb-1.5 sm:mb-2">
                    {skill.tagline}
                  </p>

                  {/* Level Meter Bar */}
                  <div className="w-full h-1 sm:h-1.5 bg-black/80 rounded-full overflow-hidden border border-gray-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ delay: 0.2 + index * 0.1, duration: 0.8 }}
                      className="h-full bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-400"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Hint */}
      <div className="flex items-center justify-between text-xs font-mono text-gray-500">
        <span className="text-orange-400/80">AIR DEFENSE MATRIX // ALL 4 CATEGORIES SYNCED</span>
        <span className="text-cyan-400/90 font-bold animate-pulse pointer-events-auto">
          ▼ SCROLL DOWN TO ENTER FULL DEVELOPER DOSSIER &amp; PROJECTS
        </span>
      </div>
    </div>
  );
};
