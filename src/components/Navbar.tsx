import React, { useState, useEffect } from "react";
import { Sparkles, Download, Menu, X, Shield, Landmark, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenDownload: () => void;
}

export default function Navbar({ onOpenDownload }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-4 bg-zinc-950/75 backdrop-blur-xl border-b border-zinc-800/50 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#F27D26] to-[#FF8C37] flex items-center justify-center shadow-lg shadow-[#F27D26]/15 group-hover:scale-105 transition-transform duration-300">
              <Landmark className="w-5 h-5 text-white stroke-[2.5]" />
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight text-white flex items-center">
                Lah<span className="text-[#F27D26] font-light">'Wealth</span>
              </span>
              <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 group-hover:text-[#F27D26] transition-colors duration-300">
                Eco-Horizon
              </div>
            </div>
          </div>

          {/* Nav Items - Desktop */}
          <div className="hidden md:flex items-center gap-1 bg-zinc-900/40 border border-zinc-800/40 p-1.5 rounded-full backdrop-blur-md">
            {[
              { label: "Overview", target: "hero" },
              { label: "Simulator", target: "simulator" },
              { label: "Assets", target: "features" },
              { label: "Security", target: "security" },
              { label: "Ecosystem", target: "ecosystem" },
            ].map((item) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className="px-5 py-2 rounded-full text-xs font-medium text-zinc-400 hover:text-white hover:bg-[#F27D26]/10 hover:text-[#F27D26] transition-all duration-300 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action Center - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 bg-zinc-900/60 border border-zinc-800/80 px-3 py-1.5 rounded-md">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              v2.8 Active App Build
            </span>
            <button
              onClick={onOpenDownload}
              className="px-6 py-2.5 rounded-full bg-[#F27D26] hover:bg-[#f38634] text-white text-xs font-bold tracking-wide transition-all duration-300 shadow-lg shadow-[#F27D26]/25 active:scale-95 flex items-center gap-2 cursor-pointer hover:shadow-[#F27D26]/35"
            >
              Get The App
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={onOpenDownload}
              className="px-4 py-2 rounded-full bg-[#F27D26] hover:bg-[#f38634] text-white text-[11px] font-bold active:scale-95 flex items-center gap-1 cursor-pointer"
            >
              Get App
              <Download className="w-3 h-3 stroke-[2.5]" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-white select-none transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Backdrop & Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-lg flex flex-col justify-center px-8 md:hidden transition-all duration-300">
          <div className="absolute top-6 left-6 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#F27D26] flex items-center justify-center">
              <Landmark className="w-4 h-4 text-white stroke-[2.5]" />
            </div>
            <span className="font-display font-bold text-lg text-white">
              Lah<span className="text-[#F27D26] font-light">'Wealth</span>
            </span>
          </div>

          <div className="flex flex-col gap-6 text-left my-auto">
            <div className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
              App Directory Navigation
            </div>
            {[
              { label: "Hero Showcase", target: "hero" },
              { label: "Portfolio Simulator", target: "simulator" },
              { label: "Dynamic Feature Hub", target: "features" },
              { label: "Security & Assurance", target: "security" },
              { label: "Elite Ecosystem", target: "ecosystem" },
            ].map((item, idx) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className="group text-2xl font-display font-medium text-zinc-300 hover:text-[#F27D26] text-left transition-all duration-300 flex items-center justify-between"
              >
                <span>
                  <span className="text-[#F27D26] text-sm font-mono mr-3">0{idx + 1}.</span>
                  {item.label}
                </span>
                <ArrowUpRight className="w-5 h-5 text-zinc-600 group-hover:text-[#F27D26] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </button>
            ))}
          </div>

          <div className="py-8 border-t border-zinc-900 flex flex-col gap-4">
            <div className="text-xs text-zinc-500 font-mono">
              Designed for luxury financial freedom. Built with highest level of assurance.
            </div>
            <div className="flex gap-4">
              <a href="#ios" className="text-xs text-zinc-400 hover:text-[#F27D26] underline">App Store</a>
              <a href="#android" className="text-xs text-zinc-400 hover:text-[#F27D26] underline">Google Play</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
