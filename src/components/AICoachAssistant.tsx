import React, { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Sparkles, User, RefreshCw, AlertCircle, ArrowUpRight } from "lucide-react";
import { ChatMessage } from "../types";

interface AICoachAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const AICoachAssistant: React.FC<AICoachAssistantProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      role: "model",
      text: "Welcome. I am Coach Sadiq's AI Executive Advisor. How can I assist you today with the Lean Thinking Method, bridging your Personal Disparity Gap, or overcoming burnout?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const starterPrompts = [
    "How do I bridge my Personal Disparity Gap?",
    "Explain Coach Sadiq's 4-Stage Burnout Loop.",
    "What are the 4 Pillars of the Lean Thinking Method?",
    "How does Sadiq integrate NLP into executive coaching?",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const historyPayload = messages.slice(-6).map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history: historyPayload,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Server error response");
      }

      const botMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: "model",
        text: data.text || "I could not generate a response.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error("Chat Error:", err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "model",
        text: "I experienced a temporary connection delay. Please try asking your question again or book a direct 1:1 strategy call with Coach Sadiq.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-[#0B0F17] h-full border-l border-amber-500/30 flex flex-col justify-between shadow-2xl relative">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#0D121F] border-b border-amber-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 p-[1.5px] shrink-0 shadow-lg shadow-amber-500/20">
              <div className="w-full h-full bg-[#0B0F17] rounded-[10px] overflow-hidden">
                <img
                  src="/src/assets/images/sadiq_headshot_portrait_1786398173565.jpg"
                  alt="Coach Sadiq Headshot"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0D121F] animate-pulse" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
                <span>Sadiq AI Executive Advisor</span>
              </h3>
              <p className="text-[11px] text-amber-400/80 font-mono">
                Powered by Gemini 3.6 Flash & Sadiq's Methodology
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "model" && (
                <div className="w-8 h-8 rounded-lg overflow-hidden border border-amber-500/40 shrink-0 mt-1 shadow-md">
                  <img
                    src="/src/assets/images/sadiq_headshot_portrait_1786398173565.jpg"
                    alt="Sadiq Avatar"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                  msg.role === "user"
                    ? "bg-amber-500/20 border border-amber-500/30 text-amber-100 rounded-tr-none"
                    : "bg-[#0D121F] border border-slate-800 text-slate-200 rounded-tl-none"
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>
                <span className="block text-[9px] text-slate-500 mt-2 text-right font-mono">
                  {msg.timestamp}
                </span>
              </div>

              {msg.role === "user" && (
                <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 mt-1 text-slate-300">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-amber-400 animate-spin" />
              </div>
              <div className="p-4 rounded-2xl bg-[#0D121F] border border-slate-800 text-xs text-amber-300 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
                <span>Formulating Sadiq's Lean Advisory...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Starter Prompts & Input Area */}
        <div className="p-4 bg-[#0D121F] border-t border-slate-800 space-y-3">
          
          {/* Starter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {starterPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-amber-300 hover:border-amber-500/40 whitespace-nowrap transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Sadiq AI about career bottlenecks or decision frameworks..."
              className="flex-1 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B0F17] disabled:opacity-50 transition-colors font-bold"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Book Call Secondary Trigger */}
          <div className="pt-2 flex items-center justify-between text-[11px]">
            <span className="text-slate-400 font-mono">Need 1:1 tailored strategy?</span>
            <button
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              className="text-amber-400 font-bold hover:underline flex items-center gap-1"
            >
              <span>Book Call with Sadiq</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
