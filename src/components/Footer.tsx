import React from "react";
import { SADIQ_BIO } from "../data/coachingData";
import { ArrowUp, Sparkles, ShieldCheck } from "lucide-react";

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenBooking: () => void;
  onOpenAIChat: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onOpenBooking,
  onOpenAIChat,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#070A0F] border-t border-amber-500/15 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-[1px]">
                <div className="w-full h-full bg-[#0B0F17] rounded-[11px] flex items-center justify-center font-serif text-amber-400 font-bold text-xl">
                  S
                </div>
              </div>
              <div>
                <span className="block font-serif text-xl font-bold text-white">SADIQ</span>
                <span className="block text-[10px] tracking-widest text-amber-400/80 uppercase font-mono">
                  The Lean Thinking Method
                </span>
              </div>
            </div>

            <p className="text-slate-300 leading-relaxed font-light max-w-sm">
              {SADIQ_BIO.summary}
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-mono">
                Psychology & NLP Certified
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-mono">
                Global Executive Advisory
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Core Frameworks
            </h4>
            <ul className="space-y-2 font-medium">
              <li>
                <button
                  onClick={() => onNavigateSection("lean-method")}
                  className="hover:text-amber-400 transition-colors"
                >
                  The Lean Thinking Method
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection("disparity-gap")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Personal Disparity Gap
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection("burnout-loop")}
                  className="hover:text-amber-400 transition-colors"
                >
                  The Burnout–Stagnation Loop
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection("nlp-toolkit")}
                  className="hover:text-amber-400 transition-colors"
                >
                  NLP Decision Reframing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection("case-studies")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Executive Impact & Results
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Engagement */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Executive Engagement
            </h4>
            <p className="text-slate-300 leading-relaxed">
              Ready to eliminate cognitive friction and engineer your exponential growth trajectory?
            </p>

            <div className="flex flex-col gap-2">
              <button
                onClick={onOpenBooking}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B0F17] font-bold text-xs uppercase tracking-wider transition-colors shadow-md text-center"
              >
                Book 1:1 Executive Strategy Session
              </button>

              <button
                onClick={onOpenAIChat}
                className="w-full py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-semibold text-xs flex items-center justify-center gap-2 hover:bg-amber-500/20 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Consult Sadiq AI Advisor</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-400 font-mono">
            © {new Date().getFullYear()} Coach Sadiq — The Lean Thinking Method™. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 font-mono transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
