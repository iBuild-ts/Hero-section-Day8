import React, { useState, useEffect } from "react";
import { X, Sparkles, Smartphone, Award, ShieldAlert, CheckCircle2, Ticket, QrCode } from "lucide-react";

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DownloadModal({ isOpen, onClose }: DownloadModalProps) {
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [loadingText, setLoadingText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [waitlistPass, setWaitlistPass] = useState("");

  const stepsText = [
    "Contacting Lah'Wealth security node ZURICH-4...",
    "Validating secure VIP allocation credentials...",
    "Signing cryptographic membership invitation deed...",
    "Generating secure waitlist access pass...",
  ];

  useEffect(() => {
    if (isSubmitting) {
      if (loadingStep < stepsText.length) {
        setLoadingText(stepsText[loadingStep]);
        const timer = setTimeout(() => {
          setLoadingStep((prev) => prev + 1);
        }, 800);
        return () => clearTimeout(timer);
      } else {
        setIsSubmitting(false);
        setIsSent(true);
        // Generate a cool looking waitlist code
        const code = "LW-" + Math.floor(1000 + Math.random() * 9000) + "-ONYX-" + Math.floor(10 + Math.random() * 89);
        setWaitlistPass(code);
      }
    }
  }, [isSubmitting, loadingStep]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email && !phoneNumber) return;
    setIsSubmitting(true);
    setLoadingStep(0);
  };

  const handleReset = () => {
    setEmail("");
    setPhoneNumber("");
    setIsSent(false);
    setLoadingStep(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Absolute high-blur background backdrop */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-2xl transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="glass-panel-heavy rounded-3xl p-6 md:p-10 max-w-lg w-full border border-zinc-800 shadow-[0_40px_80px_rgba(0,0,0,0.9)] relative z-10 transition-transform duration-300 scale-100 max-h-[92vh] overflow-y-auto">
        
        {/* Top-right close button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F27D26]/10 border border-[#F27D26]/20 rounded-full text-[#F27D26] text-[10px] font-mono uppercase tracking-wider mb-3">
            <Smartphone className="w-3.5 h-3.5" />
            VVIP Invitation Core
          </div>
          <h3 className="font-display font-medium text-2xl md:text-3xl text-white">
            Secure Your <br />
            <span className="font-serif italic text-gradient-orange">Lah'Wealth Node Access</span>
          </h3>
        </div>

        {/* Loading overlay for waitlist generation */}
        {isSubmitting ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="relative w-16 h-16 mb-6">
              <div className="absolute inset-0 rounded-full border-2 border-zinc-800" />
              <div className="absolute inset-0 rounded-full border-t-2 border-[#F27D26] animate-spin" />
            </div>
            <div className="text-xs font-mono text-zinc-300 mb-2">Generating Secure Token</div>
            <p className="text-[11px] text-zinc-500 font-mono animate-pulse">{loadingText}</p>
          </div>
        ) : isSent ? (
          /* SUCCESS SCREEN WITH CRYPTOGRAPHIC KEY */
          <div className="py-2.5 text-center flex flex-col gap-6">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-500">
              <CheckCircle2 className="w-8 h-8 stroke-[1.5]" />
            </div>

            <div className="space-y-2">
              <h4 className="text-lg font-bold text-white font-display">Waitlist Node Activated</h4>
              <p className="text-zinc-400 text-xs">
                Your luxury slot key is secured! Our partner manager will wire your direct invite link to <span className="text-white font-mono">{email || phoneNumber}</span> within 2 hours.
              </p>
            </div>

            {/* Generated pass frame */}
            <div className="bg-zinc-950 p-4.5 rounded-2xl border border-zinc-900 font-mono relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 text-[8px] text-zinc-600 font-black tracking-widest">
                VERIFIED SECURE
              </div>
              <div className="text-[10px] text-zinc-500 text-left mb-1.5 uppercase">SOLITARY MEMBERSHIP KEY</div>
              <div className="text-sm font-bold text-[#F27D26] tracking-widest">{waitlistPass}</div>
              <div className="flex justify-between items-center text-[9px] text-zinc-600 mt-3 pt-2.5 border-t border-zinc-900">
                <span>Node: Zurich-4</span>
                <span>Tier: Sovereign Bronze</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium cursor-pointer"
              >
                Request Another Entry
              </button>
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-[#F27D26] hover:bg-[#F27D26]/90 text-white text-xs font-bold cursor-pointer"
              >
                Close Portal
              </button>
            </div>
          </div>
        ) : (
          /* FORM & QR CODE */
          <div className="flex flex-col gap-6">
            {/* Split layout: QR Code vs Waitlist request */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-zinc-950/40 p-4 rounded-2xl border border-zinc-900">
              {/* Scan Section */}
              <div className="flex flex-col items-center justify-center p-3 text-center border-b md:border-b-0 md:border-r border-zinc-900 pb-6 md:pb-0 md:pr-6">
                <div className="w-28 h-28 bg-white p-2 rounded-xl flex items-center justify-center shadow-lg">
                  {/* Clean Mock QR Code utilizing standard SVGs */}
                  <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                    <rect width="25" height="25" fill="currentColor" />
                    <rect x="75" width="25" height="25" fill="currentColor" />
                    <rect y="75" width="25" height="25" fill="currentColor" />
                    <rect x="8" y="8" width="9" height="9" fill="white" />
                    <rect x="83" y="8" width="9" height="9" fill="white" />
                    <rect x="8" y="83" width="9" height="9" fill="white" />
                    {/* Random block clusters for premium styling */}
                    <rect x="35" y="10" width="10" height="5" fill="currentColor" />
                    <rect x="50" y="20" width="15" height="15" fill="currentColor" />
                    <rect x="35" y="45" width="30" height="10" fill="currentColor" />
                    <rect x="10" y="40" width="10" height="10" fill="currentColor" />
                    <rect x="45" y="65" width="15" height="20" fill="currentColor" />
                    <rect x="70" y="55" width="20" height="10" fill="currentColor" />
                    <rect x="70" y="75" width="10" height="15" fill="currentColor" />
                  </svg>
                </div>
                <div className="text-[10px] font-mono text-zinc-400 mt-3 tracking-wider flex items-center gap-1">
                  <QrCode className="w-3.5 h-3.5 text-[#F27D26]" />
                  Scan to Download Node
                </div>
                <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest mt-1">iOS & Android App Store</div>
              </div>

              {/* Quick Spec list */}
              <div className="space-y-3.5 py-1">
                <div className="flex gap-2.5 items-start">
                  <Award className="w-4 h-4 text-[#F27D26] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-white">Apple App Store VIP</div>
                    <p className="text-[10px] text-zinc-500">Requires iOS 16.4+ or Apple Vision PRO</p>
                  </div>
                </div>
                <div className="flex gap-2.5 items-start">
                  <Smartphone className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-medium text-white">Google Play Store Node</div>
                    <p className="text-[10px] text-zinc-500">Requires Android SDK 33+ with Fingerprint ID</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Input waitlist form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">
                  Request Private Email Allocation
                </label>
                <input 
                  type="email"
                  placeholder="name@sovereign-firm.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 text-xs bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#F27D26] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">
                  Secure SMS Mobile Alert (Alternative)
                </label>
                <input 
                  type="tel"
                  placeholder="+41 44 200 11 22"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full p-3 text-xs bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#F27D26] transition-colors"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 mt-2 bg-gradient-to-r from-[#F27D26] to-orange-600 text-white text-xs font-bold rounded-xl hover:from-orange-500 hover:to-orange-600 transform transition-all active:scale-95 shadow-lg shadow-[#F27D26]/15 cursor-pointer flex items-center justify-center gap-2"
              >
                Submit Private Waitlist Application
                <Sparkles className="w-4 h-4" />
              </button>

              <p className="text-[9px] text-center text-zinc-600 leading-relaxed font-mono">
                LAH'WEALTH App is an exclusive, sovereign financial interface. Verification checks of minimum accredited investor credentials may apply.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
