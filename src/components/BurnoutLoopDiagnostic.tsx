import React, { useState } from "react";
import { BURNOUT_STAGNATION_STAGES } from "../data/coachingData";
import { Flame, ShieldAlert, ArrowRight, Brain, Zap, CheckCircle2, RotateCcw } from "lucide-react";

interface BurnoutLoopDiagnosticProps {
  onSelectStageForBooking: (stageId: number) => void;
}

export const BurnoutLoopDiagnostic: React.FC<BurnoutLoopDiagnosticProps> = ({
  onSelectStageForBooking,
}) => {
  const [activeStageId, setActiveStageId] = useState<number>(1);

  const activeStage =
    BURNOUT_STAGNATION_STAGES.find((s) => s.id === activeStageId) || BURNOUT_STAGNATION_STAGES[0];

  return (
    <section id="burnout-loop" className="py-20 relative bg-[#0B0F17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold tracking-wider uppercase">
            <Flame className="w-3.5 h-3.5 text-rose-400" />
            <span>Signature Methodological Discovery</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The Burnout–Stagnation Loop
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Sadiq introduced the Burnout–Stagnation Loop to explain how high-performing leaders fall into cycles of chronic stress and flatlined career trajectory—and the precise neuro-strategic intervention required to break free.
          </p>
        </div>

        {/* Stage Selector Tabs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {BURNOUT_STAGNATION_STAGES.map((stage) => {
            const isSelected = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={`p-5 rounded-2xl text-left border transition-all duration-300 relative overflow-hidden ${
                  isSelected
                    ? "bg-slate-900 border-amber-400 shadow-xl shadow-amber-500/10 scale-[1.02]"
                    : "bg-[#0D121F]/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/50"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    STAGE {stage.id}
                  </span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  )}
                </div>
                <h3 className="font-serif font-bold text-base text-white line-clamp-2">
                  {stage.title.split(": ")[1]}
                </h3>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-snug">
                  {stage.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Comprehensive Diagnostic Card */}
        <div className="bg-[#0D121F] border border-amber-500/30 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono text-xs font-bold border border-amber-500/30">
                  STAGE {activeStage.id} ANALYSIS
                </span>
                <span className="text-xs text-slate-400 font-mono">Neuro-Cognitive Profile</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {activeStage.title}
              </h3>
              <p className="text-sm text-slate-300 mt-1">{activeStage.subtitle}</p>
            </div>

            <button
              onClick={() => onSelectStageForBooking(activeStage.id)}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-[#0B0F17] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:from-amber-400 hover:to-amber-500 shadow-lg shadow-amber-500/20 transition-all hover:scale-105 shrink-0"
            >
              <span>Request Stage {activeStage.id} Intervention</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Symptoms & Triggers */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Symptoms */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest font-mono flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <span>Primary Behavioral Symptoms</span>
                </h4>
                <div className="space-y-2">
                  {activeStage.symptoms.map((symptom, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{symptom}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cognitive Impact & Neuro Trigger */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase flex items-center gap-1">
                    <Brain className="w-3.5 h-3.5 text-amber-400" />
                    Cognitive Impact
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {activeStage.cognitiveImpact}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase flex items-center gap-1">
                    <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                    Neuro-Trigger
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {activeStage.neuroTrigger}
                  </p>
                </div>
              </div>

            </div>

            {/* Right Column: Sadiq's Targeted Intervention Protocol */}
            <div className="lg:col-span-6">
              <div className="h-full bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 rounded-xl p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-amber-400 text-[#0B0F17]">
                      <Zap className="w-5 h-5 font-bold" />
                    </div>
                    <div>
                      <span className="text-[10px] text-amber-300 font-mono uppercase tracking-wider">
                        Sadiq's Precision Protocol
                      </span>
                      <h4 className="font-serif text-lg font-bold text-white">
                        {activeStage.intervention.title}
                      </h4>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeStage.intervention.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold text-amber-300 uppercase font-mono">
                      Key Intervention Actions:
                    </span>
                    <ul className="space-y-2">
                      {activeStage.intervention.keyActions.map((action, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 font-mono flex items-center justify-between">
                  <span>Target Outcome: Loop Break in &lt;14 Days</span>
                  <span className="text-amber-400 font-bold">100% Client Success Protocol</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
