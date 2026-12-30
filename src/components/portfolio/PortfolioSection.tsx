import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code,
  Layers,
  Terminal,
  ExternalLink,
  Mail,
  Send,
  MapPin,
  Award,
  GraduationCap,
  Briefcase,
  Cpu,
  ChevronUp,
  Sparkles,
  CheckCircle2,
  Copy,
  Radio,
  ShieldCheck,
  ShieldAlert,
  Database,
  Lock,
  Cloud,
  Settings,
  Download,
  Trash2,
  X,
  ChevronDown,
} from 'lucide-react';
import {
  PROJECTS_DATA,
  SKILLS_CATEGORIES,
  PROFILE_INFO,
  SERVICES_DATA,
  FAQ_DATA,
} from '../../data/portfolioData';
import { sound } from '../../audio/soundEngine';
import { TacticalSecurity } from '../../services/security';
import { tacticalDB, TransmissionRecord } from '../../services/databaseService';
import { isFirebaseConfigured } from '../../services/firebaseConfig';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.698.074-1.111-.059-.267-.086-.612-.206-1.077-.406-1.99-.854-3.283-2.883-3.383-3.016-.1-.134-.807-1.076-.807-2.053 0-.978.508-1.458.689-1.657.18-.2.394-.25.526-.25.132 0 .264.002.378.007.121.006.282-.046.441.336.164.394.56 1.365.61 1.465.049.1.082.217.016.35-.065.133-.098.217-.197.333-.098.117-.208.261-.297.35-.1.1-.205.209-.089.408.116.199.516.852 1.107 1.378.761.678 1.403.888 1.602.988.199.1.316.084.433-.05.117-.134.504-.585.637-.785.133-.2.267-.167.449-.1.182.067 1.157.546 1.356.646.199.1.332.15.381.233.049.083.049.483-.095.888z" />
    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.98-1.39A9.957 9.957 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.058c-1.607 0-3.113-.448-4.408-1.226l-.316-.188-2.964.827.838-2.89-.207-.329A8.04 8.04 0 0 1 3.942 12c0-4.444 3.614-8.058 8.058-8.058 4.444 0 8.058 3.614 8.058 8.058 0 4.444-3.614 8.058-8.058 8.058z" />
  </svg>
);

