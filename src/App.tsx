import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  Download, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  ChevronDown, 
  Play, 
  Volume2, 
  VolumeX, 
  Terminal, 
  HelpCircle, 
  Mail, 
  ArrowUpRight, 
  Smartphone, 
  Globe, 
  Rss, 
  ArrowUp, 
  CheckCircle2, 
  Lock, 
  ExternalLink 
} from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

import Navbar from "./components/Navbar";
import InteractiveSim from "./components/InteractiveSim";
import AppFeatureShowcase from "./components/AppFeatureShowcase";
import PremiumOnyxCard from "./components/PremiumOnyxCard";
import EcosystemStats from "./components/EcosystemStats";
import DownloadModal from "./components/DownloadModal";

// 3D Cinematic Scroll perspective section wrapping
function ScrollPerspectiveSection({ children, id }: { children: React.ReactNode; id?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  // Transform scroll progress to deep 3D rotation steps, scale, and smooth fading
  const rotateX = useTransform(scrollYProgress, [0, 0.45, 1], [6, 0, -6]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.96, 1, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.6, 1, 1, 0.6]);
  
  const springRotateX = useSpring(rotateX, { stiffness: 100, damping: 25 });
  const springScale = useSpring(scale, { stiffness: 100, damping: 25 });
  const springOpacity = useSpring(opacity, { stiffness: 100, damping: 25 });

  return (
    <motion.div
      ref={containerRef}
      id={id}
      style={{
        perspective: 1200,
        rotateX: springRotateX,
        scale: springScale,
        opacity: springOpacity,
        transformStyle: "preserve-3d"
      }}
      className="origin-center"
    >
      {children}
    </motion.div>
  );
}

