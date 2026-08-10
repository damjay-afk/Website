import React, { useState } from "react";
import { Brain, RefreshCw, Sparkles, Check, ArrowRight, Lightbulb, Shield, Layers } from "lucide-react";

export const NLPStrategyToolkit: React.FC = () => {
  const [userThought, setUserThought] = useState("");
  const [reframedOutput, setReframedOutput] = useState<{
    originalPattern: string;
    nlpDistortion: string;
    empoweredArchitecture: string;
    actionableMicroStep: string;
  } | null>(null);

  const sampleThoughtReframes = [
    {
      originalPattern: "I have to be in every executive meeting or things will fall apart.",
      nlpDistortion: "Mind-Reading & Over-Responsibility Distortion",
      empoweredArchitecture: "I establish clear outcome parameters and empower line leaders to make decisions within defined bounds, reclaiming 12 hours of deep work weekly.",
      actionableMicroStep: "Audit your calendar and designate 2 recurring meetings to delegate with a 3-point outcome brief.",
    },
    {
      originalPattern: "If I make a mistake on this strategic pitch, my career reputation is ruined.",
      nlpDistortion: "Catastrophizing & Black-or-White Thinking",
      empoweredArchitecture: "Every executive presentation is an iterative data-gathering sprint that refines market position and strengthens executive presence.",
      actionableMicroStep: "Anchor calm state using 4-7-8 breathing and focus exclusively on delivering 1 high-value insight.",
    },
    {
      originalPattern: "I don't have enough time to focus on strategic growth; fires consume my whole day.",
      nlpDistortion: "False Scarcity & Reactive Filter",
      empoweredArchitecture: "Fires consume my day because I operate in Stage 1 Over-exertion. I allocate 60 minutes of untouchable morning focus to high-leverage assets.",
      actionableMicroStep: "Block 8:00 AM – 9:00 AM as an untouchable 'Strategic Vault' block on your calendar.",
    },
  ];

  const handleApplyPreset = (idx: number) => {
    const item = sampleThoughtReframes[idx];
    setUserThought(item.originalPattern);
    setReframedOutput(item);
  };

  const handleCustomReframing = () => {
    if (!userThought.trim()) return;

    setReframedOutput({
      originalPattern: userThought,
      nlpDistortion: "Cognitive Dissonance & High-Friction Narrative",
      empoweredArchitecture: `Reframed via Lean NLP: "I acknowledge '${userThought.slice(0, 40)}...', and I choose to re-structure my environment to focus on needle-moving levers with absolute clarity and calm authority."`,
      actionableMicroStep: "Isolate the single smallest action you can execute in the next 15 minutes that shifts you from reaction to control.",
    });
  };

  return (
    <section id="nlp-toolkit" className="py-20 relative bg-[#0B0F17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wider uppercase">
            <Brain className="w-3.5 h-3.5 text-amber-400" />
            <span>Psychology & NLP Integration</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Neuro-Linguistic Reframing & Decision Engine
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Sadiq integrates insights from cognitive psychology and neuro-linguistic programming to reprogram subconscious decision traps and install high-performance mindset architecture.
          </p>
        </div>

        {/* Interactive Reframing Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input & Presets Column */}
          <div className="lg:col-span-6 bg-[#0D121F] border border-amber-500/20 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                <span>1. Identify Operational Friction / Thought</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Interactive NLP Engine</span>
            </div>

            <p className="text-xs text-slate-300">
              Type a limiting thought or select a common executive decision barrier below:
            </p>

            {/* Presets */}
            <div className="space-y-2">
              <span className="text-[11px] text-slate-400 font-mono uppercase">Common Executive Friction Examples:</span>
              <div className="space-y-2">
                {sampleThoughtReframes.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleApplyPreset(idx)}
                    className="w-full text-left p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 hover:bg-slate-800/80 text-xs text-slate-200 transition-all flex items-start justify-between gap-2"
                  >
                    <span className="line-clamp-2">"{item.originalPattern}"</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Input */}
            <div className="space-y-3 pt-2">
              <textarea
                value={userThought}
                onChange={(e) => setUserThought(e.target.value)}
                placeholder="Or type your own internal career challenge... e.g., 'I feel plateaued in my current VP role and don't know how to step up.'"
                rows={3}
                className="w-full p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
              />

              <button
                onClick={handleCustomReframing}
                disabled={!userThought.trim()}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-[#0B0F17] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-md"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reframe Through Sadiq's NLP Architecture</span>
              </button>
            </div>
          </div>

          {/* Reframed Output Column */}
          <div className="lg:col-span-6 space-y-6">
            {reframedOutput ? (
              <div className="bg-gradient-to-b from-[#0D121F] to-[#121829] border border-amber-500/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                    Sadiq's Reframed Cognitive Architecture
                  </span>
                </div>

                {/* Distortion Identified */}
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Subconscious Pattern Identified:</span>
                  <div className="text-xs font-semibold text-rose-300">
                    {reframedOutput.nlpDistortion}
                  </div>
                </div>

                {/* Empowered Architecture */}
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-amber-400" />
                    Empowered Neural Reframe
                  </span>
                  <p className="text-xs text-slate-100 font-serif leading-relaxed">
                    "{reframedOutput.empoweredArchitecture}"
                  </p>
                </div>

                {/* Actionable Micro-Step */}
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-emerald-300 uppercase flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Immediate Actionable Micro-Step
                  </span>
                  <p className="text-xs text-slate-200">
                    {reframedOutput.actionableMicroStep}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-[#0D121F]/60 border border-slate-800 rounded-2xl p-8 text-center space-y-4">
                <Brain className="w-10 h-10 text-amber-400/40 mx-auto" />
                <h3 className="font-serif text-lg font-bold text-white">Select or Type a Thought Above</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Observe how Sadiq's Lean NLP framework dismantles mental distortion and provides immediate executive clarity.
                </p>
              </div>
            )}

            {/* Quick Summary Pill */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-center gap-3">
              <Layers className="w-5 h-5 text-amber-400 shrink-0" />
              <span>
                <strong>Psychology Insight:</strong> High performance is not about eliminating stress, but about reframing how your nervous system assigns meaning to decisions.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
