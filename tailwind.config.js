/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        military: {
          dark: '#050706',
          panel: '#0B0F0D',
          border: '#1E2822',
          olive: '#4B5320',
          army: '#3A4B3A',
          camo: '#233026',
          gold: '#FFB800',
          orange: '#FF5500',
          red: '#E53E3E',
          cyan: '#00F0FF',
          accent: '#FF7700',
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace', 'Courier New'],
        display: ['"Orbitron"', '"Rajdhani"', 'sans-serif'],
        military: ['"Black Ops One"', 'cursive', 'Impact', 'sans-serif'],
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 8s linear infinite',
        'flicker': 'flicker 0.15s infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      }
    },
  },
  plugins: [],
}
