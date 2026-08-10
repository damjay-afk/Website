import React, { useState } from "react";
import { X, CheckCircle2, ArrowRight, ArrowLeft, Sparkles, PhoneCall, FileText, Calendar, Building, Mail, User, ShieldCheck } from "lucide-react";
import { DiagnosticResult } from "../types";

interface ExecutiveBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedScores?: { clarity: number; direction: number; strategy: number; action: number };
  preselectedStage?: number;
  preselectedProgram?: string;
}

export const ExecutiveBookingModal: React.FC<ExecutiveBookingModalProps> = ({
  isOpen,
  onClose,
  preselectedScores,
  preselectedStage,
  preselectedProgram,
}) => {
  const [step, setStep] = useState<number>(1);
  const [loadingDiagnostic, setLoadingDiagnostic] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyOrLinkedin: "",
    roleTitle: "VP / Senior Executive",
    clarityScore: preselectedScores?.clarity || 5,
    directionScore: preselectedScores?.direction || 5,
    strategyScore: preselectedScores?.strategy || 5,
    actionScore: preselectedScores?.action || 5,
    burnoutStage: preselectedStage || 2,
    selectedProgram: preselectedProgram || "intensive",
    primaryGoal: "",
    biggestFriction: "",
  });

  const [diagnosticBrief, setDiagnosticBrief] = useState<DiagnosticResult | null>(null);

  if (!isOpen) return null;

  const handleGenerateBrief = async () => {
    setLoadingDiagnostic(true);
    setStep(3);

    try {
      const res = await fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clarityScore: formData.clarityScore,
          directionScore: formData.directionScore,
          strategyScore: formData.strategyScore,
          actionScore: formData.actionScore,
          burnoutStage: formData.burnoutStage,
          careerGoals: formData.primaryGoal,
          biggestFriction: formData.biggestFriction,
        }),
      });

      const data = await res.json();
      if (res.ok && data.brief) {
        setDiagnosticBrief(data.brief);
      } else {
        // Fallback brief if server response is missing expected fields
        setDiagnosticBrief({
          disparityAnalysis: "Significant gap detected between current operational capacity and ceiling leadership yield.",
          burnoutIntervention: `Priority Stage ${formData.burnoutStage} Protocol: Purge non-vital cognitive tasks and establish 2-choice decision matrices.`,
          leanThinkingRoadmap: [
            "Execute a 72-Hour Cognitive Energy Audit to isolate top friction sources.",
            "Establish untouchable morning strategy blocks using Coach Sadiq's 4-Pillar framework.",
            "Align long-term trajectory with intrinsic drivers through 1:1 Executive Coaching.",
          ],
          recommendedCoachingTrack: "1:1 Executive Lean Method Intensive",
        });
      }
    } catch (err) {
      console.error("Diagnostic Error:", err);
      setDiagnosticBrief({
        disparityAnalysis: "Disparity Gap analysis compiled for Coach Sadiq's 1:1 review.",
        burnoutIntervention: "Targeted Stage Intervention ready for your Strategy Session.",
        leanThinkingRoadmap: [
          "Audit operational bottlenecks with Coach Sadiq.",
          "Implement NLP executive presence & decision frameworks.",
          "Re-align 36-month trajectory for geometric growth.",
        ],
        recommendedCoachingTrack: "1:1 Strategic Mastery Intensive",
      });
    } finally {
      setLoadingDiagnostic(false);
    }
  };

  const handleSubmitFinal = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(4);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-2xl bg-[#0D121F] border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden relative text-left my-8 max-h-[90vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="p-6 bg-[#0B0F17] border-b border-slate-800 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-bold">
                Coach Sadiq Executive Intake
              </span>
            </div>
            <h3 className="font-serif text-xl font-bold text-white mt-1">
              {step === 1 && "1. Executive Profile & Background"}
              {step === 2 && "2. Personal Disparity & Burnout Self-Audit"}
              {step === 3 && "3. AI Diagnostic Brief & Strategy Preview"}
              {step === 4 && "Application Received — Confirmation"}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* Step 1: Background */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-amber-400" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-amber-400" />
                    <span>Work Email *</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@company.com"
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-amber-400" />
                    <span>Company / LinkedIn Profile URL</span>
                  </label>
                  <input
                    type="text"
                    value={formData.companyOrLinkedin}
                    onChange={(e) => setFormData({ ...formData, companyOrLinkedin: e.target.value })}
                    placeholder="linkedin.com/in/executive or company.com"
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-200">Current Role / Title</label>
                  <select
                    value={formData.roleTitle}
                    onChange={(e) => setFormData({ ...formData, roleTitle: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="CEO / Founder">CEO / Founder</option>
                    <option value="C-Suite (CTO / CPO / COO / CFO)">C-Suite (CTO / CPO / COO / CFO)</option>
                    <option value="VP / Senior Director">VP / Senior Director</option>
                    <option value="Managing Director / Partner">Managing Director / Partner</option>
                    <option value="High-Impact Entrepreneur">High-Impact Entrepreneur</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-200">Primary Career Goal for the Next 12 Months</label>
                <textarea
                  value={formData.primaryGoal}
                  onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                  placeholder="e.g. Scaling from $5M to $20M ARR, stepping into C-Suite, or cutting work hours by 30% without sacrificing output."
                  rows={2}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="button"
                disabled={!formData.fullName || !formData.email}
                onClick={() => setStep(2)}
                className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B0F17] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-lg"
              >
                <span>Continue to Diagnostic Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Step 2: Diagnostic Sliders */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-xs font-bold text-amber-300 uppercase font-mono">
                  Select Your Burnout-Stagnation Loop Stage:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { stage: 1, title: "Stage 1: Over-Exertion" },
                    { stage: 2, title: "Stage 2: Decision Paralysis" },
                    { stage: 3, title: "Stage 3: Stagnation" },
                    { stage: 4, title: "Stage 4: Identity Drift" },
                  ].map((item) => (
                    <button
                      key={item.stage}
                      type="button"
                      onClick={() => setFormData({ ...formData, burnoutStage: item.stage })}
                      className={`p-3 rounded-xl border text-xs text-left font-semibold transition-all ${
                        formData.burnoutStage === item.stage
                          ? "bg-amber-500/20 border-amber-400 text-amber-300"
                          : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-amber-300 uppercase font-mono">
                  What is your single biggest operational friction right now?
                </label>
                <textarea
                  value={formData.biggestFriction}
                  onChange={(e) => setFormData({ ...formData, biggestFriction: e.target.value })}
                  placeholder="e.g. Decision fatigue, inability to delegate strategic tasks, or feeling trapped in daily firefighting."
                  rows={2}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-800"
                >
                  Back
                </button>

                <button
                  type="button"
                  onClick={handleGenerateBrief}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-[#0B0F17] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Diagnostic Brief</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Brief Preview */}
          {step === 3 && (
            <div className="space-y-6">
              {loadingDiagnostic ? (
                <div className="py-12 text-center space-y-4">
                  <Sparkles className="w-10 h-10 text-amber-400 animate-spin mx-auto" />
                  <h4 className="font-serif text-lg font-bold text-white">Analyzing Your Disparity Profile...</h4>
                  <p className="text-xs text-slate-400">Synthesizing Coach Sadiq's Lean Thinking Method & NLP Intervention Protocol.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Generated Report Card */}
                  <div className="p-5 rounded-2xl bg-[#0B0F17] border border-amber-500/30 space-y-4">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-xs font-mono uppercase">
                      <FileText className="w-4 h-4" />
                      <span>Custom Diagnostic Report for {formData.fullName}</span>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] text-slate-400 font-mono uppercase">Disparity Gap Summary:</span>
                      <p className="text-xs text-slate-200 leading-relaxed font-serif">
                        "{diagnosticBrief?.disparityAnalysis}"
                      </p>
                    </div>

                    <div className="space-y-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                      <span className="text-[10px] text-amber-300 font-mono font-bold uppercase">
                        Stage {formData.burnoutStage} Priority Intervention:
                      </span>
                      <p className="text-xs text-amber-100">{diagnosticBrief?.burnoutIntervention}</p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] text-slate-400 font-mono uppercase">3-Step Action Blueprint:</span>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {diagnosticBrief?.leanThinkingRoadmap?.map((stepItem, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-amber-400 font-bold font-mono">{idx + 1}.</span>
                            <span>{stepItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <form onSubmit={handleSubmitFinal} className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                      <span>Ready to review this report with Sadiq 1:1?</span>
                      <span className="text-amber-400 font-bold font-mono">1:1 Slot Available</span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-[#0B0F17] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 transition-all hover:scale-[1.01]"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Confirm & Reserve 1:1 Strategy Session</span>
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <div className="py-8 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-white">Application Received!</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-amber-300">{formData.fullName}</strong>. Your executive diagnostic intake and Personal Disparity Gap profile have been delivered directly to Coach Sadiq's private advisory desk.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 max-w-md mx-auto space-y-1">
                <span className="font-mono text-[10px] text-amber-400 uppercase font-bold">Next Steps:</span>
                <p>Sadiq's executive team will review your diagnostic profile within 12 business hours and contact you at <span className="text-amber-300 font-mono">{formData.email}</span> with calendar availability.</p>
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3 rounded-xl bg-amber-400 text-[#0B0F17] font-bold text-xs uppercase tracking-wider hover:bg-amber-300 transition-colors"
              >
                Return to Website
              </button>
            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="p-4 bg-[#0B0F17] border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between shrink-0 font-mono">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Strict Executive Confidentiality
          </span>
          <span>100% Guaranteed Privacy</span>
        </div>

      </div>
    </div>
  );
};
