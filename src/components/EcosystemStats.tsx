import React, { useState, useEffect } from "react";
import { Globe, ShieldCheck, Activity, Users, Layers, Award } from "lucide-react";

export default function EcosystemStats() {
  const [totalSecured, setTotalSecured] = useState(2841905300);
  const [nodesCount, setNodesCount] = useState(213);

  useEffect(() => {
    const interval = setInterval(() => {
      // randomly increment secured assets by tiny ticks to feel live and organic
      setTotalSecured((prev) => prev + Math.floor(Math.random() * 250));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const formatSecured = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const activeNodes = [
    { city: "Zurich Core", status: "ONLINE", ping: "4ms", load: "34%" },
    { city: "London Gate", status: "ONLINE", ping: "9ms", load: "51%" },
    { city: "Singapore Node", status: "ONLINE", ping: "12ms", load: "22%" },
    { city: "Geneva Vault", status: "ONLINE", ping: "3ms", load: "19%" },
    { city: "New York Hub", status: "ONLINE", ping: "15ms", load: "64%" },
    { city: "Tokyo Option", status: "ONLINE", ping: "21ms", load: "18%" },
  ];

  return (
    <div id="ecosystem" className="relative py-14 md:py-20 bg-zinc-950/60 overflow-hidden">
      {/* Dynamic line dividers */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      {/* Decorative background grid matrix */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Statistics highlights in a gorgeous custom bento display grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-12">
          
          {/* Box 1: Live Secured Value */}
          <div className="md:col-span-6 bg-zinc-900/35 border border-zinc-900 rounded-3xl p-6.5 flex flex-col justify-between backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#F27D26]/[0.02] rounded-full blur-[100px]" />
            
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                Global Network Vault telemetry
              </span>
              <span className="flex items-center gap-1 text-[9px] font-mono text-emerald-500 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full uppercase animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Live Feed
              </span>
            </div>

            <div>
              <div className="text-[11px] font-mono text-zinc-400 mb-1">Secured Capital Allocated</div>
              <div className="text-3xl lg:text-5xl font-bold font-mono text-white tracking-tight break-all">
                {formatSecured(totalSecured)}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-900/60 flex justify-between text-[10px] font-mono text-zinc-600">
              <span>Sovereign Reserves Ratio: 104.2%</span>
              <span>Fully Audited: CertiK / Halborn</span>
            </div>
          </div>

          {/* Box 2: Node telemetry status list */}
          <div className="md:col-span-6 bg-zinc-900/15 border border-zinc-900/80 rounded-3xl p-6.5 flex flex-col justify-between backdrop-blur-md relative">
            <div>
              <div className="flex items-center gap-1.5 justify-between mb-4">
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-zinc-500" />
                  Sovereign Cryptographic Nodes
                </span>
                <span className="text-[9px] text-zinc-500 font-mono">TLS 1.3 Encryption Active</span>
              </div>

              {/* Grid of sub-nodes and their status */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {activeNodes.map((node, nIdx) => (
                  <div key={nIdx} className="bg-zinc-950/40 border border-zinc-900/80 p-3 rounded-2xl flex flex-col gap-1">
                    <div className="text-xs text-white font-medium truncate">{node.city}</div>
                    <div className="flex justify-between items-center text-[10px] font-mono mt-2">
                      <span className="text-emerald-500 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-emerald-500" />
                        {node.status}
                      </span>
                      <span className="text-zinc-600">{node.ping}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Global Yield Network description map */}
        <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-800/80 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-1/2 -translate-y-1/2 right-10 w-96 h-96 bg-[#F27D26]/[0.015] rounded-full blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Description columns: 7 columns on lg content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1.5 p-1 bg-zinc-900 rounded-lg text-zinc-400 border border-zinc-800/80 w-fit">
                <span className="p-1 px-2.5 bg-zinc-800 text-[9px] font-mono font-bold text-white rounded uppercase">
                  SECURITY AND ASSURANCES
                </span>
                <span className="text-[10px] text-zinc-500 px-2 font-mono">Verified Vault Nodes</span>
              </div>

              <h3 className="font-display font-medium text-2xl lg:text-4xl text-white tracking-tight leading-tight">
                Our Sovereign Multi-Tier <br />
                <span className="font-serif italic text-gradient-orange">Cold-Storage Guarantee</span>
              </h3>

              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                LAH'Wealth never fractionalizes or loans client security variables without dynamic smart signature approvals. We operate secure physical vault nodes located deep in Switzerland Alps granite peaks — disconnected entirely from physical outside networks. Rest with unmatched mental assurance of premium safety.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-white block">Multi-sig Cryptography</span>
                    <p className="text-[10px] text-zinc-500 leading-relaxed">3 of 5 signature approval thresholds for node transfers.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Layers className="w-4 h-4 text-[#F27D26] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-white block">Biometric Node Locking</span>
                    <p className="text-[10px] text-zinc-500 leading-relaxed">Double physical signature and facial matching verification loops.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Display columns: 5 columns on lg text */}
            <div className="lg:col-span-5 flex flex-col gap-4 bg-zinc-950 p-6 rounded-2xl border border-zinc-900">
              <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">
                Ecosystem Verification Matrix
              </div>

              {[
                { label: "Sovereign Tier Reserves Ratio", value: "104.2%", status: "OPTIMAL" },
                { label: "External Security Audit Score", value: "98.8%", status: "SECURE" },
                { label: "Offline Cold nodes storage backup", value: "99.2%", status: "PHYSICAL" },
              ].map((row, idx) => (
                <div key={idx} className="flex justify-between items-center py-2.5 border-b border-zinc-900 last:border-0">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] text-zinc-400 font-sans">{row.label}</span>
                    <span className="text-[9px] font-mono text-emerald-500 uppercase tracking-wider">{row.status}</span>
                  </div>
                  <span className="font-mono text-sm font-bold text-white">{row.value}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
