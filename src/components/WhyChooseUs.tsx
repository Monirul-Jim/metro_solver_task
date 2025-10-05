'use client'
import React, { useState } from 'react';
import { Sparkles } from 'lucide-react'; 

// --- Custom Styles for Bubble Shadows/Glows ---
const DARK_BG = '#0b021c'; 
const PURPLE_ACCENT = '#7c3aed'; 

const featureBubbleStyle: React.CSSProperties = {
  boxShadow: '0 0 15px rgba(138, 43, 226, 0.4)', 
  background: 'linear-gradient(90deg, #1B142D 0%, #120D1A 100%)', 
};

const featureBubbleGradientStyle: React.CSSProperties = {
  background: 'linear-gradient(90deg, #7c3aed 0%, #a78bfa 100%)', 
  boxShadow: '0 0 20px rgba(124, 58, 237, 0.6)', 
};

// --- Reusable Feature Bubble Component ---

interface FeatureBubbleProps {
  text: string;
  top: string;
  right: string;
  rotate: string;
  isGradient?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const FeatureBubble: React.FC<FeatureBubbleProps> = ({ text, top, right, rotate, isGradient, onMouseEnter, onMouseLeave }) => (
  <div 
    className="absolute px-8 py-3 rounded-full text-lg font-semibold text-white whitespace-nowrap cursor-pointer transition-transform duration-300 hover:scale-[1.05]"
    style={{
      ...featureBubbleStyle, 
      ...(isGradient && featureBubbleGradientStyle), 
      top, right,
      transform: `rotate(${rotate})`,
      zIndex: isGradient ? 30 : 20, 
    }}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
  >
    {text}
  </div>
);


// --- Main Why Choose Us Section Component ---

const WhyChooseUsSection: React.FC = () => {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const delay = 100; // Delay for mouse out

  const handleMouseEnter = () => setIsTooltipVisible(true);
  
  const handleMouseLeave = () => {
    setTimeout(() => {
      setIsTooltipVisible(false);
    }, delay);
  };
  
  return (
    <section className="relative py-24 md:py-36 min-h-[700px] overflow-hidden" style={{ background: DARK_BG }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text Content and Button */}
        <div className="lg:pr-12 relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Why You <br/>Choose Metro <br/>Solver?
          </h2>
          <p className="mt-6 text-base text-gray-400 max-w-md">
            We are constantly growing or learning and improving. Enter your personal real estate sanctuary, where finding the ideal home is effortless and comfortable with our assistance.
          </p>
          <button 
            className="mt-8 flex items-center space-x-2 px-8 py-4 rounded-lg font-semibold text-white transition-all hover:shadow-lg"
            style={{
              background: 'linear-gradient(to right, #a78bfa, #8b5cf6)', 
              boxShadow: '0 6px 20px rgba(139, 92, 246, 0.4)'
            }}
          >
            <Sparkles className="h-5 w-5 fill-white text-white" />
            <span>Book Now</span>
          </button>
        </div>

        {/* Right Column: Feature Bubbles (Absolutely positioned) */}
        <div className="relative w-full h-full min-h-[500px] hidden lg:block">
          
          {/* Bubble 1: Cancel Anytime */}
          <FeatureBubble text="Cancel Anytime" top="10%" right="5%" rotate="-10deg" />
          
          {/* Bubble 2: 24/7 Customer Service (The Hover Target) */}
          <FeatureBubble 
            text="24/7 Customer Service" 
            top="30%" 
            right="0%" 
            rotate="5deg" 
            isGradient={true}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
          
          {/* Bubble 3: Refers & Earn (RE-ADDED) */}
          <FeatureBubble text="Refers & Earn" top="60%" right="15%" rotate="-8deg" />

          {/* Bubble 4: Money Back Guarantee */}
          <FeatureBubble text="Money Back Guarantee" top="85%" right="5%" rotate="12deg" />

          {/* Descriptive Text Box (The Element that shows on hover) */}
          <div 
            className={`absolute w-96 p-6 rounded-xl text-sm transition-all duration-300 ease-in-out lg:max-w-md ${
              isTooltipVisible ? 'opacity-100 translate-y-0 z-40' : 'opacity-0 translate-y-4 pointer-events-none z-40'
            }`}
            style={{
              top: '55%', 
              right: '20%', 
              backgroundColor: '#1b122c', 
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.5)',
              border: `1px solid ${PURPLE_ACCENT}50`,
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <p className="text-gray-300">
              Metro Solver offers round-the-clock customer service, ensuring that clients receive support whenever they need it. This level of availability is crucial for addressing urgent issues and maintaining client satisfaction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;