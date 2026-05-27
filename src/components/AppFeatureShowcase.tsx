import React, { useState, useRef } from "react";
import { 
  Sparkles, 
  TrendingUp, 
  ChevronRight, 
  Maximize2 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Individual 3D Mouse Tilt Wrapper component
function InteractiveTiltCard({ children, accentGlow }: { children: React.ReactNode; accentGlow: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative position from -0.5 to 0.5
    const relativeX = (e.clientX - rect.left) / width - 0.5;
    const relativeY = (e.clientY - rect.top) / height - 0.5;

    // Direct tilt factors
    setRotateX(relativeY * -18); // Tilt up or down up to 18 deg
    setRotateY(relativeX * 18);  // Tilt left or right up to 18 deg
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative cursor-pointer transition-all duration-300 select-none text-left"
      style={{ perspective: 1000 }}
    >
      {/* Background radial spotlight shifting with mouse position */}
      <div 
        className="absolute -inset-6 rounded-[2.5rem] opacity-35 blur-3xl transition-all duration-700 pointer-events-none"
        style={{
          background: accentGlow,
          transform: isHovered ? `scale(1.05) translate(${rotateY * 0.6}px, ${-rotateX * 0.6}px)` : "scale(0.95)",
        }}
      />

      <motion.div
        animate={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          scale: isHovered ? 1.015 : 1,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="glass-panel rounded-3xl p-4 md:p-5 border border-zinc-800/80 shadow-[0_24px_60px_rgba(0,0,0,0.85)] relative overflow-hidden group"
      >
        {/* Dynamic glossy specular reflection layer overlay */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `linear-gradient(${135 + rotateY * 2}deg, rgba(255,255,255,0.45) 0%, transparent 60%)`
          }}
        />

        {/* Apple style notch top frame decorator */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-b-2xl border-x border-b border-zinc-900/60 flex items-center justify-center pointer-events-none z-10">
          <div className="w-1.5 h-1.5 rounded-full bg-zinc-900" />
          <div className="w-7 h-0.5 rounded-full bg-zinc-800 ml-2" />
        </div>

        {/* Render child elements */}
        <div style={{ transform: "translateZ(30px)" }} className="relative z-10">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

export default function AppFeatureShowcase() {
  const [activeImgZoom, setActiveImgZoom] = useState<string | null>(null);

  // Shortened list from 3 to 2 stunningly premium modules
  const sections = [
    {
      id: "sovereign-card",
      badge: "Sovereign Debit Ecosystem",
      title: "The Ultimate Card for Modern Wealth Sovereignty",
      desc: "Connect your global accounts and mint physical titanium cards customized with hand-brushed gold engraving. Make high-limit transborder transactions with automated micro-hedging and instantaneous zero-slippage settlement.",
      bullets: [
        "100% Capital backing in tier-1 offline vault nodes.",
        "Zero hidden markup fee, transparent global bank wires.",
        "Secure immediate instant yield payouts each Friday.",
      ],
      imgUrl: "https://www.image2url.com/r2/default/images/1779913403189-bb207eb8-fadf-4391-95d5-a19ed867cf5f.png",
      pillColor: "from-[#F27D26]/12 to-orange-600/10 border-[#F27D26]/30 text-[#F27D26]",
      accentGlow: "radial-gradient(circle, rgba(242, 125, 38, 0.28) 0%, transparent 70%)",
    },
    {
      id: "premium-fractional",
      badge: "Ultra-Premium Yield Pools",
      title: "Institutional Wealth Pools at Your Fingertips",
      desc: "Previously restricted to elite family offices, Lah'Wealth unlocks access to secondary market pre-IPO tech blocks, physical premium luxury prime real estate in Switzerland and Singapore, and hand-selected high-yield green bonds starting at only $100 entry.",
      bullets: [
        "Rigorous verification audit for every listing on the portal.",
        "Secondary liquidity index to buy or sell fractional ownership instantly.",
        "Direct legal integration deed with local Swiss authority vaults.",
      ],
      imgUrl: "https://www.image2url.com/r2/default/images/1779913925459-3d65b19e-3ef4-4660-aedb-85f976854d35.png",
      pillColor: "from-orange-500/10 to-[#F27D26]/12 border-[#F27D26]/20 text-[#F27D26]",
      accentGlow: "radial-gradient(circle, rgba(242,125,38,0.22) 0%, transparent 70%)",
    },
  ];

  return (
    <div id="features" className="relative py-14 md:py-20 bg-black overflow-hidden">
      {/* Background Section Line Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Core Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500 mb-3 block">
              LAH'WEALTH ARCHITECTURE
            </span>
            <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight text-white">
              Engineered for the <br />
              <span className="font-serif italic text-gradient-orange">Absolute Financial Elite</span>
            </h2>
          </div>
          <p className="max-w-sm text-zinc-400 text-xs md:text-sm leading-relaxed">
            Every screen holds meticulously refined UI design, built strictly upon glassmorphic structures and lag-free premium rendering mechanisms.
          </p>
        </div>

        {/* Feature Sections List */}
        <div className="space-y-20 md:space-y-28">
          {sections.map((sec, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={sec.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
              >
                {/* Content Side with smooth slide list elements - takes 6 Column points on lg grid */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-6 flex flex-col gap-6 ${isEven ? "" : "lg:order-2"}`}
                >
                  <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r ${sec.pillColor} border w-fit font-mono text-[10px] uppercase tracking-wider`}>
                    <Sparkles className="w-3 h-3 text-[#F27D26]" />
                    {sec.badge}
                  </div>

                  <h3 className="font-display font-medium text-2xl md:text-4xl tracking-tight text-white leading-tight">
                    {sec.title}
                  </h3>

                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                    {sec.desc}
                  </p>

                  <ul className="space-y-3.5 text-xs text-zinc-300">
                    {sec.bullets.map((bullet, bIdx) => (
                      <motion.li 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: bIdx * 0.15 }}
                        key={bIdx} 
                        className="flex items-start gap-3"
                      >
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#F27D26]/10 border border-[#F27D26]/25 flex items-center justify-center text-[#F27D26] shrink-0 font-mono text-[8px] font-black">
                          ✓
                        </span>
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="pt-4 flex items-center gap-4">
                    <button 
                      onClick={() => {
                        const nav = document.getElementById("simulator");
                        if (nav) nav.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-5 py-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-white hover:border-[#F27D26]/30 hover:bg-zinc-800/40 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      Project Returns
                      <TrendingUp className="w-3.5 h-3.5 text-[#F27D26]" />
                    </button>
                    <a 
                      href="#ios" 
                      className="text-xs font-mono text-zinc-500 hover:text-white transition-all flex items-center gap-1 group"
                    >
                      Explore Source docs
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </motion.div>

                {/* Graphics Mockups Container with Interactive 3D tilt - takes 6 Column points on lg grid */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.94, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-6 ${isEven ? "" : "lg:order-1"}`}
                >
                  <InteractiveTiltCard accentGlow={sec.accentGlow}>
                    {/* Image inside container with deep interactive scale effects */}
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-zinc-950 flex items-center justify-center">
                      <img 
                        src={sec.imgUrl} 
                        alt={sec.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-2xl transform transition-transform duration-1000 group-hover:scale-[1.04]"
                      />

                      {/* Interactive magnifying glass button overlay */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImgZoom(sec.imgUrl);
                        }}
                        className="absolute bottom-4 right-4 p-3 rounded-full bg-black/85 text-white/80 hover:text-white hover:bg-black border border-zinc-800 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-md cursor-pointer z-20"
                        title="View Full Display Asset"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>

                      {/* Dynamic luxury metadata hover overlay on image */}
                      <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/45 to-transparent pt-20 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-550 pointer-events-none">
                        <div className="flex justify-between items-center text-[10px] font-mono tracking-wider uppercase text-[#F27D26]">
                          <span>Secure Node Encryption</span>
                          <span>Verified TLS 1.3</span>
                        </div>
                        <p className="text-[11px] text-zinc-300 mt-1 uppercase tracking-widest font-display">
                          Lah'Wealth Secure Mobile Module v2.8
                        </p>
                      </div>
                    </div>
                  </InteractiveTiltCard>
                </motion.div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Instant lightbox modal for full-size asset appreciation */}
      <AnimatePresence>
        {activeImgZoom && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4"
            onClick={() => setActiveImgZoom(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative max-w-lg w-full max-h-[90vh]" 
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setActiveImgZoom(null)}
                className="absolute -top-12 right-0 p-2 text-zinc-400 hover:text-white text-xs font-mono uppercase bg-zinc-900 border border-zinc-800 rounded-lg cursor-pointer flex items-center gap-1.5"
              >
                Close Asset View ×
              </button>
              <img 
                src={activeImgZoom} 
                alt="Zoomed Lah'Wealth Asset"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain rounded-2xl border border-zinc-800 shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
