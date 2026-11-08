import React, { useState, useEffect } from 'react';
import { Shield, Crosshair, Volume2, VolumeX, Terminal, Play } from 'lucide-react';
import { sound } from '../../audio/soundEngine';

interface LoadingScreenProps {
  onStart: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onStart }) => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('CALIBRATING TACTICAL SYSTEMS...');
  const [ready, setReady] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  useEffect(() => {
    const steps = [
      { at: 20, text: 'LOADING MILITARY ENVIRONMENT & ASSETS...' },
      { at: 45, text: 'ESTABLISHING SECURE PROTOCOL // THAMEEMUL ANSARI...' },
      { at: 70, text: 'INITIALIZING 3D VOLUMETRIC BATTLEFIELD ENGINE...' },
      { at: 90, text: 'PREPARING WEAPONS & TACTICAL DISPLAY...' },
      { at: 100, text: 'SYSTEM READY // ENGAGE EXPERIENCE' },
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setReady(true);
          return 100;
        }
        const next = prev + 2;
        const currentStep = steps.find((s) => s.at <= next && next < s.at + 25);
        if (currentStep) {
          setLoadingText(currentStep.text);
        }
        return next;
      });
    }, 35);

    return () => clearInterval(timer);
  }, []);

  const handleStart = () => {
    sound.init();
    if (!audioEnabled) {
      sound.toggleMute();
    } else {
      sound.playGunshot();
    }
    onStart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050706] text-white select-none overflow-hidden">
      {/* Background Military Grid & Scanline */}
      <div className="absolute inset-0 scanlines opacity-60 pointer-events-none" />
      <div 
        className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#3A4B3A_1px,transparent_1px),linear-gradient(to_bottom,#3A4B3A_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" 
      />

      {/* Vignette & Orange Glow */}
      <div className="absolute inset-0 bg-radial from-transparent via-black/60 to-black pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-600/10 blur-[120px] pointer-events-none" />

      {/* Main Tactical Box */}
      <div className="relative w-full max-w-xl p-4 sm:p-8 mx-3 sm:mx-4 tactical-box border border-[#3A4B3A]/60 bg-black/85 rounded-lg shadow-2xl">
        {/* Header HUD */}
        <div className="flex items-center justify-between border-b border-[#3A4B3A] pb-3 sm:pb-4 mb-4 sm:mb-6">
          <div className="flex items-center space-x-2.5 sm:space-x-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 border border-orange-500 flex items-center justify-center bg-orange-950/40 text-orange-400 flex-shrink-0">
              <Crosshair className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse-fast" />
            </div>
            <div>
              <div className="text-[10px] sm:text-xs text-orange-400 font-mono tracking-widest">TACTICAL OS v4.8</div>
              <div className="text-xs sm:text-sm font-display font-bold tracking-wider text-gray-200">
                THAMEEMUL ANSARI // DEPLOYMENT
              </div>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-block px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-mono tracking-widest bg-red-950/80 text-red-400 border border-red-700/60 uppercase animate-pulse">
              LIVE THEATER
            </span>
          </div>
        </div>

        {/* Tactical Officer Identification */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-4 sm:mb-6 font-mono text-xs">
          <div className="p-2.5 sm:p-3 bg-[#0a0f0c] border border-[#1e2a21] rounded">
            <span className="text-gray-500 block text-[9px] sm:text-[10px]">OPERATOR IDENTITY</span>
            <span className="text-white font-bold text-xs sm:text-sm tracking-wide">THAMEEMUL ANSARI</span>
            <span className="text-orange-400 block text-[9px] sm:text-[10px] mt-0.5">FULL STACK DEV // CEO</span>
          </div>
          <div className="p-2.5 sm:p-3 bg-[#0a0f0c] border border-[#1e2a21] rounded">
            <span className="text-gray-500 block text-[9px] sm:text-[10px]">AFFILIATION</span>
            <span className="text-white font-bold text-xs sm:text-sm tracking-wide">ZARAXDIGITAL</span>
            <span className="text-emerald-400 block text-[9px] sm:text-[10px] mt-0.5">ARUNACHALA HITECH ENG.</span>
          </div>
        </div>

        {/* Loading Progress Bar */}
        <div className="mb-4 sm:mb-6">
          <div className="flex justify-between items-center text-[11px] sm:text-xs font-mono mb-1.5 sm:mb-2">
            <span className="text-gray-400 flex items-center gap-1.5 sm:gap-2 truncate pr-2">
              <Terminal className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
              <span className="truncate">{loadingText}</span>
            </span>
            <span className="text-orange-400 font-bold flex-shrink-0">{progress}%</span>
          </div>
          <div className="w-full h-2.5 bg-black/80 border border-[#3A4B3A] p-0.5 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-400 transition-all duration-100 ease-out shadow-[0_0_12px_rgba(255,85,0,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Audio Toggle & Ready Action */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className="flex items-center space-x-2 text-xs font-mono text-gray-400 hover:text-white transition-colors px-3 py-2 border border-gray-800 hover:border-gray-600 bg-black/40"
          >
            {audioEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-emerald-400" />
                <span>AUDIO ENGINE: <strong className="text-emerald-400">ARMED</strong></span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-gray-500" />
                <span>AUDIO ENGINE: <strong className="text-gray-400">MUTED</strong></span>
              </>
            )}
          </button>

          <button
            onClick={handleStart}
            disabled={!ready}
            className={`w-full sm:w-auto px-6 py-3 font-display font-bold text-sm tracking-widest uppercase flex items-center justify-center space-x-3 transition-all duration-300 ${
              ready
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white cursor-pointer shadow-[0_0_25px_rgba(255,85,0,0.6)] border border-orange-400 scale-105 animate-pulse'
                : 'bg-gray-800/60 text-gray-500 border border-gray-700 cursor-not-allowed opacity-60'
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{ready ? 'ENGAGE CINEMATIC' : 'INITIALIZING...'}</span>
          </button>
        </div>

        {/* Footer info */}
        <div className="mt-6 pt-4 border-t border-gray-900 flex justify-between text-[10px] font-mono text-gray-500">
          <span>COORDINATES: 8.1833° N, 77.4119° E</span>
          <span>HEADPHONES RECOMMENDED</span>
        </div>
      </div>
    </div>
  );
};
