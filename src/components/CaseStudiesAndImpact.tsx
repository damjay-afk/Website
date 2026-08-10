import React from "react";
import { CASE_STUDIES, FAQS } from "../data/coachingData";
import { Award, TrendingUp, Quote, CheckCircle, ArrowRight, HelpCircle } from "lucide-react";

interface CaseStudiesAndImpactProps {
  onOpenBooking: () => void;
}

export const CaseStudiesAndImpact: React.FC<CaseStudiesAndImpactProps> = ({ onOpenBooking }) => {
  return (
    <section id="case-studies" className="py-20 relative bg-[#090D14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wider uppercase">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Proven Executive Transformations</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Impact, Metrics & Client Case Studies
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Real leaders who bridged their Personal Disparity Gap, broke out of the Burnout–Stagnation Loop, and achieved geometric trajectory growth.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.id}
              className="bg-[#0D121F] border border-amber-500/20 rounded-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between hover:border-amber-500/40 transition-all duration-300 shadow-xl hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-amber-400 font-bold tracking-wider">
                      {cs.industry}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-white mt-1">
                      {cs.clientRole}
                    </h3>
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold">
                    Stage {cs.burnoutStageBefore} Exit
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                  <span className="text-[10px] font-mono text-slate-400 block mb-1 uppercase">Initial Bottleneck:</span>
                  <p>{cs.initialChallenge}</p>
                </div>

                {/* Disparity Gap Shrink Gauge */}
                <div className="space-y-2 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <div className="flex justify-between text-xs font-mono font-bold">
                    <span className="text-slate-400">Disparity Gap Before: <span className="text-rose-400">{cs.disparityGapBefore}%</span></span>
                    <span className="text-amber-300">After: <span className="text-emerald-400">{cs.disparityGapAfter}%</span></span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden flex">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${100 - cs.disparityGapAfter}%` }} />
                  </div>
                </div>

                <div className="text-xs text-slate-300 space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Key Strategy Applied:</span>
                  <p className="font-medium text-amber-300">{cs.keyStrategyApplied}</p>
                </div>

                {/* Quote */}
                <div className="pt-3 border-t border-slate-800 relative">
                  <Quote className="w-5 h-5 text-amber-500/30 absolute -top-2 left-0" />
                  <p className="text-xs text-slate-300 italic pl-6 leading-relaxed font-serif">
                    "{cs.quote}"
                  </p>
                  <span className="block text-[11px] font-bold text-slate-200 mt-2 text-right">
                    — {cs.author}
                  </span>
                </div>
              </div>

              {/* Metric Result Footer */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-400 font-mono">Measurable Outcome:</span>
                <span className="font-bold text-emerald-400 text-right">{cs.metricResult}</span>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto space-y-8 pt-8 border-t border-slate-800">
          <div className="text-center space-y-2">
            <h3 className="font-serif text-2xl font-bold text-white flex items-center justify-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              <span>Frequently Asked Questions</span>
            </h3>
            <p className="text-xs text-slate-400">Understanding Sadiq's methodology and application process.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-[#0D121F] border border-slate-800 space-y-2">
                <h4 className="text-sm font-bold text-amber-300 font-serif">{faq.q}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="text-center pt-6">
            <button
              onClick={onOpenBooking}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#0B0F17] font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-xl shadow-amber-500/20 transition-all hover:scale-105"
            >
              <span>Apply to Work 1:1 with Sadiq</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
