# THAMEEMUL ANSARI - Cinematic Military Portfolio & Full Stack Developer
Founder & CEO, ZaraxDigital | Indian Army Theme Interactive Portfolio

## 🚀 Quick Start Instructions

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Local Development Server (with HTTPS):**
   ```bash
   npm run dev
   ```
   Open https://localhost:5173 in your browser.

3. **Build for Production:**
   ```bash
   npm run build
   ```
   Output will be generated in the `dist/` folder ready for deployment to Vercel, Netlify, or Cloudflare Pages.

## 📂 Project Architecture

- **`src/`**
  - **`audio/soundEngine.ts`**: Web Audio API military sound effects (gunshots, jet afterburners, radar beeps, explosions).
  - **`components/3d/CinematicCanvas.tsx`**: Three.js / React Three Fiber interactive 3D scene (particles, smoke, lighting, soldier parallax).
  - **`components/scenes/`**: 6 cinematic story timeline scenes (War intro, Degree reveal, Full Stack developer, ZaraxDigital CEO, Soldier Identity reveal, Jet Air Superiority skills).
  - **`components/portfolio/PortfolioSection.tsx`**: Full developer dossier, About Me, Skills, Projects, and Contact Console.
  - **`components/ui/TacticalHUD.tsx`**: Tactical Recon HUD, lateral timeline, audio controls, and mobile navigation dock.
  - **`components/ui/ErrorBoundary.tsx`**: Global system error boundary preventing stack trace / path leakage.
  - **`components/ui/LoadingScreen.tsx`**: Bootloader diagnostic screen with sound arming.
  - **`services/firebaseConfig.ts`**: Firebase Firestore cloud synchronization.
  - **`services/databaseService.ts`**: IndexedDB storage (`ZaraxTacticalDB`) + Firebase Cloud sync + direct WhatsApp dispatch (+916383038726).
  - **`services/security.ts`**: Input sanitization, XSS neutralization, honeypot anti-bot validation, rate limiting.
- **`public/assets/`**: High-resolution soldier hero render, authentic reference photograph, and ZaraxDigital logo.
- **`firestore.rules`**: Production Firestore security rules for transmissions.
