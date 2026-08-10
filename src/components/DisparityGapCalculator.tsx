import React, { useState } from "react";
import { Target, HelpCircle, ArrowUpRight, AlertTriangle, Sparkles, Sliders, CheckCircle } from "lucide-react";

interface DisparityGapCalculatorProps {
  onBookWithScores: (scores: { clarity: number; direction: number; strategy: number; action: number }) => void;
}

export const DisparityGapCalculator: React.FC<DisparityGapCalculatorProps> = ({ onBookWithScores }) => {
  const [clarity, setClarity] = useState(5);
  const [direction, setDirection] = useState(4);
  const [strategy, setStrategy] = useState(6);
  const [action, setAction] = useState(5);

  const averageScore = (clarity + direction + strategy + action) / 4;
  const disparityGapPercentage = Math.round(100 - (averageScore / 10) * 100);

  // Determine gap severity
  const getGapStatus = () => {
    if (disparityGapPercentage > 60) {
      return {
        label: "Critical Disparity Gap",
        color: "text-red-400 bg-red-500/10 border-red-500/30",
        message:
          "Severe gap between your effort and potential. High risk of entering Stage 3/4 Burnout Loop.",
      };
    } else if (disparityGapPercentage > 35) {
      return {
        label: "Moderate Disparity Gap",
        color: "text-amber-400 bg-amber-500/10 border-amber-500/30",
        message:
          "Significant friction points in execution and direction. You are working harder than necessary for your results.",
      };
    } else {
      return {
        label: "Low Disparity Gap (Optimized)",
        color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
        message:
          "Strong alignment! The Lean Thinking Method will help you compound your leadership leverage into market dominance.",
      };
    }
  };

  const status = getGapStatus();

  return (
    <section id="disparity-gap" className="py-20 relative bg-[#090D14]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wider uppercase">
            <Target className="w-3.5 h-3.5" />
            <span>Interactive Diagnostic Tool</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The Personal Disparity Gap Calculator
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Sadiq created the Personal Disparity Gap model to quantify the delta between an executive’s current operational output and their maximum ceiling potential.
          </p>
        </div>

        {/* Diagnostic Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sliders Input Panel */}
          <div className="lg:col-span-7 bg-[#0D121F] border border-amber-500/20 rounded-2xl p-6 sm:p-8 space-y-8 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-wider">
                <Sliders className="w-4 h-4" />
                <span>Rate Your 4 Lean Pillars (1–10)</span>
              </div>
              <span className="text-xs text-slate-400 font-mono">Move sliders to evaluate</span>
            </div>

            {/* Slider 1: Clarity */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="font-semibold text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  1. Clarity (Mental Noise Elimination)
                </label>
                <span className="font-mono font-bold text-amber-400 text-base">{clarity} / 10</span>
              </div>
              <p className="text-xs text-slate-400">Ability to isolate vital needle-movers without feeling overwhelmed by daily operational noise.</p>
              <input
                type="range"
                min="1"
                max="10"
                value={clarity}
                onChange={(e) => setClarity(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Slider 2: Direction */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="font-semibold text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  2. Direction (36-Month Strategic Vision)
                </label>
                <span className="font-mono font-bold text-amber-400 text-base">{direction} / 10</span>
              </div>
              <p className="text-xs text-slate-400">Certainty in your long-term career trajectory and neuro-cognitive driver alignment.</p>
              <input
                type="range"
                min="1"
                max="10"
                value={direction}
                onChange={(e) => setDirection(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Slider 3: Strategy */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="font-semibold text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  3. Strategy (Decision Architecture & NLP)
                </label>
                <span className="font-mono font-bold text-amber-400 text-base">{strategy} / 10</span>
              </div>
              <p className="text-xs text-slate-400">Efficiency of decision frameworks, delegation protocols, and high-leverage systems.</p>
              <input
                type="range"
                min="1"
                max="10"
                value={strategy}
                onChange={(e) => setStrategy(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Slider 4: Action */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label className="font-semibold text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  4. Action (Frictionless Execution)
                </label>
                <span className="font-mono font-bold text-amber-400 text-base">{action} / 10</span>
              </div>
              <p className="text-xs text-slate-400">Velocity of implementation without creeping exhaustion, procrastination, or energy drain.</p>
              <input
                type="range"
                min="1"
                max="10"
                value={action}
                onChange={(e) => setAction(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>
          </div>

          {/* Results Visualizer Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-b from-[#0D121F] to-[#121829] border border-amber-500/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs text-slate-400 font-mono uppercase">Calculated Index</span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">Your Disparity Gap</h3>
                </div>
                <div className="text-right">
                  <div className="font-serif text-4xl sm:text-5xl font-extrabold text-amber-400">
                    {disparityGapPercentage}%
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">Unrealized Potential</span>
                </div>
              </div>

              {/* Progress Bar Visualizer */}
              <div className="space-y-2">
                <div className="h-4 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full transition-all duration-500"
                    style={{ width: `${100 - disparityGapPercentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>Current Operating Level ({100 - disparityGapPercentage}%)</span>
                  <span>Disparity Gap ({disparityGapPercentage}%)</span>
                </div>
              </div>

              {/* Status Banner */}
              <div className={`p-4 rounded-xl border text-xs leading-relaxed ${status.color}`}>
                <div className="font-bold flex items-center gap-1.5 mb-1 text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{status.label}</span>
                </div>
                <p>{status.message}</p>
              </div>

              {/* Coach Sadiq Insight Box */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-2">
                <div className="font-semibold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Sadiq's Lean Intervention Protocol</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  "By applying the Lean Thinking Method to raise your lowest pillar ({Math.min(clarity, direction, strategy, action) === clarity ? "Clarity" : Math.min(clarity, direction, strategy, action) === direction ? "Direction" : Math.min(clarity, direction, strategy, action) === strategy ? "Strategy" : "Action"}), we can compress your Disparity Gap below 15% within 90 days."
                </p>
              </div>

              {/* Book Action Button */}
              <button
                onClick={() => onBookWithScores({ clarity, direction, strategy, action })}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#0B0F17] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]"
              >
                <span>Request Custom Disparity Brief</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
