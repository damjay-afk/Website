import React, { useState } from "react";
import { ArrowRight, Sparkles, Target, Zap, ShieldCheck, CheckCircle2, Award, Eye, UserCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SADIQ_BIO } from "../data/coachingData";

interface HeroProps {
  onOpenBooking: () => void;
  onOpenCalculator: () => void;
  onOpenAIChat: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onOpenCalculator,
  onOpenAIChat,
}) => {
  const [activeImage, setActiveImage] = useState<"headshot" | "portrait">("headshot");
  const [isZoomed, setIsZoomed] = useState(false);

  const images = {
    headshot: "/src/assets/images/sadiq_headshot_portrait_1786398173565.jpg",
    portrait: "/src/assets/images/sadiq_portrait_1786396391510.jpg",
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background radial glows & sleek abstract lines */}
      <motion.div 
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-amber-500/20 via-amber-600/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" 
      />
      
      <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-amber-400/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Value Proposition */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Executive Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-lg shadow-amber-500/5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
              <span>Executive Advisory by Coach Sadiq</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
              >
                Bridge Your <br />
                <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                  Personal Disparity Gap
                </span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="text-slate-300 text-lg sm:text-xl font-light leading-relaxed max-w-2xl"
              >
                The <span className="text-amber-300 font-medium">Lean Thinking Method™</span> empowers ambitious executives and founders to eliminate cognitive noise, exit the <span className="text-amber-300 font-medium">Burnout–Stagnation Loop</span>, and engineer exponential career growth.
              </motion.p>
            </div>

            {/* Core Pillars Bullet Grid with Motion */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1, delayChildren: 0.5 },
                },
              }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
            >
              {[
                { label: "Clarity", desc: "Strip Noise" },
                { label: "Direction", desc: "Map Trajectory" },
                { label: "Strategy", desc: "NLP Systems" },
                { label: "Action", desc: "Low Friction" },
              ].map((pillar, idx) => (
                <motion.div
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ scale: 1.04, translateY: -2 }}
                  className="p-3 rounded-xl bg-slate-900/80 border border-amber-500/20 backdrop-blur-sm hover:border-amber-400/50 transition-all shadow-md"
                >
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs uppercase tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                    <span>{pillar.label}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 font-mono">{pillar.desc}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Action CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenCalculator}
                className="flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#0B0F17] font-bold text-sm tracking-wide shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all"
              >
                <Target className="w-4 h-4" />
                <span>Calculate Disparity Gap</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenBooking}
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-amber-500/30 text-slate-200 font-semibold text-sm tracking-wide transition-all"
              >
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Apply for 1:1 Executive Coaching</span>
              </motion.button>
            </motion.div>

            {/* Trust Credentials */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="pt-4 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-left"
            >
              <div>
                <div className="font-serif text-2xl font-bold text-amber-400">$45M+</div>
                <div className="text-xs text-slate-400 font-mono">Value Created</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-amber-400">350+</div>
                <div className="text-xs text-slate-400 font-mono">Leaders Coached</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-amber-400">94%</div>
                <div className="text-xs text-slate-400 font-mono">Retention Rate</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Coach Sadiq Headshot & Interactive Motion Frame */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glowing Pulsing Motion Ring */}
              <motion.div 
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(245, 158, 11, 0.15)",
                    "0 0 45px rgba(245, 158, 11, 0.35)",
                    "0 0 20px rgba(245, 158, 11, 0.15)",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative rounded-2xl p-1 bg-gradient-to-b from-amber-500/50 via-amber-500/20 to-slate-800 shadow-2xl"
              >
                <div className="relative rounded-[14px] bg-[#0B0F17] overflow-hidden group">
                  
                  {/* Headshot Image Container with Motion */}
                  <div className="relative overflow-hidden cursor-pointer" onClick={() => setIsZoomed(!isZoomed)}>
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeImage}
                        src={images[activeImage]}
                        alt="Coach Sadiq — Official Headshot Portrait"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ 
                          opacity: 1, 
                          scale: isZoomed ? 1.15 : 1.0,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="w-full h-[480px] sm:h-[530px] object-cover object-top filter brightness-95 contrast-105"
                        referrerPolicy="no-referrer"
                      />
                    </AnimatePresence>

                    {/* Gradient Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/20 to-transparent pointer-events-none" />

                    {/* Headshot Toggle Bar */}
                    <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/80 border border-amber-500/30 backdrop-blur-md">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImage("headshot");
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                          activeImage === "headshot"
                            ? "bg-amber-400 text-[#0B0F17] shadow-sm"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        Official Headshot
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImage("portrait");
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                          activeImage === "portrait"
                            ? "bg-amber-400 text-[#0B0F17] shadow-sm"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        Action Studio
                      </button>
                    </div>

                    {/* Verified Official Badge */}
                    <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 backdrop-blur-md text-amber-300 text-[11px] font-bold font-mono shadow-lg">
                      <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                      <span>Verified Headshot</span>
                    </div>
                  </div>

                  {/* Floating Motion Quote Box */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0D121F]/90 backdrop-blur-md border border-amber-500/30 text-left shadow-2xl"
                  >
                    <p className="text-xs text-slate-200 italic font-serif leading-relaxed">
                      "{SADIQ_BIO.quote}"
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div>
                        <span className="block text-xs font-bold text-amber-300 flex items-center gap-1">
                          <span>Coach Sadiq</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        </span>
                        <span className="block text-[10px] text-slate-400 font-mono">Creator, Lean Thinking Method</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onOpenAIChat}
                        className="px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[11px] font-semibold flex items-center gap-1.5 hover:bg-amber-500/30 transition-colors shadow-md"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
                        <span>Consult AI Sadiq</span>
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Floating Pill Badges with Motion */}
              <motion.div 
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-5 -left-4 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-amber-500/30 backdrop-blur-md text-slate-200 text-xs shadow-xl z-30"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="font-medium text-slate-200">Psychology & NLP Integrated</span>
              </motion.div>

              <motion.div 
                animate={{
                  y: [0, 6, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-5 -right-4 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-amber-500/30 backdrop-blur-md text-slate-200 text-xs shadow-xl z-30"
              >
                <Award className="w-4 h-4 text-amber-400" />
                <span className="font-medium text-slate-200">Lean Thinking Founder</span>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

