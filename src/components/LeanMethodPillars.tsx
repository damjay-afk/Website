import React, { useState } from "react";
import { LEAN_PILLARS } from "../data/coachingData";
import { Compass, Target, Cpu, Zap, CheckCircle2, ArrowRight, Sparkles, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LeanMethodPillarsProps {
  onOpenBooking: () => void;
}

export const LeanMethodPillars: React.FC<LeanMethodPillarsProps> = ({ onOpenBooking }) => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>("clarity");

  const iconMap: Record<string, React.ReactNode> = {
    Compass: <Compass className="w-6 h-6 text-amber-400" />,
    Target: <Target className="w-6 h-6 text-amber-400" />,
    Cpu: <Cpu className="w-6 h-6 text-amber-400" />,
    Zap: <Zap className="w-6 h-6 text-amber-400" />,
  };

  const currentPillar = LEAN_PILLARS.find((p) => p.id === selectedPillarId) || LEAN_PILLARS[0];

  return (
    <section id="lean-method" className="py-20 relative bg-[#090D14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Core Coaching Framework</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The 4 Pillars of The Lean Thinking Method
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Sadiq created the Lean Thinking Method to provide leaders with an unshakeable system for decision-making, performance optimization, and personal growth.
          </p>
        </div>

        {/* 4 Pillars Navigation Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {LEAN_PILLARS.map((pillar) => {
            const isSelected = pillar.id === selectedPillarId;
            return (
              <motion.button
                key={pillar.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPillarId(pillar.id)}
                className={`p-6 rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between h-40 relative overflow-hidden ${
                  isSelected
                    ? "bg-slate-900 border-amber-400 shadow-xl shadow-amber-500/10"
                    : "bg-[#0D121F]/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/40"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="pillarActiveHighlight"
                    className="absolute inset-0 bg-amber-500/5 pointer-events-none"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <div className="flex items-center justify-between z-10">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    {iconMap[pillar.iconName]}
                  </div>
                  <span className="text-xs font-mono text-slate-400">0{LEAN_PILLARS.indexOf(pillar) + 1}</span>
                </div>

                <div className="z-10">
                  <h3 className="font-serif font-bold text-lg text-white">{pillar.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">{pillar.tagline}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Pillar Content Deep Dive */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPillar.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-[#0D121F] border border-amber-500/25 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8"
          >
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Pillar Overview */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                    {iconMap[currentPillar.iconName]}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
                      PILLAR {LEAN_PILLARS.indexOf(currentPillar) + 1} OF 4
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                      {currentPillar.title}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed font-light">
                  {currentPillar.description}
                </p>

                {/* Core Principles Grid */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-amber-400 font-mono uppercase tracking-wider">
                    Core Operational Principles:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentPillar.principles.map((principle, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 text-xs text-slate-200 bg-slate-900/80 p-3 rounded-xl border border-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>{principle}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right NLP & Outcome Insights Card */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-[#0B0F17] border border-amber-500/30 rounded-xl p-6 space-y-6 shadow-xl">
                  
                  {/* NLP Integration Badge */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs uppercase font-mono">
                      <BookOpen className="w-4 h-4 text-amber-400" />
                      <span>Psychology & NLP Integration</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed bg-amber-500/10 p-3 rounded-lg border border-amber-500/20">
                      {currentPillar.nlpTechnique}
                    </p>
                  </div>

                  {/* Measurable Outcome */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-400 uppercase font-mono">
                      Expected Executive Outcome:
                    </div>
                    <div className="text-xs text-emerald-300 font-medium bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                      {currentPillar.outcome}
                    </div>
                  </div>

                  {/* Call to Action */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onOpenBooking}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#0B0F17] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <span>Build Your 4-Pillar Blueprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                </div>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