interface PortfolioSectionProps {
  onBackToCinematic: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onBackToCinematic }) => {
  const [activeSkillTab, setActiveSkillTab] = useState<'all' | 'languages' | 'frameworks' | 'databases' | 'tools'>('all');
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  // WhatsApp Configuration State
  const [whatsappNumber, setWhatsappNumber] = useState<string>(() => {
    const saved = localStorage.getItem('zarax_whatsapp_number');
    if (!saved || saved.includes('9876543210')) {
      localStorage.setItem('zarax_whatsapp_number', '+916383038726');
      return '+916383038726';
    }
    return saved;
  });
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [tempPhoneInput, setTempPhoneInput] = useState(whatsappNumber);

  // Contact Form & Security State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '', // anti-bot trap
  });
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [messageSent, setMessageSent] = useState(false);
  const [lastSavedRecord, setLastSavedRecord] = useState<TransmissionRecord | null>(null);
  const [isDispatching, setIsDispatching] = useState(false);

  // Database Vault Review State
  const [showVault, setShowVault] = useState(false);
  const [vaultRecords, setVaultRecords] = useState<TransmissionRecord[]>([]);

  // Load transmissions on vault open
  useEffect(() => {
    if (showVault) {
      tacticalDB.getAllTransmissions().then((data) => setVaultRecords(data));
    }
  }, [showVault]);

  const handleCopyEmail = (email: string) => {
    sound.playTacticalBeep(920);
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2500);
  };

  const handleSavePhone = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playTacticalBeep(900);
    const cleaned = tempPhoneInput.trim();
    setWhatsappNumber(cleaned);
    localStorage.setItem('zarax_whatsapp_number', cleaned);
    setIsEditingPhone(false);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError(null);

    // 1. Validate & Sanitize via Security Suite
    const validation = TacticalSecurity.validateAndSanitize(contactForm);
    if (!validation.isValid || !validation.cleanData) {
      sound.playTacticalBeep(450);
      setSecurityError(validation.error || 'SECURITY PROTOCOL VIOLATION');
      return;
    }

    setIsDispatching(true);
    sound.playTacticalBeep(1100);

    try {
      // 2. Persist in IndexedDB Database
      const record = await tacticalDB.saveTransmission(validation.cleanData);
      TacticalSecurity.recordSubmission();
      setLastSavedRecord(record);

      // 3. Connect to WhatsApp with encrypted/formatted briefing
      const waUrl = tacticalDB.buildWhatsAppDispatchUrl(validation.cleanData, whatsappNumber);

      setMessageSent(true);
      setIsDispatching(false);

      // Open WhatsApp Dispatch directly in a new tab
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      // Reset form
      setContactForm({ name: '', email: '', subject: '', message: '', honeypot: '' });
    } catch (err) {
      console.error('Transmission Database Error:', err);
      setIsDispatching(false);
      setSecurityError('DATABASE STORAGE EXCEPTION: Secure write failed.');
    }
  };

  const handleExportVaultJSON = () => {
    sound.playTacticalBeep(980);
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(vaultRecords, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `ZARAX_DISPATCH_DATABASE_AUDIT_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const filteredSkills =
    activeSkillTab === 'all'
      ? SKILLS_CATEGORIES.flatMap((c) => c.skills)
      : SKILLS_CATEGORIES.find((c) => c.id === activeSkillTab)?.skills || [];

  return (
    <div className="relative min-h-screen bg-[#050706] text-white pb-16 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto z-20">
      {/* Background Subtle Camo Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b251e_1px,transparent_1px),linear-gradient(to_bottom,#1b251e_1px,transparent_1px)] bg-[size:32px_32px] opacity-20 pointer-events-none" />

      {/* Semantic Sticky Navigation Header */}
      <header className="sticky top-0 z-30 -mx-3 sm:-mx-6 lg:-mx-8 px-3 sm:px-6 lg:px-8 py-3 mb-6 sm:mb-10 bg-[#050706]/90 backdrop-blur-md border-b border-[#1e2a21]">
        <nav aria-label="Primary Navigation" className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <a href="#about" className="flex items-center space-x-2.5 text-white hover:text-orange-400 transition-colors">
            <img
              src="/assets/zarax-logo.jpg"
              alt="Zarax Digital"
              width={32}
              height={32}
              decoding="async"
              className="w-8 h-8 rounded border border-cyan-500/60 object-contain bg-black"
            />
            <span className="font-display font-bold text-sm sm:text-base tracking-wider">ZARAX DIGITAL</span>
          </a>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-[11px] sm:text-xs font-mono">
            <a href="#about" className="text-gray-300 hover:text-orange-400 transition-colors">About</a>
            <a href="#services" className="text-gray-300 hover:text-orange-400 transition-colors">Services</a>
            <a href="#skills" className="text-gray-300 hover:text-orange-400 transition-colors">Skills</a>
            <a href="#projects" className="text-gray-300 hover:text-orange-400 transition-colors">Projects</a>
            <a href="#faq" className="text-gray-300 hover:text-orange-400 transition-colors">FAQ</a>
            <a
              href="#contact"
              className="px-2.5 py-1 bg-orange-600/20 hover:bg-orange-600/40 border border-orange-500/60 text-orange-300 hover:text-white rounded font-bold transition-colors"
            >
              Hire / Contact
            </a>
            <button
              type="button"
              onClick={onBackToCinematic}
              className="hidden sm:inline-flex items-center space-x-1 px-2.5 py-1 bg-black/70 hover:bg-[#151f18] border border-[#3A4B3A] text-gray-300 hover:text-white rounded transition-colors"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>3D INTRO</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Dossier Header */}
      <div className="relative border border-[#2b3a2e] bg-gradient-to-r from-[#0a0f0c] via-[#0d1410] to-[#0a0f0c] p-4 sm:p-6 lg:p-10 rounded-xl mb-10 sm:mb-16 tactical-box shadow-2xl">
        <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
          {/* Avatar Officer Render with Metallic Glow */}
          <div className="relative flex-shrink-0">
            <div className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-xl overflow-hidden border-2 border-orange-500 shadow-[0_0_35px_rgba(255,85,0,0.4)]">
              <img
                src="/assets/soldier-hero.jpg"
                alt="Thameemul Ansari, Founder and Full Stack Developer at Zarax Digital"
                width={172}
                height={172}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-10 sm:right-12 flex justify-between items-center text-[9px] sm:text-[10px] font-mono bg-black/80 px-1.5 py-0.5 rounded border border-orange-500/40">
                <span className="text-orange-400 font-bold">DEV</span>
                <span className="text-emerald-400">ACTIVE</span>
              </div>
            </div>
            {/* Zarax Digital Mini Hologram */}
            <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-black/90 border border-cyan-400/80 p-1 shadow-lg">
              <img
                src="/assets/zarax-logo.jpg"
                alt="Zarax Digital logo"
                width={46}
                height={46}
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Dossier Information */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-2.5 sm:px-3 py-1 bg-orange-950/60 border border-orange-500/50 rounded-full mb-3 text-[11px] sm:text-xs font-mono text-orange-400 tracking-wider sm:tracking-widest">
              <Radio className="w-3.5 h-3.5 text-orange-400 animate-pulse flex-shrink-0" />
              <span>ZARAX DIGITAL // CUSTOM WEB APP &amp; FULL-STACK STUDIO</span>
            </div>

            <h1 className="font-display font-black tracking-wider text-white uppercase leading-tight mb-2">
              <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl">
                THAMEEMUL ANSARI
              </span>
              <span className="block text-sm sm:text-lg md:text-xl text-orange-400 tracking-wide mt-1">
                Custom Web App &amp; Full-Stack Developer — Zarax Digital
              </span>
            </h1>

            <p className="text-xs sm:text-sm font-mono text-gray-300 tracking-wide mb-4">
              React, Next.js, Node.js &amp; Python Engineering for SaaS MVPs, POS Billing Apps &amp; Booking Systems
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-xs font-mono text-gray-300">
              <div className="flex items-center space-x-2 p-2 bg-black/50 border border-gray-800 rounded text-left">
                <GraduationCap className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span className="truncate">B.E. Computer Science and Engineering</span>
              </div>
              <div className="flex items-center space-x-2 p-2 bg-black/50 border border-gray-800 rounded text-left">
                <Award className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="truncate">Arunachala HiTech Engineering College</span>
              </div>
              <div className="flex items-center space-x-2 p-2 bg-black/50 border border-gray-800 rounded text-left">
                <Briefcase className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span className="truncate">Founder &amp; CEO at ZaraxDigital</span>
              </div>
              <div className="flex items-center space-x-2 p-2 bg-black/50 border border-gray-800 rounded text-left">
                <MapPin className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span className="truncate">Tamil Nadu, India</span>
              </div>
            </div>

            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
              <button
                onClick={onBackToCinematic}
                className="px-4 sm:px-5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-display font-bold text-xs tracking-wider sm:tracking-widest uppercase rounded shadow-[0_0_15px_rgba(255,85,0,0.4)] transition-all flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>REPLAY 3D CINEMATIC INTRO</span>
              </button>

              <a
                href="#contact"
                className="px-4 sm:px-5 py-2.5 bg-black/80 hover:bg-[#151f18] text-gray-200 hover:text-white border border-[#3A4B3A] font-display font-bold text-xs tracking-wider sm:tracking-widest uppercase rounded transition-all text-center flex items-center justify-center space-x-2"
              >
                <Mail className="w-4 h-4 text-orange-400" />
                <span>DISPATCH COMMUNICATION</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: ABOUT ME */}
      <section id="about" className="mb-16 sm:mb-20">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-3 h-8 bg-orange-500 rounded-sm" />
          <div>
            <span className="text-xs font-mono text-orange-400 tracking-widest uppercase block">
              SECTION 01 // OVERVIEW
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-wider text-white">
              ABOUT ME
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 p-5 sm:p-8 bg-[#0a0f0d] border border-[#1e2a21] rounded-xl tactical-box">
            <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-3 sm:mb-4">
              Tactical Full-Stack Architect &amp; Venture Builder
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-sans mb-4">
              My name is <strong className="text-white">THAMEEMUL ANSARI</strong>. I am a Computer Science and Engineering student at <strong className="text-amber-300">Arunachala HiTech Engineering College</strong>, a full-stack developer, and the <strong className="text-cyan-300">Founder &amp; CEO of ZaraxDigital</strong>.
            </p>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-sans mb-6">
              I operate at the intersection of robust backend distributed systems, modern AI workflows (LLMs, API integrations), and ultra-responsive frontend user experiences. Whether developing real-time meteorology and disaster warning architectures for the Smart India Hackathon, engineering high-speed commercial retail billing solutions, or shipping custom production-grade platforms at ZaraxDigital, I approach software engineering with military discipline, meticulous precision, and uncompromising standards.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-gray-800 text-center font-mono">
              <div className="p-3 bg-black/40 border border-gray-800 rounded">
                <span className="text-xl sm:text-2xl font-display font-bold text-orange-400 block">30+</span>
                <span className="text-[10px] sm:text-[11px] text-gray-400 uppercase">Daily Builds Completed</span>
              </div>
              <div className="p-3 bg-black/40 border border-gray-800 rounded">
                <span className="text-xl sm:text-2xl font-display font-bold text-amber-400 block">SIH '26</span>
                <span className="text-[10px] sm:text-[11px] text-gray-400 uppercase">Team Blackcaps</span>
              </div>
              <div className="p-3 bg-black/40 border border-gray-800 rounded">
                <span className="text-xl sm:text-2xl font-display font-bold text-cyan-400 block">CEO</span>
                <span className="text-[10px] sm:text-[11px] text-gray-400 uppercase">ZaraxDigital</span>
              </div>
              <div className="p-3 bg-black/40 border border-gray-800 rounded">
                <span className="text-xl sm:text-2xl font-display font-bold text-emerald-400 block">100%</span>
                <span className="text-[10px] sm:text-[11px] text-gray-400 uppercase">Mission Focus</span>
              </div>
            </div>
          </div>

          {/* Quick Leadership Card */}
          <div className="p-5 sm:p-6 bg-gradient-to-b from-[#0b130e] to-[#070b09] border border-[#233527] rounded-xl flex flex-col justify-between tactical-box">
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded bg-cyan-950/60 border border-cyan-500/60 flex items-center justify-center text-cyan-400 mb-3 sm:mb-4">
                <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h4 className="text-base sm:text-lg font-display font-bold text-white mb-1">
                ZaraxDigital
              </h4>
              <span className="text-xs font-mono text-cyan-400 tracking-wider block mb-3">
                FOUNDER &amp; CEO
              </span>
              <p className="text-xs text-gray-300 font-sans leading-relaxed">
                Spearheading high-impact digital products, client web systems, custom automations, and futuristic software experiences designed for explosive business growth.
              </p>
            </div>

            <div className="mt-5 sm:mt-6 pt-4 border-t border-gray-800">
              <a
                href="https://instagram.com/zarax_digital"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-500/50 hover:border-cyan-400 text-cyan-300 rounded text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center space-x-2"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>FOLLOW @ZARAX_DIGITAL</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01B: SOFTWARE & WEB DEVELOPMENT SERVICES */}
      <section id="services" className="mb-16 sm:mb-20">
        <div className="flex items-center space-x-3 mb-6 sm:mb-8">
          <div className="w-3 h-8 bg-emerald-500 rounded-sm" />
          <div>
            <span className="text-xs font-mono text-emerald-400 tracking-widest uppercase block">
              SERVICES // FULL-STACK SOLUTIONS
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-wider text-white">
              CUSTOM WEB APP DEVELOPMENT SERVICES
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="tactical-box p-5 sm:p-7 rounded-xl bg-gradient-to-b from-[#0a100d] to-[#070b09] border border-[#1e2f23] hover:border-emerald-500/60 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-[10px] font-mono tracking-widest px-2.5 py-1 bg-emerald-950/60 text-emerald-300 border border-emerald-500/40 rounded uppercase font-bold mb-3">
                  {service.badge}
                </span>
                <h3 className="text-lg sm:text-xl font-display font-bold text-white uppercase tracking-wide mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed mb-4">
                  {service.description}
                </p>
                <ul className="space-y-1.5 mb-4">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start space-x-2 text-xs font-sans text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 pt-3 mb-4 border-t border-gray-800">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 bg-black/70 text-gray-300 border border-gray-800 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/60 text-emerald-300 hover:text-white rounded text-xs font-mono font-bold tracking-wider uppercase transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Scope This Project</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: TECHNICAL SKILLS */}
      <section id="skills" className="mb-16 sm:mb-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-8 bg-amber-500 rounded-sm" />
            <div>
              <span className="text-xs font-mono text-amber-400 tracking-widest uppercase block">
                SECTION 02 // TECHNICAL ARSENAL
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-wider text-white">
                TECHNICAL SKILLS
              </h2>
            </div>
          </div>

          {/* Category Filter Tabs (wrapped cleanly for mobile viewports) */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 max-w-full">
            {[
              { id: 'all', label: 'ALL ARSENAL' },
              { id: 'languages', label: 'LANGUAGES' },
              { id: 'frameworks', label: 'FRAMEWORKS' },
              { id: 'databases', label: 'DATABASES' },
              { id: 'tools', label: 'TOOLS & CLOUD' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  sound.playTacticalBeep(850);
                  setActiveSkillTab(tab.id as unknown as typeof activeSkillTab);
                }}
                className={`px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-xs font-mono tracking-wider rounded transition-all flex-shrink-0 ${
                  activeSkillTab === tab.id
                    ? 'bg-amber-500 text-black font-bold border border-amber-300 shadow-[0_0_12px_rgba(255,184,0,0.5)]'
                    : 'bg-black/60 text-gray-400 hover:text-white border border-gray-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04, duration: 0.3 }}
              className="p-3.5 sm:p-4 bg-[#0a0f0d] border border-[#1e2a21] hover:border-amber-500/70 rounded-lg group transition-all"
            >
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <span className="font-display font-bold text-sm sm:text-base text-white group-hover:text-amber-300 transition-colors">
                  {skill.name}
                </span>
                <span className="text-[10px] sm:text-xs font-mono text-amber-400 font-bold bg-amber-950/60 px-2 py-0.5 rounded border border-amber-600/40">
                  {skill.level}%
                </span>
              </div>
              <p className="text-[11px] sm:text-xs font-mono text-gray-400 mb-2 sm:mb-3">{skill.tagline}</p>
              <div className="w-full h-1.5 bg-black rounded-full overflow-hidden border border-gray-800">
                <div
                  className="h-full bg-gradient-to-r from-amber-600 to-yellow-400"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 3: FEATURED PROJECTS */}
      <section id="projects" className="mb-16 sm:mb-20">
        <div className="flex items-center space-x-3 mb-6 sm:mb-8">
          <div className="w-3 h-8 bg-cyan-500 rounded-sm" />
          <div>
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase block">
              SECTION 03 // BATTLE-TESTED DEPLOYMENTS
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-wider text-white">
              FEATURED PROJECTS
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {PROJECTS_DATA.map((project) => (
            <div
              key={project.id}
              className="tactical-box p-5 sm:p-8 rounded-xl bg-gradient-to-b from-[#0a100d] to-[#070b09] border border-[#1e2f23] hover:border-cyan-500/60 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div>
                {/* Badge Header */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[9px] sm:text-[10px] font-mono tracking-wider sm:tracking-widest px-2 sm:px-2.5 py-1 bg-cyan-950/60 text-cyan-300 border border-cyan-500/40 rounded uppercase font-bold">
                    {project.badge}
                  </span>
                  <span className="text-[10px] sm:text-xs font-mono text-gray-500">{project.category}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-display font-black text-white group-hover:text-cyan-300 transition-colors uppercase tracking-wide mb-2 sm:mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed mb-4 sm:mb-6">
                  {project.description}
                </p>

                {/* Key Features Bullet List */}
                <div className="mb-5 sm:mb-6 space-y-1.5 sm:space-y-2">
                  <div className="text-[10px] sm:text-[11px] font-mono text-gray-400 tracking-widest uppercase">
                    TACTICAL CAPABILITIES:
                  </div>
                  {project.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2 text-xs font-sans text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Technologies Tag Pills */}
                <div className="flex flex-wrap gap-1.5 mb-5 sm:mb-6 pt-3 sm:pt-4 border-t border-gray-800">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 bg-black/70 text-gray-300 border border-gray-800 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Links & Case Study Architecture Toggle */}
                {expandedProjectId === project.id && (
                  <div className="mb-4 p-3.5 bg-black/70 border border-cyan-500/40 rounded-lg space-y-2 text-xs font-sans text-gray-300">
                    {project.challenge && (
                      <div>
                        <span className="font-mono text-[10px] text-orange-400 uppercase block">Problem</span>
                        <p>{project.challenge}</p>
                      </div>
                    )}
                    {project.architecture && (
                      <div>
                        <span className="font-mono text-[10px] text-cyan-400 uppercase block">Architecture</span>
                        <p>{project.architecture}</p>
                      </div>
                    )}
                    {project.outcome && (
                      <div>
                        <span className="font-mono text-[10px] text-emerald-400 uppercase block">Outcome</span>
                        <p>{project.outcome}</p>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2.5 px-3 bg-black/80 hover:bg-[#141e17] border border-gray-700 hover:border-gray-500 text-gray-200 rounded text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center space-x-2"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>
                        {project.githubUrl === 'https://github.com/ansaritpm-coder' ? 'GITHUB PROFILE' : 'SOURCE CODE'}
                      </span>
                    </a>
                  )}
                  {project.liveUrl && project.liveUrl !== '#' ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2.5 px-3 bg-cyan-950/50 hover:bg-cyan-900/60 border border-cyan-500/60 hover:border-cyan-400 text-cyan-300 hover:text-white rounded text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center space-x-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>INSPECT DEPLOYMENT</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        sound.playTacticalBeep(880);
                        setExpandedProjectId(expandedProjectId === project.id ? null : project.id);
                      }}
                      className="flex-1 py-2.5 px-3 bg-cyan-950/50 hover:bg-cyan-900/60 border border-cyan-500/60 hover:border-cyan-400 text-cyan-300 hover:text-white rounded text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center space-x-2"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          expandedProjectId === project.id ? 'rotate-180' : ''
                        }`}
                      />
                      <span>{expandedProjectId === project.id ? 'HIDE CASE STUDY' : 'CASE STUDY & ARCHITECTURE'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3B: FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="mb-16 sm:mb-20">
        <div className="flex items-center space-x-3 mb-6 sm:mb-8">
          <div className="w-3 h-8 bg-orange-500 rounded-sm" />
          <div>
            <span className="text-xs font-mono text-orange-400 tracking-widest uppercase block">
              FAQ // PROJECT SCOPING &amp; DELIVERY
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-wider text-white">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>
        </div>

        <div className="space-y-3">
          {FAQ_DATA.map((faq) => (
            <details
              key={faq.question}
              className="group p-4 sm:p-5 bg-[#0a0f0d] border border-[#1e2a21] open:border-orange-500/60 rounded-xl transition-colors"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-display font-bold text-sm sm:text-base text-white">
                <span>{faq.question}</span>
                <ChevronDown className="w-4 h-4 text-orange-400 flex-shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 pt-3 border-t border-gray-800 text-xs sm:text-sm font-sans text-gray-300 leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* SECTION 4: CONTACT & SECURE DISPATCH */}
      <section id="contact" className="mb-16 sm:mb-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 sm:mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-8 bg-red-500 rounded-sm" />
            <div>
              <span className="text-xs font-mono text-red-400 tracking-widest uppercase block">
                SECTION 04 // SECURE CHANNELS &amp; DATABASE DISPATCH
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-bold uppercase tracking-wider text-white">
                CONTACT ME
              </h2>
            </div>
          </div>

          {/* Database Vault & Security Audit Button */}
          <button
            onClick={() => {
              sound.playTacticalBeep(1000);
              setShowVault(true);
            }}
            className="flex items-center space-x-2 px-3 py-1.5 bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/50 hover:border-emerald-400 text-emerald-300 text-xs font-mono rounded shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all"
          >
            <Database className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>SECURE DATABASE VAULT</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Left Column: Direct Links & Info */}
          <div className="space-y-4">
            <div className="p-5 sm:p-6 bg-[#0a0f0d] border border-[#1e2a21] rounded-xl tactical-box">
              <h3 className="text-base sm:text-lg font-display font-bold text-white mb-2 sm:mb-3">
                Official Channels of Communication
              </h3>
              <p className="text-gray-400 text-xs font-sans mb-5">
                Ready for full-stack software development projects, agency partnerships with ZaraxDigital, technical leadership, or high-stakes hackathon alliances.
              </p>

              {/* Direct WhatsApp Channel with Live Config */}
              <div className="p-3.5 bg-gradient-to-r from-[#0d1f14] to-[#0a150e] border border-emerald-500/60 rounded-lg mb-3 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <WhatsAppIcon className="w-5 h-5 text-emerald-400" />
                    <span className="font-display font-bold text-sm tracking-wide text-white">
                      DIRECT WHATSAPP FREQUENCY
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setTempPhoneInput(whatsappNumber);
                      setIsEditingPhone(!isEditingPhone);
                    }}
                    title="Edit Connected WhatsApp Number"
                    className="p-1 hover:bg-emerald-900/40 rounded border border-emerald-600/40 text-emerald-300 text-[10px] font-mono flex items-center gap-1"
                  >
                    <Settings className="w-3 h-3" />
                    <span>{isEditingPhone ? 'CANCEL' : 'CONFIGURE'}</span>
                  </button>
                </div>

                {isEditingPhone ? (
                  <form onSubmit={handleSavePhone} className="space-y-2 mt-2 pt-2 border-t border-emerald-900/60">
                    <div className="text-[10px] font-mono text-gray-300">
                      ENTER YOUR WHATSAPP NUMBER (WITH COUNTRY CODE):
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={tempPhoneInput}
                        onChange={(e) => setTempPhoneInput(e.target.value)}
                        placeholder="+916383038726"
                        className="flex-1 px-2.5 py-1.5 bg-black/80 border border-emerald-500/50 text-white rounded text-xs font-mono focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-xs font-mono rounded"
                      >
                        SAVE
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs font-mono text-emerald-300 tracking-wider">
                      CONNECTED: <strong className="text-white">{whatsappNumber}</strong>
                    </span>
                    <a
                      href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        '🎖️ Hello THAMEEMUL ANSARI, I am connecting with you through your Cinematic Military Portfolio.'
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-black font-mono font-bold text-xs rounded transition-colors flex items-center gap-1.5 shadow"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>OPEN CHAT</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Email 1 */}
              <div className="flex items-center justify-between p-3 bg-black/60 border border-gray-800 rounded mb-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-orange-400" />
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase block">PRIMARY EMAIL</span>
                    <a href="mailto:ansaritpm23@gmail.com" className="text-xs sm:text-sm font-mono text-white hover:text-orange-400">
                      ansaritpm23@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopyEmail('ansaritpm23@gmail.com')}
                  className="px-2.5 py-1 text-xs font-mono border border-gray-700 hover:border-orange-500 text-gray-300 rounded flex items-center gap-1"
                >
                  {copiedEmail === 'ansaritpm23@gmail.com' ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedEmail === 'ansaritpm23@gmail.com' ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              {/* Email 2 */}
              <div className="flex items-center justify-between p-3 bg-black/60 border border-gray-800 rounded mb-5">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase block">VENTURE / COMPANY EMAIL</span>
                    <a href="mailto:zaraxdigital@gmail.com" className="text-xs sm:text-sm font-mono text-white hover:text-cyan-400">
                      zaraxdigital@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopyEmail('zaraxdigital@gmail.com')}
                  className="px-2.5 py-1 text-xs font-mono border border-gray-700 hover:border-cyan-500 text-gray-300 rounded flex items-center gap-1"
                >
                  {copiedEmail === 'zaraxdigital@gmail.com' ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedEmail === 'zaraxdigital@gmail.com' ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              {/* Social Channels */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                <a
                  href={PROFILE_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 sm:p-3 bg-black/60 hover:bg-[#111a14] border border-gray-800 hover:border-gray-600 rounded flex items-center space-x-2 text-xs font-mono text-gray-200"
                >
                  <GithubIcon className="w-4 h-4 text-white" />
                  <span>GITHUB</span>
                </a>
                <a
                  href={PROFILE_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 sm:p-3 bg-black/60 hover:bg-[#111a14] border border-gray-800 hover:border-blue-600 rounded flex items-center space-x-2 text-xs font-mono text-gray-200"
                >
                  <LinkedinIcon className="w-4 h-4 text-blue-400" />
                  <span>LINKEDIN</span>
                </a>
                <a
                  href={PROFILE_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 sm:p-3 bg-black/60 hover:bg-[#111a14] border border-gray-800 hover:border-pink-600 rounded flex items-center space-x-2 text-xs font-mono text-gray-200"
                >
                  <InstagramIcon className="w-4 h-4 text-pink-400" />
                  <span>INSTAGRAM</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Dispatch Terminal with Database & WhatsApp Dispatch */}
          <div className="p-5 sm:p-8 bg-[#0a0f0d] border border-[#1e2a21] rounded-xl tactical-box">
            <div className="flex items-center justify-between text-xs font-mono text-orange-400 mb-4 pb-3 border-b border-gray-800">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-orange-500" />
                <span className="font-bold tracking-wider uppercase">TACTICAL DISPATCH CONSOLE</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[10px]">
                <div className="flex items-center space-x-1 text-cyan-400 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-500/30">
                  <Cloud className="w-3 h-3" />
                  <span>{isFirebaseConfigured() ? 'FIREBASE CLOUD' : 'FIREBASE READY'}</span>
                </div>
                <div className="flex items-center space-x-1 text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/30">
                  <Lock className="w-3 h-3" />
                  <span>256-BIT</span>
                </div>
              </div>
            </div>

            {securityError && (
              <div className="mb-4 p-3 bg-red-950/70 border border-red-600 rounded text-xs font-mono text-red-300 flex items-start space-x-2 animate-pulse">
                <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span>{securityError}</span>
              </div>
            )}

            {messageSent ? (
              <div className="py-8 sm:py-12 text-center space-y-4">
                <div className="w-14 h-14 bg-emerald-950/60 border border-emerald-500 rounded-full flex items-center justify-center text-emerald-400 mx-auto animate-bounce shadow-[0_0_20px_rgba(16,185,129,0.5)]">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-display font-bold text-white uppercase tracking-wider">
                  TRANSMISSION LOGGED &amp; DISPATCHED!
                </h4>
                <div className="text-xs font-mono text-gray-300 max-w-sm mx-auto space-y-1 bg-black/60 p-3 rounded border border-gray-800">
                  <div className="text-emerald-400 font-bold">DATABASE RECORD CREATED:</div>
                  <div className="text-[11px] text-gray-400">ID: {lastSavedRecord?.id}</div>
                  <div className="text-[11px] text-gray-400">CHECKSUM: {lastSavedRecord?.checksum}</div>
                  <div className="text-[11px] text-cyan-400 font-semibold pt-1">
                    {lastSavedRecord?.syncedToFirebase
                      ? '✓ SYNCHRONIZED TO FIREBASE FIRESTORE CLOUD'
                      : '✓ SECURED IN LOCAL INDEXEDDB VAULT (FIREBASE READY)'}
                  </div>
                  <div className="text-[11px] text-orange-400 mt-2">
                    FORWARDED DIRECTLY TO WHATSAPP ({whatsappNumber})
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                  <a
                    href={
                      lastSavedRecord
                        ? tacticalDB.buildWhatsAppDispatchUrl(lastSavedRecord, whatsappNumber)
                        : '#'
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-black font-mono font-bold text-xs uppercase rounded flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>RE-OPEN IN WHATSAPP</span>
                  </a>
                  <button
                    onClick={() => setMessageSent(false)}
                    className="px-4 py-2 bg-black/80 hover:bg-gray-800 border border-gray-700 text-gray-200 text-xs font-mono uppercase rounded"
                  >
                    SEND ANOTHER DISPATCH
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-3.5 sm:space-y-4 text-xs font-mono">
                {/* Honeypot field invisible to users; bots that autofill will be filtered */}
                <div style={{ display: 'none' }} aria-hidden="true">
                  <input
                    type="text"
                    name="website_url_hp"
                    tabIndex={-1}
                    autoComplete="new-password"
                    value={contactForm.honeypot}
                    onChange={(e) => setContactForm({ ...contactForm, honeypot: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-gray-400 uppercase text-[10px] mb-1">
                    YOUR NAME / IDENTIFIER <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="e.g. Commander / Recruiter / Client"
                    className="w-full px-3 py-2 sm:py-2.5 bg-black/80 border border-gray-800 focus:border-orange-500 focus:outline-none text-white rounded font-mono"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 uppercase text-[10px] mb-1">
                    EMAIL ADDRESS <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={100}
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="operator@domain.com"
                    className="w-full px-3 py-2 sm:py-2.5 bg-black/80 border border-gray-800 focus:border-orange-500 focus:outline-none text-white rounded font-mono"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 uppercase text-[10px] mb-1">
                    MISSION OBJECTIVE / SUBJECT
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="Project Proposal / Full-Stack Role / ZaraxDigital Ingestion"
                    className="w-full px-3 py-2 sm:py-2.5 bg-black/80 border border-gray-800 focus:border-orange-500 focus:outline-none text-white rounded font-mono"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 uppercase text-[10px] mb-1">
                    TRANSMISSION CONTENT <span className="text-orange-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    maxLength={2500}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Input detailed brief or mission specifications..."
                    className="w-full px-3 py-2 sm:py-2.5 bg-black/80 border border-gray-800 focus:border-orange-500 focus:outline-none text-white rounded font-mono resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isDispatching}
                  className="w-full py-3 bg-gradient-to-r from-orange-600 via-amber-600 to-emerald-600 hover:from-orange-500 hover:to-emerald-500 text-white font-display font-bold text-xs tracking-wider uppercase rounded shadow-[0_0_20px_rgba(255,85,0,0.4)] transition-all flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isDispatching ? 'ENCRYPTING & DISPATCHING...' : 'DISPATCH TO DATABASE & WHATSAPP'}
                  </span>
                </button>

                <div className="flex items-center justify-between text-[10px] text-gray-500 pt-1">
                  <span>INPUT SANITIZED &amp; PROTECTED AGAINST XSS</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <WhatsAppIcon className="w-3 h-3" />
                    <span>LINKED TO {whatsappNumber}</span>
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Database Vault Modal Dialog */}
      <AnimatePresence>
        {showVault && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl bg-[#090d0b] border border-emerald-500/70 p-5 sm:p-7 rounded-xl shadow-[0_0_50px_rgba(16,185,129,0.3)] max-h-[85vh] flex flex-col font-mono"
            >
              {/* Vault Header */}
              <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
                <div className="flex items-center space-x-2 text-emerald-400">
                  <Database className="w-5 h-5 text-emerald-400 animate-pulse" />
                  <span className="font-display font-bold text-base sm:text-lg text-white">
                    ZARAX TACTICAL DATABASE // TRANSMISSION LOGS
                  </span>
                </div>
                <button
                  onClick={() => setShowVault(false)}
                  className="p-1.5 hover:bg-gray-800 rounded text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs">
                <span className="text-gray-400">
                  TOTAL LOGGED: <strong className="text-emerald-400">{vaultRecords.length}</strong> TRANSMISSIONS
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={handleExportVaultJSON}
                    className="px-3 py-1.5 bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-300 rounded flex items-center gap-1 text-[11px]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>EXPORT AUDIT JSON</span>
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('CONFIRM PURGE: Clear all local database records?')) {
                        localStorage.removeItem('zarax_transmissions_backup');
                        setVaultRecords([]);
                      }
                    }}
                    className="px-3 py-1.5 bg-red-950/40 hover:bg-red-900/60 border border-red-700/50 text-red-300 rounded flex items-center gap-1 text-[11px]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>PURGE LOGS</span>
                  </button>
                </div>
              </div>

              {/* Records List */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs">
                {vaultRecords.length === 0 ? (
                  <div className="py-12 text-center text-gray-500">
                    NO TRANSMISSIONS LOGGED YET. DISPATCH A MESSAGE THROUGH THE CONTACT FORM TO SEE IT APPEAR HERE.
                  </div>
                ) : (
                  vaultRecords.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-black/60 border border-gray-800 hover:border-emerald-500/50 rounded transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1 mb-1.5 pb-1 border-b border-gray-900">
                        <span className="text-orange-400 font-bold">{item.id}</span>
                        <span className="text-[10px] text-gray-500">
                          {new Date(item.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-gray-300 mb-2">
                        <div>
                          <span className="text-gray-500">OPERATOR:</span> {item.name}
                        </div>
                        <div>
                          <span className="text-gray-500">EMAIL:</span> {item.email}
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-gray-500">SUBJECT:</span> {item.subject}
                        </div>
                      </div>
                      <div className="p-2 bg-[#050806] rounded border border-gray-900 text-gray-200 text-[11px] font-sans leading-relaxed">
                        {item.message}
                      </div>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-gray-500">
                        <div className="flex items-center gap-2">
                          <span>INTEGRITY SHA: {item.checksum}</span>
                          {item.syncedToFirebase ? (
                            <span className="px-1.5 py-0.2 bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 rounded text-[9px]">
                              FIREBASE CLOUD
                            </span>
                          ) : (
                            <span className="px-1.5 py-0.2 bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 rounded text-[9px]">
                              INDEXEDDB VAULT
                            </span>
                          )}
                        </div>
                        <a
                          href={tacticalDB.buildWhatsAppDispatchUrl(item, whatsappNumber)}
                          target="_blank"
                          rel="noreferrer"
                          className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                        >
                          <WhatsAppIcon className="w-3 h-3" />
                          <span>SEND TO WHATSAPP</span>
                        </a>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="pt-8 border-t border-[#1e2a21] flex flex-col lg:flex-row items-center justify-between text-xs font-mono text-gray-500 gap-4">
        <div className="flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>TAMIL NADU, INDIA // © {new Date().getFullYear()} THAMEEMUL ANSARI • ZARAXDIGITAL</span>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-4 text-gray-400">
          <a href="#about" className="hover:text-orange-400 transition-colors">About</a>
          <a href="#services" className="hover:text-orange-400 transition-colors">Services</a>
          <a href="#skills" className="hover:text-orange-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-orange-400 transition-colors">Projects</a>
          <a href="#faq" className="hover:text-orange-400 transition-colors">FAQ</a>
          <a href="#contact" className="hover:text-orange-400 transition-colors">Contact</a>
        </nav>

        <button
          type="button"
          onClick={() => {
            sound.playTacticalBeep(1000);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center space-x-1.5 px-3 py-1 bg-black/60 border border-gray-800 hover:border-gray-600 text-gray-400 hover:text-white rounded transition-colors"
        >
          <span>TOP</span>
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </footer>
    </div>
  );
};
