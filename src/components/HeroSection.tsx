"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Paperclip,
  Send,
  ChevronDown,
  Minimize,
  X,
} from "lucide-react";
import image from '../../assests/Comp 1_4.gif'
// --- [ 1. Chatbot Modal Component ] ---
const ChatbotModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  // Placeholder for profile image for Customer Support
  const profilePic = "/support-avatar.jpg";

  // Placeholder data for chat messages
  const messages = [
    {
      sender: "System",
      text: "Welcome our Agency.",
      time: "2:30 PM",
      status: "Seen",
      isSupport: true,
    },
    {
      sender: "User",
      text: "Hello",
      time: "2:25 PM",
      status: "Seen",
      isSupport: false,
    },
    {
      sender: "System",
      text: "Welcome our Agency.",
      time: "2:30 PM",
      status: "Seen",
      isSupport: true,
    },
    { sender: "User", text: "Hello", time: "Delivery", isSupport: false },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.9, x: 20 }}
      transition={{ duration: 0.3 }}
      // Styles for the iPhone-like chat window
      className="fixed bottom-20 right-6 z-50 w-80 h-[500px] bg-[#000000] rounded-[30px] shadow-2xl overflow-hidden border border-white/5"
    >
      {/* Header (Top Bar with iPhone time/signal) */}
      <div className="bg-[#0b0216] text-white pt-2 px-6 flex justify-between items-center text-xs font-semibold">
        <span>9:41</span>
        <div className="flex space-x-1">
          {/* Placeholder for signal/battery icons */}
          <div className="w-2 h-2 bg-white rounded-full"></div>
          <div className="w-2 h-2 bg-white rounded-full opacity-50"></div>
          <div className="w-2 h-2 bg-white rounded-full opacity-20"></div>
          <span className="ml-1">📶</span>
          <span className="ml-1">🔋</span>
        </div>
      </div>

      {/* Chat Title Bar */}
      <div className="bg-[#0b0216] border-b border-white/10 p-3 flex items-center justify-between text-white">
        <div className="flex items-center space-x-2">
          <Bot className="w-5 h-5 text-purple-400" />
          <span className="font-semibold">Chat with AI!</span>
        </div>
        <div className="flex space-x-3">
          <Minimize className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition" />
          <X
            className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition"
            onClick={onClose}
          />
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="p-4 space-y-3 h-[360px] overflow-y-auto custom-scrollbar">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex flex-col max-w-[85%] ${
              msg.isSupport ? "items-start" : "items-end ml-auto"
            }`}
          >
            {/* Message Sender/Time Header */}
            <div className="flex items-center space-x-2 mb-1 text-xs text-gray-400">
              {msg.isSupport && (
                <span className="font-medium text-purple-400">
                  Customer Support
                </span>
              )}
              <span>{msg.time}</span>
              {!msg.isSupport && (
                <ChevronDown className="w-3 h-3 text-gray-400 rotate-90" />
              )}
            </div>

            {/* Message Bubble */}
            <div
              className={`p-3 rounded-xl max-w-full text-sm shadow-md ${
                msg.isSupport
                  ? "rounded-tl-none bg-[#1b122c] border border-purple-500/20"
                  : "rounded-tr-none bg-[#2a2a3a] border border-white/10"
              }`}
            >
              {msg.text}
            </div>

            {/* Status (Only for User messages) */}
            {!msg.isSupport && (
              <span className="mt-1 text-xs text-gray-500">{msg.status}</span>
            )}
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div className="absolute bottom-0 w-full p-3 bg-[#0b0216] border-t border-white/10 flex items-center space-x-2">
        <Paperclip className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition" />
        <input
          type="text"
          placeholder="Write here..."
          className="flex-grow bg-transparent border-none focus:outline-none text-white placeholder-gray-500 text-sm"
        />
        <button className="p-2 bg-purple-600 rounded-full hover:bg-purple-700 transition">
          <Send className="w-4 h-4 text-white" />
        </button>
      </div>
    </motion.div>
  );
};

// --- [ 2. HeroSection Component with State ] ---

import { useEffect, useRef } from "react";
export default function HeroSection() {
  const [isChatOpen, setIsChatOpen] = useState(false);

const brands = ["luminus", "brembo", "motorola", "luminus", "brembo"];
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  // Auto-scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      if (!containerRef.current) return;
      const scrollWidth = containerRef.current.scrollWidth / 2; // Loop after half
      setOffset((prev) => (prev + 2 >= scrollWidth ? 0 : prev + 2));
    }, 30); // speed

    return () => clearInterval(interval);
  }, []);
  // Helper component for the Fixed Chatbot Icon
  const FixedChatbotIcon = () => (
    <div
      className="fixed bottom-6 right-6 z-50"
      onClick={() => setIsChatOpen(true)} // Toggle modal on click
    >
      <div className="w-14 h-14 rounded-full bg-purple-600 flex items-center justify-center cursor-pointer shadow-xl transition-transform duration-300 hover:scale-105">
        {/* Use MessageSquare icon to match the chatbot visual more closely */}
        <Bot className="w-7 h-7 text-white" />
      </div>
    </div>
  );

  return (
    <section className="relative w-full min-h-[90vh] bg-[#0b0216] flex items-center justify-center overflow-hidden text-white px-8 md:px-20">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0631] via-[#0b0216] to-[#0b0216] opacity-90" />
      <div className="absolute -top-40 -left-40 w-[400px] h-[400px] bg-purple-600/30 blur-[180px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-700/20 blur-[200px] rounded-full" />

      <div className="relative z-10 grid md:grid-cols-2 items-center gap-10">
        {/* Left Content */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Expert to <br /> Digitalise Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              Growth
            </span>
          </h1>
          <p className="text-gray-300 max-w-md">
            We are constantly growing or learning and improving. Enter your the
            personal real estate sanctf uary, where finding the ideal home is.
          </p>

          <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-lg px-8 py-6 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:scale-105 transition-all duration-300">
            ✨ Explore Now
          </Button>
        </div>

   <div className="flex items-center justify-center relative">
          <img src={image.src} alt="Hero Image" className="w-full max-w-md rounded-xl shadow-lg" />
        </div>
      </div>
      {/* Brand Logos */}
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-4xl z-10 px-4">
 <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-4xl z-10 px-4">
 <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-4xl z-10 overflow-hidden">
      <div
        ref={containerRef}
        className="flex gap-4 sm:gap-6"
        style={{ transform: `translateX(-${offset}px)` }}
      >
        {/* Duplicate brands to create infinite loop */}
        {[...brands, ...brands].map((brand, i) => (
          <div
            key={i}
            className="flex-none w-32 sm:w-36 md:w-40 px-4 py-3 bg-[#1b0e2f] rounded-xl flex items-center justify-center shadow-md hover:shadow-purple-500/20 transition-all"
          >
            <span className="text-sm sm:text-base md:text-lg font-bold capitalize text-white opacity-70 text-center">
              <span className="text-purple-500">O</span>
              {brand}
            </span>
          </div>
        ))}
      </div>
    </div>
</div>

</div>


      {/* Bottom Banner */}
      <div className="absolute bottom-0 left-10 bg-[#0f0a1f] border border-[#241a3d] px-6 py-3 rounded-xl flex items-center gap-4 text-white/80">
        <span className="font-medium">Get My 15% OFF</span>
        <button className="text-gray-400 hover:text-white">✕</button>
      </div>

      {/* 3. Fixed Chatbot Icon (To open the modal) */}
      <FixedChatbotIcon />

      {/* 4. Chatbot Modal (Conditional Rendering with Framer Motion) */}
      <AnimatePresence>
        {isChatOpen && <ChatbotModal onClose={() => setIsChatOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
