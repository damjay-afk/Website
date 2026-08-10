import React from "react";
import { COACHING_PROGRAMS } from "../data/coachingData";
import { CheckCircle2, Star, Zap, PhoneCall, ShieldCheck, Sparkles } from "lucide-react";

interface CoachingProgramsProps {
  onOpenBookingWithProgram: (programId: string) => void;
}

export const CoachingPrograms: React.FC<CoachingProgramsProps> = ({
  onOpenBookingWithProgram,
}) => {
  return (
    <section id="coaching-tiers" className="py-20 relative bg-[#0B0F17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wider uppercase">
            <Star className="w-3.5 h-3.5 text-amber-400" />
            <span>Bespoke Executive Partnerships</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Coaching Programs & Advisory
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Sadiq maintains a strictly capped client roster to deliver relentless precision and direct, un-diluted advisory access.
          </p>
        </div>

        {/* Program Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {COACHING_PROGRAMS.map((program) => (
            <div
              key={program.id}
              className={`rounded-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
                program.highlighted
                  ? "bg-gradient-to-b from-[#121829] via-[#0D121F] to-[#0D121F] border-2 border-amber-400 shadow-2xl shadow-amber-500/20 scale-[1.02]"
                  : "bg-[#0D121F] border border-slate-800 hover:border-slate-700 shadow-xl"
              }`}
            >
              {/* Highlight Badge */}
              {program.badge && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-400 to-amber-500 text-[#0B0F17] text-[10px] font-extrabold uppercase tracking-widest px-4 py-1 rounded-bl-xl font-mono shadow-md">
                  {program.badge}
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                    {program.duration}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {program.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-snug">
                    {program.subtitle}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">Ideal Client Profile:</span>
                  <p className="text-slate-200">{program.bestFor}</p>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 pt-2">
                  <span className="text-xs font-bold text-slate-300 uppercase font-mono">
                    Program Deliverables:
                  </span>
                  <ul className="space-y-2">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-800/80">
                <button
                  onClick={() => onOpenBookingWithProgram(program.id)}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-[1.02] ${
                    program.highlighted
                      ? "bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#0B0F17] shadow-amber-500/25"
                      : "bg-slate-900 hover:bg-slate-800 border border-amber-500/30 text-amber-300"
                  }`}
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Apply for Session</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Capped Roster Guarantee Pill */}
        <div className="mt-12 max-w-2xl mx-auto p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center flex items-center justify-center gap-3 text-xs text-amber-200">
          <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
          <span>
            <strong>Coach Sadiq's Guarantee:</strong> Maximum 10 active 1:1 Executive clients maintained simultaneously to guarantee personal attention and immediate response SLAs.
          </span>
        </div>

      </div>
    </section>
  );
};
