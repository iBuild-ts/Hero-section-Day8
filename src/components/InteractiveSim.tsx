import React, { useState, useMemo } from "react";
import { Sparkles, DollarSign, TrendingUp, HelpCircle, BarChart3, Coins, Calculator } from "lucide-react";
import { FinancialState, InvestmentMilestone } from "../types";

export default function InteractiveSim() {
  const [state, setState] = useState<FinancialState>({
    initialInvestment: 10000,
    monthlySavings: 500,
    expectedAnnualReturn: 12,
    years: 15,
  });

  const [activeYearIndex, setActiveYearIndex] = useState<number | null>(null);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Compute year-by-year metrics
  const milestones = useMemo(() => {
    const list: InvestmentMilestone[] = [];
    const monthlyRate = state.expectedAnnualReturn / 100 / 12;
    let balance = state.initialInvestment;
    let totalInvested = state.initialInvestment;

    for (let year = 1; year <= state.years; year++) {
      for (let month = 1; month <= 12; month++) {
        balance = balance * (1 + monthlyRate) + state.monthlySavings;
        totalInvested += state.monthlySavings;
      }
      list.push({
        year,
        totalInvested: Math.round(totalInvested),
        compoundedValue: Math.round(balance),
        interestEarned: Math.max(0, Math.round(balance - totalInvested)),
      });
    }
    return list;
  }, [state]);

  const activeMilestone = activeYearIndex !== null && milestones[activeYearIndex] 
    ? milestones[activeYearIndex] 
    : milestones[milestones.length - 1];

  // SVG dimensions & paths calculation
  const padding = 50;
  const width = 700;
  const height = 300;

  const svgData = useMemo(() => {
    if (milestones.length === 0) return { pointsCompounded: "", pointsInvested: "", gridLines: [] };

    const maxVal = Math.max(...milestones.map((m) => m.compoundedValue), 10000);
    const minVal = 0;

    const getX = (index: number) => {
      if (milestones.length <= 1) return padding;
      return padding + (index / (milestones.length - 1)) * (width - 2 * padding);
    };

    const getY = (value: number) => {
      return height - padding - ((value - minVal) / (maxVal - minVal)) * (height - 2 * padding);
    };

    // Build SVG coordinates
    const pointsCompoundedArr = milestones.map((m, i) => ({ x: getX(i), y: getY(m.compoundedValue) }));
    const pointsInvestedArr = milestones.map((m, i) => ({ x: getX(i), y: getY(m.totalInvested) }));

    // Convert arrays into svg paths
    // We can use cubic bezier interpolation or clean lines
    let pathCompounded = "";
    let pathInvested = "";
    let areaCompounded = "";

    if (pointsCompoundedArr.length > 0) {
      pathCompounded = `M ${pointsCompoundedArr[0].x} ${pointsCompoundedArr[0].y} ` +
        pointsCompoundedArr.slice(1).map((p) => `L ${p.x} ${p.y}`).join(" ");

      areaCompounded = `${pathCompounded} L ${pointsCompoundedArr[pointsCompoundedArr.length - 1].x} ${height - padding} L ${pointsCompoundedArr[0].x} ${height - padding} Z`;

      pathInvested = `M ${pointsInvestedArr[0].x} ${pointsInvestedArr[0].y} ` +
        pointsInvestedArr.slice(1).map((p) => `L ${p.x} ${p.y}`).join(" ");
    }

    // Grid details
    const yGridCount = 4;
    const gridYVals = Array.from({ length: yGridCount + 1 }, (_, i) => {
      const val = minVal + (maxVal - minVal) * (i / yGridCount);
      return {
        val,
        y: getY(val),
      };
    });

    return {
      pointsCompoundedArr,
      pathCompounded,
      areaCompounded,
      pathInvested,
      gridYVals,
      getX,
      getY,
    };
  }, [milestones, width, height, padding]);

  const handleSliderChange = (key: keyof FinancialState, val: number) => {
    setState((prev) => ({ ...prev, [key]: val }));
    setActiveYearIndex(null); // Reset hover focus
  };

  return (
    <div id="simulator" className="relative py-14 md:py-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/3 left-10 w-[400px] h-[400px] rounded-full bg-[#F27D26]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[350px] h-[350px] rounded-full bg-orange-500/[0.02] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight text-white mb-4">
            Calculate Your Compound <br />
            <span className="font-serif italic text-gradient-orange">Generation Milestone</span>
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-xl mx-auto">
            Witness the exponential compounding mathematical loop of Lah'Wealth ecosystem. Adjust the metrics below and design your retirement or financial freedom target.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="glass-panel rounded-3xl p-6 md:p-10 border border-zinc-800/80 shadow-[0_30px_60px_rgba(0,0,0,0.6)] relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F27D26]/40 to-transparent" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
            {/* Left sliders side: 5 cols */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex items-center gap-2 mb-2 p-1 bg-zinc-900/40 rounded-xl border border-zinc-800/40 w-fit">
                <span className="p-1 px-2.5 bg-[#F27D26] text-white text-[10px] font-bold font-mono rounded-lg uppercase">
                  ACTIVE INTERACTIVE MATRIX
                </span>
                <span className="text-[10px] text-zinc-500 font-mono px-2">v4.1 Algorand Calc</span>
              </div>

              {/* Slider 1: Initial */}
              <div className="space-y-3 bg-zinc-950/40 p-4.5 rounded-2xl border border-zinc-900">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                    Initial Principal
                  </span>
                  <span className="font-mono text-sm font-bold text-[#F27D26]">
                    {formatCurrency(state.initialInvestment)}
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="500000"
                  step="500"
                  value={state.initialInvestment}
                  onChange={(e) => handleSliderChange("initialInvestment", parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#F27D26]"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-600">
                  <span>$500</span>
                  <span>$250k</span>
                  <span>$500k</span>
                </div>
              </div>

              {/* Slider 2: Monthly contributions */}
              <div className="space-y-3 bg-zinc-950/40 p-4.5 rounded-2xl border border-zinc-900">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    Monthly Deposit
                  </span>
                  <span className="font-mono text-sm font-bold text-orange-400">
                    {formatCurrency(state.monthlySavings)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15000"
                  step="100"
                  value={state.monthlySavings}
                  onChange={(e) => handleSliderChange("monthlySavings", parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#F27D26]"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-600">
                  <span>$0</span>
                  <span>$5k</span>
                  <span>$15k / mo</span>
                </div>
              </div>

              {/* Slider 3: Annual return */}
              <div className="space-y-3 bg-zinc-950/40 p-4.5 rounded-2xl border border-zinc-900">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    Expected Return Rate
                  </span>
                  <span className="font-mono text-sm font-bold text-orange-400">
                    {state.expectedAnnualReturn}% APY
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  step="0.5"
                  value={state.expectedAnnualReturn}
                  onChange={(e) => handleSliderChange("expectedAnnualReturn", parseFloat(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#F27D26]"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-600">
                  <span>1% Min</span>
                  <span>15% Global</span>
                  <span>40% Yield Cap</span>
                </div>
              </div>

              {/* Slider 4: Years */}
              <div className="space-y-3 bg-zinc-950/40 p-4.5 rounded-2xl border border-zinc-900">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26]" />
                    Compounding Horizon
                  </span>
                  <span className="font-mono text-sm font-bold text-gray-200">
                    {state.years} Years
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  step="1"
                  value={state.years}
                  onChange={(e) => handleSliderChange("years", parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#F27D26]"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-600">
                  <span>1 Year</span>
                  <span>20 Yrs</span>
                  <span>40 Years Max</span>
                </div>
              </div>
            </div>

            {/* Right chart/results side: 7 cols */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Dynamic Key metrics */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-zinc-950/60 p-4 rounded-2xl border border-zinc-800/40 relative">
                  <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-zinc-500 mb-1">
                    Capital Saved
                  </div>
                  <div className="text-sm md:text-lg font-bold font-mono text-zinc-300 text-ellipsis overflow-hidden">
                    {formatCurrency(activeMilestone.totalInvested)}
                  </div>
                  <div className="text-[9px] text-zinc-600 font-mono mt-0.5">Your Saved Input</div>
                </div>

                <div className="bg-zinc-950/60 p-4 rounded-2xl border border-zinc-800/40 relative">
                  <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-zinc-500 mb-1">
                    Compound Earned
                  </div>
                  <div className="text-sm md:text-lg font-bold font-mono text-emerald-400 text-ellipsis overflow-hidden">
                    +{formatCurrency(activeMilestone.interestEarned)}
                  </div>
                  <div className="text-[9px] text-emerald-600 font-mono mt-0.5">Net Asset Harvest</div>
                </div>

                <div className="bg-zinc-950/60 p-4 rounded-2xl border border-[#F27D26]/10 bg-[#F27D26]/[0.01] relative">
                  <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-zinc-500 mb-1 flex items-center gap-1">
                    Grand Wealth Value
                    <Sparkles className="w-2.5 h-2.5 text-[#F27D26] shrink-0" />
                  </div>
                  <div className="text-sm md:text-lg font-bold font-mono text-[#F27D26] text-ellipsis overflow-hidden">
                    {formatCurrency(activeMilestone.compoundedValue)}
                  </div>
                  <div className="text-[9px] text-zinc-600 font-mono mt-0.5">Year {activeMilestone.year} Forecast</div>
                </div>
              </div>

              {/* Beautiful Interactive Area Graphics Panel */}
              <div className="bg-zinc-950/80 rounded-2xl border border-zinc-900 p-4 flex flex-col items-stretch justify-start relative">
                {/* SVG Graphics Frame */}
                <div className="w-full overflow-x-auto select-none">
                  <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="w-full h-auto min-w-[500px]"
                  >
                    <defs>
                      <linearGradient id="compoundedGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F27D26" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#F27D26" stopOpacity="0.00" />
                      </linearGradient>
                      <filter id="goldGlow" x="-10%" y="-10%" width="120%" height="120%">
                        <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#F27D26" floodOpacity="0.3" />
                      </filter>
                    </defs>

                    {/* horizontal helper grid lines */}
                    {svgData.gridYVals.map((grid, idx) => (
                      <g key={idx}>
                        <line
                          x1={padding}
                          y1={grid.y}
                          x2={width - padding}
                          y2={grid.y}
                          stroke="#1f1f23"
                          strokeWidth="1"
                          strokeDasharray={idx === svgData.gridYVals.length - 1 ? "0" : "4 4"}
                        />
                        <text
                          x={padding - 10}
                          y={grid.y + 3}
                          fill="#4b5563"
                          fontSize="9"
                          fontFamily="monospace"
                          textAnchor="end"
                        >
                          {formatCurrency(grid.val)}
                        </text>
                      </g>
                    ))}

                    {/* Area under compounded line */}
                    {svgData.areaCompounded && (
                      <path d={svgData.areaCompounded} fill="url(#compoundedGrad)" />
                    )}

                    {/* Capital Invested Path (Dashed Zinc Line) */}
                    {svgData.pathInvested && (
                      <path
                        d={svgData.pathInvested}
                        fill="none"
                        stroke="#4b5563"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                      />
                    )}

                    {/* Lah'Wealth Compounded Glow Path */}
                    {svgData.pathCompounded && (
                      <path
                        d={svgData.pathCompounded}
                        fill="none"
                        stroke="#F27D26"
                        strokeWidth="3.5"
                        filter="url(#goldGlow)"
                        strokeLinecap="round"
                      />
                    )}

                    {/* Interactive nodes & mouse listeners */}
                    {svgData.pointsCompoundedArr?.map((point, index) => {
                      const isActive = activeYearIndex === index || (activeYearIndex === null && index === milestones.length - 1);
                      return (
                        <g 
                          key={index}
                          className="cursor-pointer"
                          onMouseEnter={() => setActiveYearIndex(index)}
                          onMouseLeave={() => {}}
                        >
                          {/* Searing Transparent Hover zone */}
                          <circle
                            cx={point.x}
                            cy={point.y}
                            r="15"
                            fill="transparent"
                          />
                          {/* Actual visible circle element */}
                          <circle
                            cx={point.x}
                            cy={point.y}
                            r={isActive ? "6" : "3.5"}
                            fill={isActive ? "#F27D26" : "#27272a"}
                            stroke={isActive ? "#fff" : "rgba(242,125,38,0.5)"}
                            strokeWidth={isActive ? "2" : "1"}
                            className="transition-all duration-200"
                          />
                        </g>
                      );
                    })}

                    {/* Curve timeline x-axis legends */}
                    {milestones.map((m, idx) => {
                      // Only show subset of indicators to stay extremely clean
                      const showLegend = 
                        idx === 0 || 
                        idx === Math.floor(milestones.length / 2) || 
                        idx === milestones.length - 1 || 
                        activeYearIndex === idx;

                      if (!showLegend) return null;

                      return (
                        <text
                          key={idx}
                          x={svgData.getX(idx)}
                          y={height - padding + 20}
                          fill={activeYearIndex === idx ? "#F27D26" : "#6b7280"}
                          fontWeight={activeYearIndex === idx ? "700" : "500"}
                          fontSize="9"
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          Yr {m.year}
                        </text>
                      );
                    })}
                  </svg>
                </div>

                {/* Subtext info */}
                <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 mt-2 px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-[1.5px] bg-[#4b5563] inline-block" />
                    <span>Your Total Principal Saved</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-[2.5px] bg-[#F27D26] inline-block rounded-full" />
                    <span>Compounded Lah'Wealth Forecast (APY {state.expectedAnnualReturn}%)</span>
                  </div>
                </div>
              </div>

              {/* Quick investment assurance lock note */}
              <div className="text-center rounded-2xl bg-zinc-900/30 border border-zinc-800/40 p-4.5">
                <p className="text-zinc-400 text-xs leading-relaxed flex items-center justify-center gap-2">
                  <Calculator className="w-4 h-4 text-[#F27D26] shrink-0" />
                  <span>
                    Our smart-yield protocol dynamically reallocates index options across global bonds and liquidity pools to safely target <b className="text-white">12.8% to 22.4% APY</b>.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