// 2D Automatic horizontal marquee for premium terminal loop
function AutomaticStatusTicker({ vipCounter }: { vipCounter: number }) {
  const tickerItems = [
    { label: "VIP Launch Spots Allocated", value: `${vipCounter} / 5,000`, glow: true },
    { label: "Live Node v2.8p", value: "ONLINE STATE", active: true },
    { label: "Physical Ledger State", value: "CO-SECURED" },
    { label: "ZURICH, SWITZERLAND", value: "DEEP-GRANITE SECURE VAULTS" },
    { label: "Primary Swiss Custody Core", value: "STANDBY LAYER-1" },
  ];

  // Repeat components extensively to accommodate safe screens widths
  const combinedItems = [...tickerItems, ...tickerItems];

  return (
    <div className="w-full overflow-hidden py-4.5 bg-zinc-950/80 border-y border-zinc-900 backdrop-blur-md relative z-10">
      {/* Seamless fading blur edges */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-12 whitespace-nowrap w-max"
        animate={{ x: [0, -450] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 16,
        }}
      >
        {combinedItems.map((item, idx) => (
          <div
            key={idx}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-xl bg-zinc-900/30 border border-zinc-800/60 shadow-sm"
          >
            {item.active && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F27D26]"></span>
              </span>
            )}
            {item.glow && (
              <span className="relative flex h-1.5 w-1.5 rounded-full bg-[#F27D26]" />
            )}
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
              {item.label}
            </span>
            <span className={`text-[10px] font-mono font-bold tracking-wider ${item.active ? 'text-orange-400' : item.glow ? 'text-[#F27D26]' : 'text-white'}`}>
              {item.value}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function App() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [spotlightPos, setSpotlightPos] = useState({ x: "50%", y: "40%" });
  const [showBackToTop, setShowBackToTop] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Email state for busy elegant footer newsletter signup
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Dynamic VIP count ticks to increase engagement
  const [vipCounter, setVipCounter] = useState(4821);

  useEffect(() => {
    const timer = setInterval(() => {
      setVipCounter((prev) => {
        if (prev >= 4995) return 4821;
        return prev + (Math.random() > 0.75 ? 1 : 0);
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Show Back To Top button when scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic Laser spotlight tracking loop
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpotlightPos({ x: `${x}px`, y: `${y}px` });
  };

  const handleToggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setTimeout(() => {
        setNewsletterEmail("");
        setNewsletterSuccess(false);
      }, 5000);
    }
  };

  const footerBgUrl = "/src/assets/images/swiss_human_heritage_1779915599456.png";

  return (
    <div 
      className="relative w-full min-h-screen bg-[#050505] text-zinc-300 selection:bg-[#F27D26] selection:text-white spotlight-bg overflow-hidden"
      style={{
        "--x": spotlightPos.x,
        "--y": spotlightPos.y,
      } as React.CSSProperties}
      onMouseMove={handleMouseMove}
    >
      {/* Absolute Ambient Background Lights */}
      <div className="absolute top-0 right-[15%] w-[600px] h-[600px] rounded-full bg-[#F27D26]/[0.03] blur-[150px] pointer-events-none" />
      <div className="absolute top-[120vh] left-[5%] w-[500px] h-[500px] rounded-full bg-zinc-900/[0.05] blur-[130px] pointer-events-none" />

      {/* Floating Laser Spotlight indicator at custom nodes */}
      <div 
        className="pointer-events-none absolute w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#F27D26]/12 via-orange-500/5 to-transparent blur-[110px] transform -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-300 ease-out"
        style={{
          left: spotlightPos.x,
          top: spotlightPos.y,
        }}
      />

      {/* Modern Top Navigation Bar */}
      <Navbar onOpenDownload={() => setDownloadOpen(true)} />

      {/* HERO SECTION - Immersive Video Loop and locked typography */}
      <section 
        id="hero" 
        className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-black"
      >
        {/* Full Cinematic Video Background */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          {/* Subtle gradient warm overlay to make video pop brilliantly while keeping text legible */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#F27D26]/[0.06] to-[#050505] z-10" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#050505] to-transparent z-10" />

          {/* High brightness, pure saturation video filters */}
          <video
            ref={videoRef}
            src="https://www.image2url.com/r2/default/videos/1779913419346-9d61840c-4588-4f3d-9082-94de42578988.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-95 filter saturate-[1.10] contrast-[1.08] brightness-[1.25] shadow-inner"
          />
        </div>

        {/* Hero Interactive Elements */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center w-full flex flex-col items-center justify-between">
          
          <p className="text-[#F27D26] font-mono text-[11px] uppercase tracking-[0.32em] mb-4">
            ELEVATE TO ABSOLUTE SOVEREIGNTY
          </p>

          <h1 className="font-display font-medium text-4xl sm:text-6xl md:text-8xl tracking-tight text-white mb-6 leading-[0.95] drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
            Redefine Your <br />
            <span className="font-serif italic text-gradient-orange">Financial Horizon</span>
          </h1>

          <p className="max-w-xl text-zinc-200 text-xs sm:text-sm md:text-base leading-relaxed mb-10 text-center font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
            Sovereign wealth is more than an asset. It is an enduring legacy. Experience continuous compounding curated through deep Swiss fiduciary heritage.
          </p>

          {/* Call to action cluster with magnetic triggers */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4.5 mb-14 w-full max-w-md">
            <button
              onClick={() => setDownloadOpen(true)}
              className="w-full sm:w-auto px-8 py-4.5 rounded-xl bg-[#F27D26] hover:bg-[#dd650e] text-white text-xs font-bold uppercase tracking-wider duration-300 shadow-[0_15px_40px_rgba(242,125,38,0.25)] flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              Get The App
              <Download className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              onClick={() => {
                const target = document.getElementById("simulator");
                if (target) target.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto px-8 py-4.5 rounded-xl bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 text-[#F27D26] hover:text-white text-xs font-bold uppercase tracking-wider duration-300 flex items-center justify-center gap-2 backdrop-blur-md cursor-pointer"
            >
              Interactive Simulator
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* AUTOMATED TICKER SYSTEM FOR STATS BAGDES */}
          <AutomaticStatusTicker vipCounter={vipCounter} />

          {/* Mute/Unmute Video button overlay */}
          <button
            onClick={handleToggleMute}
            className="absolute bottom-6 right-6 p-2 rounded-xl bg-zinc-950/80 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center gap-2 backdrop-blur-md text-xs font-mono select-none"
            title={isMuted ? "Unmute Cinematic Tour" : "Mute Cinematic Tour"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-orange-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            <span className="hidden sm:inline">{isMuted ? "Play Cinematic Audio" : "Mute Audio Feed"}</span>
          </button>

          {/* Scrolling Down visual cue indicator */}
          <button
            onClick={() => {
              const target = document.getElementById("simulator");
              if (target) target.scrollIntoView({ behavior: "smooth" });
            }}
            className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-colors cursor-pointer group"
          >
            <span>Explore Horizon</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-[#F27D26] group-hover:text-white" />
          </button>

        </div>
      </section>

      {/* PORTFOLIO SIMULATION SECTION */}
      <ScrollPerspectiveSection id="simulator">
        <InteractiveSim />
      </ScrollPerspectiveSection>

      {/* DETAILED OPTIONED MOBILE ASSETS DISPLAY SHOWCASE */}
      <ScrollPerspectiveSection id="features">
        <AppFeatureShowcase />
      </ScrollPerspectiveSection>


      {/* PHYSICAL METAL ONYX CARD EMBOSSED FRAME */}
      <ScrollPerspectiveSection id="security">
        <PremiumOnyxCard />
      </ScrollPerspectiveSection>

      {/* GLOBAL ONLINE NODES STATUS TELEMETRY BENTO GRID */}
      <ScrollPerspectiveSection id="ecosystem">
        <EcosystemStats />
      </ScrollPerspectiveSection>

      {/* IMMERSIVE COMPULSION WAITLIST TRIGGER CARD */}
      <ScrollPerspectiveSection>
        <section className="relative py-16 md:py-24 bg-black overflow-hidden">
          <div className="absolute inset-y-0 right-0 w-[450px] h-full bg-[#F27D26]/[0.015] rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute inset-y-0 left-0 w-[450px] h-full bg-zinc-900/[0.012] rounded-full blur-[120px] pointer-events-none" />
          
          <div className="max-w-5xl mx-auto px-6 relative z-10">
            <div className="glass-panel rounded-3xl p-8 md:p-14 border border-zinc-800 relative z-10 text-center overflow-hidden">
              
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#F27D26]/40 to-transparent" />

              <div className="max-w-2xl mx-auto space-y-6">
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block">
                  MEMBERSHIP INVITATION CAPSULE
                </span>
                <h3 className="font-display font-medium text-3xl md:text-5xl text-white tracking-tight">
                  Claim Your Ultimate <br />
                  <span className="font-serif italic text-gradient-orange">Financial Sovereignty</span>
                </h3>
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                  Unlock immediate compounding APY rates, physical heavy-ground titanium cards, and personal concierge lines. Slots for the alpha phase release are extremely limited and signed cryptographically.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={() => setDownloadOpen(true)}
                    className="w-full sm:w-auto px-8 py-4.5 rounded-xl bg-[#F27D26] hover:bg-[#dd650e] text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#F27D26]/20"
                  >
                    Join Sovereign Waitlist
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                  <button
                    onClick={() => {
                      const nav = document.getElementById("features");
                      if (nav) nav.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full sm:w-auto px-8 py-4.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-[#F27D26]/30 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Explore Asset Architecture
                  </button>
                </div>

                <div className="pt-8 flex justify-center items-center gap-6 text-[10px] font-mono text-zinc-600">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-4.5 h-4.5 text-orange-500" /> Fully Insured Custody Nodes
                  </span>
                  <span>•</span>
                  <span>100% Peer-to-Peer Encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollPerspectiveSection>

      {/* FOOTER - CLEAN, PROFESSIONAL, SIMPLE WITH CINEMATIC ALPINE SILHOUETTE */}
      <footer className="relative bg-[#050505] text-zinc-500 pt-16 pb-10 border-t border-zinc-900 overflow-hidden">
        
        {/* Dynamic backdrop graphic integration - mix-blend overlay using our custom mountains & human connection asset */}
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-screen pointer-events-none filter brightness-95 contrast-105 select-none">
          <img 
            src={footerBgUrl} 
            alt="Sovereign Swiss Alpine Heritage" 
            className="w-full h-full object-cover object-bottom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />
        </div>

        {/* Subtle decorative baseline glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[1.5px] bg-gradient-to-r from-transparent via-[#F27D26]/30 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-zinc-900/60">
            
            {/* Column 1: Info & Newsletter - takes 4 cols */}
            <div className="md:col-span-4 flex flex-col gap-6">
              <div 
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center gap-2 cursor-pointer group w-fit"
              >
                <div className="w-9 h-9 rounded-xl bg-[#F27D26] flex items-center justify-center">
                  <span className="font-mono text-white font-black text-sm">LW</span>
                </div>
                <div>
                  <span className="font-display font-bold text-lg text-white leading-none">
                    Lah<span className="text-[#F27D26] font-light">'Wealth</span>
                  </span>
                  <div className="text-[8px] font-mono uppercase tracking-[0.2em] text-zinc-600">
                    Sovereign Core
                  </div>
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">
                The high-performance private asset ecosystem. Engineered with deep-granite Swiss offline nodes, real-time algorithmic crop yields, and signature laser-etched premium black titanium.
              </p>

              {/* Busy Newsletter Subscription Container */}
              <div className="space-y-3">
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                  Sovereign Dispatch (Advisory Feed)
                </div>
                {newsletterSuccess ? (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-emerald-400 text-xs flex items-center gap-2 animate-float">
                    <CheckCircle2 className="w-4 h-4 text-[#F27D26] shrink-0" />
                    <span>Your dispatch wire coordinate is recorded securely.</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                    <input
                      type="email"
                      required
                      placeholder="adviser@swiss-firm.ch"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-[#F27D26] transition-colors"
                    />
                    <button
                      type="submit"
                      className="p-3 px-4.5 rounded-xl bg-zinc-900 hover:bg-[#F27D26]/10 border border-zinc-800 text-[#F27D26] hover:text-white text-xs font-bold transition-all cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                    </button>
                  </form>
                )}
                <p className="text-[10px] text-zinc-600 font-mono">
                  Weekly high-net-worth macro advisory reports. No spam, secure PGP signed.
                </p>
              </div>
            </div>

            {/* Column 2: Ecosystem Products links - takes 2 cols */}
            <div className="md:col-span-2 space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-white">
                Sovereign App
              </div>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                {["Overview Module", "Interactive CAGR Projection", "Physical Onyx Specs", "Yield Pools Hub", "Node Telemetries", "Partner Waiting Rooms"].map((item, idx) => (
                  <li key={idx}>
                    <span className="hover:text-[#F27D26] transition-colors cursor-pointer block">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Legal Disclaimers links - takes 2 cols */}
            <div className="md:col-span-2 space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-white">
                Regulatory Nodes
              </div>
              <ul className="space-y-2.5 text-xs text-zinc-400">
                {["FINMA Switzerland Compliance", "FCA London Authorization", "SEC Private Placements Regulation", "Zero-Knowledge Logs Policy", "Swiss Sandbox Custody Act", "Risk Disclosure Matrix"].map((item, idx) => (
                  <li key={idx}>
                    <span className="hover:text-[#F27D26] transition-colors cursor-pointer block">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Switzerland Gate Address Hub - takes 4 cols */}
            <div className="md:col-span-4 space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-white">
                Sovereign Node Registrars
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <div className="font-bold text-zinc-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                    ZURICH HQ
                  </div>
                  <p className="text-zinc-500 font-mono leading-relaxed text-[11px]">
                    Bahnhofstrasse 100<br />
                    8001 Zürich, Switzerland<br />
                    zurich@lahwealth.com
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="font-bold text-zinc-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    LONDON HUB
                  </div>
                  <p className="text-zinc-500 font-mono leading-relaxed text-[11px]">
                    60 Threadneedle Street<br />
                    London EC2R, United Kingdom<br />
                    london@lahwealth.com
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-900">
                <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-1">
                  Secure GPG Public Key
                </div>
                <div className="text-[10px] bg-zinc-950 p-2.5 rounded-xl border border-zinc-900 font-mono text-zinc-500 select-all truncate">
                  F8A2 4E0D B23C 119A FC63 EEAF C21E 9BF0 4932 77E2
                </div>
              </div>
            </div>

          </div>

          {/* Bottom regulatory and legal busy notes */}
          <div className="mt-10 text-[10px] text-zinc-600 leading-relaxed font-mono space-y-4">
            <p>
              LAH'WEALTH App is an exclusive software interface powered by Lah'Wealth Holdings AG (Zürich, Switzerland). Direct financial, fiduciary, broker-dealer, or custodial accounts are provisioned exclusively through licensed bank trustees in FINMA as well as secure offshore custodian partners. High-yield APY projections represented across interactive tools are synthesized metrics modeled upon historic asset returns backtested between 2012 and 2026. Prior backtested successes do not ensure parallel prospective returns.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-900/40">
              <div>
                © 2026 Lah'Wealth Holdings AG. All global rights, intellectual trademarks, and titanium designs are strictly reserved.
              </div>
              <div className="flex gap-4">
                <span className="hover:text-zinc-400 cursor-pointer">Security Audits</span>
                <span>•</span>
                <span className="hover:text-zinc-400 cursor-pointer">Cookie Settings</span>
                <span>•</span>
                <span className="hover:text-zinc-400 cursor-pointer">Whitepaper v2.8</span>
              </div>
            </div>
          </div>

        </div>
      </footer>

      {/* DYNAMIC VVIP WAITLIST APPLICATION DIALOG */}
      <DownloadModal 
        isOpen={downloadOpen} 
        onClose={() => setDownloadOpen(false)} 
      />

      {/* STYLISH FLOATING BACK-TO-TOP BUTTON */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-[#F27D26] hover:text-white hover:border-[#F27D26] shadow-2xl transition-all duration-300 backdrop-blur-md cursor-pointer select-none active:scale-90 flex items-center justify-center group"
          title="Return to peak"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}
    </div>
  );
}
