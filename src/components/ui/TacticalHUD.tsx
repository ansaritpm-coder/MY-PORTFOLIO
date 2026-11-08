import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Compass, Radio, FastForward, Target, ChevronLeft, ChevronRight } from 'lucide-react';
import { sound } from '../../audio/soundEngine';
import { SCENES } from '../../data/portfolioData';

interface TacticalHUDProps {
  currentScene: number; // 1-6 or 7 for portfolio
  onSelectScene: (sceneId: number) => void;
  mouseX: number;
  mouseY: number;
}

export const TacticalHUD: React.FC<TacticalHUDProps> = ({
  currentScene,
  onSelectScene,
  mouseX,
  mouseY,
}) => {
  const [isMuted, setIsMuted] = useState(sound.getIsMuted());
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, '0');
    const s = (totalSeconds % 60).toString().padStart(2, '0');
    return `00:${m}:${s}`;
  };

  const handleAudioToggle = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  // Compass heading calculated from mouse X (-1 to 1)
  const heading = Math.round(180 + mouseX * 45);

  const activeSceneData = SCENES.find((s) => s.id === currentScene) || {
    id: 7,
    name: 'PORTFOLIO DOSSIER',
    codeword: 'DOSSIER',
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-30 select-none overflow-hidden text-white font-mono text-xs">
      {/* 4 Corner Military Tactical HUD Brackets (Compact on Mobile) */}
      <div className="absolute top-2 left-2 sm:top-4 sm:left-4 w-6 h-6 sm:w-12 sm:h-12 border-t-2 border-l-2 border-orange-500/70 pointer-events-none" />
      <div className="absolute top-2 right-2 sm:top-4 sm:right-4 w-6 h-6 sm:w-12 sm:h-12 border-t-2 border-r-2 border-orange-500/70 pointer-events-none" />
      <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 w-6 h-6 sm:w-12 sm:h-12 border-b-2 border-l-2 border-orange-500/70 pointer-events-none" />
      <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 w-6 h-6 sm:w-12 sm:h-12 border-b-2 border-r-2 border-orange-500/70 pointer-events-none" />

      {/* Top Bar HUD */}
      <div className="absolute top-2 left-2 right-2 sm:top-4 sm:left-16 sm:right-16 flex items-center justify-between border-b border-[#3A4B3A]/40 pb-2 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[3px] px-2 sm:px-3">
        {/* Left: Mission Telemetry */}
        <div className="flex items-center space-x-2 sm:space-x-6 pointer-events-auto">
          <div className="flex items-center space-x-1.5 sm:space-x-2 text-orange-400">
            <Radio className="w-3.5 h-3.5 animate-pulse text-red-500 flex-shrink-0" />
            <span className="font-bold tracking-widest text-[11px] sm:text-xs">DEFCON-1</span>
          </div>

          <div className="hidden sm:flex items-center space-x-2 text-gray-400">
            <span className="text-gray-600">TIME:</span>
            <span className="text-white font-bold">{formatTime(seconds)}</span>
          </div>

          <div className="hidden md:flex items-center space-x-2 text-gray-400">
            <span className="text-gray-600">SECTOR:</span>
            <span className="text-emerald-400 font-bold">8.183°N / 77.411°E</span>
          </div>

          <div className="hidden xl:flex items-center space-x-2 text-gray-400">
            <span className="text-gray-600">OPERATOR:</span>
            <span className="text-orange-400 font-bold tracking-wider">THAMEEMUL ANSARI</span>
          </div>

          <div className="hidden lg:flex items-center space-x-2 text-gray-400">
            <Compass className="w-3.5 h-3.5 text-orange-500" />
            <span className="text-gray-600">HDG:</span>
            <span className="text-white font-bold">{heading}° {heading > 180 ? 'SW' : 'SE'}</span>
          </div>
        </div>

        {/* Right: Sound Control & Skip Button */}
        <div className="flex items-center space-x-2 sm:space-x-3 pointer-events-auto">
          <button
            onClick={handleAudioToggle}
            className="flex items-center space-x-1.5 px-2 sm:px-2.5 py-1 bg-black/60 border border-gray-800 hover:border-orange-500/60 rounded text-gray-300 hover:text-white transition-colors"
            title="Toggle Audio"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-gray-500" />
                <span className="hidden sm:inline text-[10px]">MUTED</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="hidden sm:inline text-[10px] text-emerald-400">AUDIO</span>
              </>
            )}
          </button>

          <button
            onClick={() => onSelectScene(7)}
            className="flex items-center space-x-1 px-2 sm:px-3 py-1 bg-orange-600/20 hover:bg-orange-600/40 border border-orange-500/50 hover:border-orange-400 text-orange-300 hover:text-white rounded text-[10px] sm:text-[11px] font-bold tracking-wider transition-all shadow-[0_0_10px_rgba(255,85,0,0.3)]"
          >
            <FastForward className="w-3 h-3" />
            <span className="uppercase">{currentScene === 7 ? 'TOP' : 'DOSSIER'}</span>
          </button>
        </div>
      </div>

      {/* Right Lateral HUD: Desktop Scene Navigator (Hidden on Mobile) */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex flex-col space-y-2 pointer-events-auto">
        <div className="text-[10px] text-gray-500 font-mono tracking-widest text-right mb-1 pr-1">
          TACTICAL TIMELINE
        </div>
        {SCENES.map((scene) => {
          const isActive = currentScene === scene.id;
          return (
            <button
              key={scene.id}
              onClick={() => {
                sound.playTacticalBeep(600 + scene.id * 80);
                onSelectScene(scene.id);
              }}
              className={`group flex items-center justify-end space-x-3 text-right py-1.5 px-2 transition-all ${
                isActive
                  ? 'text-orange-400 font-bold bg-orange-950/40 border-r-2 border-orange-500'
                  : 'text-gray-500 hover:text-gray-300 border-r-2 border-gray-800 hover:border-gray-600'
              }`}
            >
              <div className="flex flex-col items-end">
                <span className="text-[9px] text-gray-500 tracking-widest font-mono">
                  {scene.codeword}
                </span>
                <span className="text-[11px] font-display uppercase tracking-wider">
                  {scene.name}
                </span>
              </div>
              <div
                className={`w-2 h-2 rounded-full transition-transform ${
                  isActive ? 'bg-orange-500 scale-125 shadow-[0_0_8px_#FF5500]' : 'bg-gray-700 group-hover:bg-gray-500'
                }`}
              />
            </button>
          );
        })}

        {/* Portfolio quick link in lateral */}
        <button
          onClick={() => {
            sound.playTacticalBeep(1100);
            onSelectScene(7);
          }}
          className={`group flex items-center justify-end space-x-3 text-right py-1.5 px-2 transition-all mt-2 ${
            currentScene === 7
              ? 'text-cyan-400 font-bold bg-cyan-950/40 border-r-2 border-cyan-400'
              : 'text-gray-500 hover:text-cyan-300 border-r-2 border-gray-800'
          }`}
        >
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-cyan-600 tracking-widest font-mono">DOSSIER</span>
            <span className="text-[11px] font-display uppercase tracking-wider text-cyan-400">
              FULL PORTFOLIO
            </span>
          </div>
          <div
            className={`w-2 h-2 rounded-full transition-transform ${
              currentScene === 7 ? 'bg-cyan-400 scale-125 shadow-[0_0_8px_#00F0FF]' : 'bg-gray-700'
            }`}
          />
        </button>
      </div>

      {/* Bottom Center: Interactive Mouse & Scroll Indicator (Desktop View) */}
      {currentScene <= 6 && (
        <div className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center pointer-events-auto">
          <div className="text-[10px] text-orange-400/90 font-mono tracking-widest uppercase mb-1.5 animate-pulse flex items-center gap-1.5">
            <Target className="w-3 h-3" />
            <span>SCROLL OR USE MOUSE WHEEL TO ADVANCE THE MISSION</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent to-orange-500/60" />
            <div className="w-4 h-6 border border-orange-500/80 rounded-full flex justify-center pt-1">
              <div className="w-1 h-2 bg-orange-500 rounded-full animate-bounce" />
            </div>
            <div className="w-16 h-[2px] bg-gradient-to-l from-transparent to-orange-500/60" />
          </div>
        </div>
      )}

      {/* Mobile Floating Tactical Navigation Controls (Visible on Phone/Tablet) */}
      {currentScene <= 6 && (
        <div className="md:hidden absolute bottom-3 left-3 right-3 flex flex-col items-center pointer-events-auto">
          <div className="w-full max-w-sm bg-black/85 border border-[#3A4B3A] p-2 rounded-lg flex items-center justify-between shadow-2xl backdrop-blur-md">
            {/* Prev Button */}
            <button
              onClick={() => {
                sound.playTacticalBeep(600);
                onSelectScene(Math.max(1, currentScene - 1));
              }}
              disabled={currentScene === 1}
              className={`p-2 rounded border text-xs font-mono flex items-center space-x-1 ${
                currentScene === 1
                  ? 'border-gray-800 text-gray-600 opacity-40 cursor-not-allowed'
                  : 'border-orange-500/40 text-orange-400 active:bg-orange-950/60'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="text-[10px]">PREV</span>
            </button>

            {/* Current Scene Display */}
            <div className="text-center px-2">
              <div className="text-[9px] text-gray-500 uppercase tracking-widest">
                SCENE 0{currentScene} / 06
              </div>
              <div className="text-[11px] font-display font-bold text-orange-300 truncate max-w-[140px] uppercase">
                {activeSceneData.name}
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={() => {
                sound.playTacticalBeep(700);
                onSelectScene(Math.min(7, currentScene + 1));
              }}
              className="p-2 rounded border border-orange-500/60 bg-orange-950/40 text-orange-300 active:bg-orange-900/60 text-xs font-mono flex items-center space-x-1 shadow-[0_0_8px_rgba(255,85,0,0.3)]"
            >
              <span className="text-[10px] font-bold">
                {currentScene === 6 ? 'DOSSIER' : 'NEXT'}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="text-[9px] text-gray-400 font-mono tracking-widest mt-1 uppercase animate-pulse">
            SWIPE UP / DOWN OR TAP CONTROLS
          </div>
        </div>
      )}

      {/* Crosshair Center Reticle Overlay (Desktop only) */}
      <div 
        className="hidden md:block absolute w-6 h-6 border border-orange-500/20 rounded-full pointer-events-none transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${((mouseX + 1) / 2) * 100}%`,
          top: `${((mouseY + 1) / 2) * 100}%`,
        }}
      >
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-orange-500/30" />
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-orange-500/30" />
      </div>
    </div>
  );
};
