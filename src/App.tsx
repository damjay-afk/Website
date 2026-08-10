import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { DisparityGapCalculator } from "./components/DisparityGapCalculator";
import { BurnoutLoopDiagnostic } from "./components/BurnoutLoopDiagnostic";
import { LeanMethodPillars } from "./components/LeanMethodPillars";
import { NLPStrategyToolkit } from "./components/NLPStrategyToolkit";
import { CaseStudiesAndImpact } from "./components/CaseStudiesAndImpact";
import { CoachingPrograms } from "./components/CoachingPrograms";
import { AICoachAssistant } from "./components/AICoachAssistant";
import { ExecutiveBookingModal } from "./components/ExecutiveBookingModal";
import { Footer } from "./components/Footer";

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);

  // Preselected states passed to booking modal
  const [preselectedScores, setPreselectedScores] = useState<
    { clarity: number; direction: number; strategy: number; action: number } | undefined
  >(undefined);
  const [preselectedStage, setPreselectedStage] = useState<number | undefined>(undefined);
  const [preselectedProgram, setPreselectedProgram] = useState<string | undefined>(undefined);

  const handleOpenBooking = () => {
    setBookingModalOpen(true);
  };

  const handleBookWithScores = (scores: {
    clarity: number;
    direction: number;
    strategy: number;
    action: number;
  }) => {
    setPreselectedScores(scores);
    setBookingModalOpen(true);
  };

  const handleSelectStageForBooking = (stageId: number) => {
    setPreselectedStage(stageId);
    setBookingModalOpen(true);
  };

  const handleOpenBookingWithProgram = (programId: string) => {
    setPreselectedProgram(programId);
    setBookingModalOpen(true);
  };

  const handleNavigateSection = (sectionId: string) => {
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 font-sans selection:bg-amber-400 selection:text-[#0B0F17]">
      {/* Navigation Bar */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenAIChat={() => setAiChatOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      {/* Hero Section */}
      <main>
        <Hero
          onOpenBooking={handleOpenBooking}
          onOpenCalculator={() => handleNavigateSection("disparity-gap")}
          onOpenAIChat={() => setAiChatOpen(true)}
        />

        {/* 4 Pillars of Lean Thinking */}
        <LeanMethodPillars onOpenBooking={handleOpenBooking} />

        {/* Personal Disparity Gap Calculator */}
        <DisparityGapCalculator onBookWithScores={handleBookWithScores} />

        {/* Burnout-Stagnation Loop Diagnostic */}
        <BurnoutLoopDiagnostic onSelectStageForBooking={handleSelectStageForBooking} />

        {/* Psychology & NLP Strategy Reframing Toolkit */}
        <NLPStrategyToolkit />

        {/* Impact, Case Studies & FAQs */}
        <CaseStudiesAndImpact onOpenBooking={handleOpenBooking} />

        {/* Coaching Programs & Advisory Tiers */}
        <CoachingPrograms onOpenBookingWithProgram={handleOpenBookingWithProgram} />
      </main>

      {/* Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenBooking={handleOpenBooking}
        onOpenAIChat={() => setAiChatOpen(true)}
      />

      {/* Floating AI Advisor Widget Trigger */}
      <button
        onClick={() => setAiChatOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 text-[#0B0F17] font-bold shadow-2xl shadow-amber-500/30 flex items-center gap-2 hover:scale-105 transition-all group"
      >
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span className="text-xs uppercase tracking-wider font-mono">Ask Sadiq AI</span>
      </button>

      {/* AI Advisory Chat Assistant Modal */}
      <AICoachAssistant
        isOpen={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
        onOpenBooking={handleOpenBooking}
      />

      {/* Executive Booking & Diagnostic Intake Modal */}
      <ExecutiveBookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preselectedScores={preselectedScores}
        preselectedStage={preselectedStage}
        preselectedProgram={preselectedProgram}
      />
    </div>
  );
}
