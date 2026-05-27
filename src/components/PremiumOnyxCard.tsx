import React, { useState, useRef } from "react";
import { Sparkles, CreditCard, ShieldCheck, Trophy, Crown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function PremiumOnyxCard() {
  const [activeSpec, setActiveSpec] = useState(0);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const specs = [
    {
      title: "Space-Grade Metallurgy",
      short: "27g Solid Titanium",
      desc: "Precision laser-carved from military grade titanium plates. Finished with hand-brushed matte obsidian coating and electroplated with pure sun-orange elements on the bevels.",
      metric: "27 Grams",
      metricLabel: "Heavyweight Core",
    },
    {
      title: "Omnipresent Family Butler",
      short: "24/7 Concierge Gate",
      desc: "Double-tap the tactile chip on your card or native app interface to directly call your personal dedicated Swiss-licensed asset manager and concierge. Zero hold-times guaranteed.",
      metric: "2.4 Sec",
      metricLabel: "Average Connect Time",
    },
    {
      title: "Absolute Zero Sovereign Limit",
      short: "No Arbitrary Spend Capsule",
      desc: "Remove limits completely. Place pre-approved collaterals via smart contract pools to support large acquisitions (yachts, luxury assets, private aviation) instantly without tedious paperwork.",
      metric: "∞ Limit",
      metricLabel: "Sovereign Spend Capacity",
    },
    {
      title: "The Sovereign Key Privilege",
      short: "Elite VIP Air & Club Lanes",
      desc: "Your physical entry ticket to over 1,400 elite international private airport terminals, closed-network yacht clubs, and invite-only financial gatherings in Zurich, London, and Dubai.",
      metric: "140+ Clubs",
      metricLabel: "Global Network Link",
    },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Center coordinates as 0, tracking cursor offset between -0.5 and 0.5
    const x = (e.clientX - rect.left) / width - 0.5;
    const y = (e.clientY - rect.top) / height - 0.5;

    setRotateX(y * -16); // Rotate on X axis (pitch)
    setRotateY(x * 16);  // Rotate on Y axis (yaw)
  };

  return (
    <div id="security" className="relative py-14 md:py-20 overflow-hidden bg-zinc-950">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#F27D26]/[0.03] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: specifications and interactive selectors (col 12 to 5) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F27D26]/10 border border-[#F27D26]/20 text-[#F27D26] text-xs font-mono uppercase tracking-wider w-fit">
              <Crown className="w-3.5 h-3.5 text-[#F27D26]" />
              Sovereign Physical Possession
            </div>

            <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight text-white leading-tight">
              Lah'Wealth <span className="font-serif italic text-gradient-orange">Onyx Card Series</span>
            </h2>

            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              Our digital application integrates seamlessly with the physical Onyx Card. Experience physical gold plating, contactless hardware-level cryptographic key verification, and offline transacting protocols.
            </p>

            {/* Spec selector buttons */}
            <div className="flex flex-col gap-3 mt-4">
              {specs.map((spec, sIdx) => {
                const isActive = activeSpec === sIdx;
                return (
                  <button
                    key={sIdx}
                    onClick={() => setActiveSpec(sIdx)}
                    className={`p-4 rounded-xl text-left border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-zinc-900 to-zinc-950 border-[#F27D26]/30 shadow-[0_4px_20px_rgba(242,125,38,0.05)]"
                        : "bg-transparent border-zinc-900 hover:border-zinc-800 hover:bg-zinc-900/20"
                    }`}
                  >
                    <div className="flex flex-col gap-1">
                      <span className={`text-xs font-mono tracking-wider transition-colors ${isActive ? "text-[#F27D26]" : "text-zinc-500"}`}>
                        0{sIdx + 1}. {spec.title}
                      </span>
                      <span className="text-[10px] text-zinc-400 font-sans">{spec.short}</span>
                    </div>
                    <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 ${isActive ? "text-[#F27D26] translate-x-0.5 -translate-y-0.5" : "text-zinc-700"}`} />
                  </button>
                );
              })}
            </div>

            {/* Spec details card */}
            <div className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-2xl md:mt-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                <div className="md:col-span-3">
                  <p className="text-zinc-300 text-xs leading-relaxed">
                    {specs[activeSpec].desc}
                  </p>
                </div>
                <div className="md:col-span-1 border-t md:border-t-0 md:border-l border-zinc-800 pt-3 md:pt-0 md:pl-4 text-center">
                  <div className="text-lg font-bold font-mono text-[#F27D26]">
                    {specs[activeSpec].metric}
                  </div>
                  <div className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono mt-0.5">
                    {specs[activeSpec].metricLabel}
                  </div>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: the physical Onyx Card beautiful Presentation Frame (col 12 to 7) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center relative font-sans"
          >
            {/* Ambient luxury halo lights behind display stand */}
            <div className="absolute -inset-10 rounded-full bg-gradient-to-tr from-[#F27D26]/10 via-orange-500/[0.03] to-transparent blur-3xl pointer-events-none" />

            {/* Display Stand Container */}
            <div className="glass-panel rounded-3xl p-6 md:p-10 border border-zinc-800/80 shadow-[0_30px_60px_rgba(0,0,0,0.7)] text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-zinc-600 tracking-widest uppercase">
                Obsidian Model № 2.8
              </div>

              {/* Pedestal stand line reflection */}
              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F27D26]/15 to-transparent pointer-events-none" />
              
              <div className="relative z-10">
                
                {/* Physical card asset wrapped in 3D custom tilt tracking */}
                <motion.div 
                  ref={containerRef}
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => {
                    setIsHovered(false);
                    setRotateX(0);
                    setRotateY(0);
                  }}
                  animate={{
                    rotateX: isHovered ? rotateX : 0,
                    rotateY: isHovered ? rotateY : 0,
                    scale: isHovered ? 1.03 : 1
                  }}
                  transition={{ type: "spring", stiffness: 150, damping: 20 }}
                  style={{ transformStyle: "preserve-3d", perspective: 1000 }}
                  className="mb-6 rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)] group select-none relative"
                >
                  {/* Glass reflective overlay shine */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-300 pointer-events-none z-10"
                    style={{
                      background: `linear-gradient(${115 + rotateY * 2.5}deg, rgba(255,255,255,0.5) 0%, transparent 60%)`
                    }}
                  />
                  
                  <img
                    src="https://www.image2url.com/r2/default/images/1779913618131-71a48b6d-640b-444b-9fa1-dd3704e33978.png"
                    alt="Lah'Wealth Onyx Limited Signature Cards"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover rounded-2xl border border-zinc-800/40 relative z-0"
                  />
                </motion.div>

                {/* Pedestal details */}
                <div className="text-center">
                  <div className="inline-flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
                    <Trophy className="w-3.5 h-3.5 text-[#F27D26]" />
                    <span>Selected for Best Industrial Design — Paris Financial Expo 2026</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 font-mono uppercase tracking-[0.25em] mt-2">
                    Lah'Wealth Hardware Division Ltd.
                  </p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </div>
  );
}
