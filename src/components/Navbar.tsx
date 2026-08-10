import React, { useState, useEffect } from "react";
import { Sparkles, Compass, Zap, PhoneCall, Bot, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenAIChat: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenAIChat,
  onNavigateSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "The Method", id: "lean-method" },
    { label: "Disparity Gap", id: "disparity-gap" },
    { label: "Burnout Loop", id: "burnout-loop" },
    { label: "NLP & Psychology", id: "nlp-toolkit" },
    { label: "Impact & Results", id: "case-studies" },
    { label: "Coaching Tiers", id: "coaching-tiers" },
  ];

  const handleLinkClick = (id: string) => {
    onNavigateSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0F17]/85 backdrop-blur-md border-b border-amber-500/15 py-3 shadow-2xl shadow-black/80"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleLinkClick("hero")}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-[1px] shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40 transition-all">
            <div className="w-full h-full bg-[#0B0F17] rounded-[11px] flex items-center justify-center font-serif text-amber-400 font-bold text-xl tracking-wider">
              S
            </div>
          </div>
          <div>
            <span className="block font-serif text-xl font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors">
              SADIQ
            </span>
            <span className="block text-[10px] tracking-widest text-amber-400/80 uppercase font-mono">
              Lean Thinking Method
            </span>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className="text-xs font-medium tracking-wide text-slate-300 hover:text-amber-400 transition-colors uppercase font-sans"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenAIChat}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wide transition-all duration-200 hover:scale-105"
          >
            <Bot className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Sadiq AI Advisor</span>
          </button>

          <button
            onClick={onOpenBooking}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#0B0F17] text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-200 hover:scale-[1.02]"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Book Strategy Call</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0D121F]/95 backdrop-blur-xl border-b border-amber-500/20 px-6 py-6 space-y-4 shadow-2xl">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className="text-left text-sm font-medium text-slate-200 hover:text-amber-400 py-1 transition-colors uppercase tracking-wider"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            <button
              onClick={() => {
                onOpenAIChat();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold"
            >
              <Bot className="w-4 h-4 text-amber-400" />
              <span>Consult Sadiq AI Assistant</span>
            </button>

            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-amber-400 text-[#0B0F17] text-xs font-bold uppercase tracking-wider"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Strategy Session</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
