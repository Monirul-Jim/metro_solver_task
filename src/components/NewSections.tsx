'use client'
import {
  Clock,
  MessageSquare,
  ArrowRight,
  Play,
  Linkedin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Send,
  Calendar,
  ArrowLeft,
  ChevronDown,
  Check,
  Timer,
} from 'lucide-react';
import React, { useState } from 'react';

// --- Custom Styles for Shadows/Glows ---
// These styles are used to replicate the dark, glowing aesthetic.

const cardShadowStyle: React.CSSProperties = {
  // Simulates a dark purple/blue glow around the blog cards
  boxShadow: '0 0 20px rgba(75, 0, 130, 0.4), 0 4px 6px -1px rgba(0, 0, 0, 0.1)',
};

const contactFormBackgroundStyle: React.CSSProperties = {
  // Simulates the gradient background of the contact form section
  background: 'radial-gradient(ellipse at right bottom, rgba(75, 0, 130, 0.3) 0%, rgba(0, 0, 0, 1) 50%)',
};
const serviceOptions = [
    "Graphic Design",
    "Creative Writing Solution",
    "Multimedia & Video Editing",
    "Digital Marketing",
    "Web Development",
    "App Development"
];

// --- Custom Dropdown Component (Now controlled by HOVER) ---

interface CustomSelectProps {
    label: string;
    options: string[];
}
// --- Reusable Components ---
const CustomSelect: React.FC<CustomSelectProps> = ({ label, options }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(options[0]);
    let timeoutId: NodeJS.Timeout | null = null;
    const delay = 150; // Delay to prevent flicker on mouse out

    const handleSelect = (option: string) => {
        setSelected(option);
        setIsOpen(false);
    };
    
    // Handler to open the dropdown on mouse enter
    const handleMouseEnter = () => {
        if (timeoutId) clearTimeout(timeoutId);
        setIsOpen(true);
    };

    // Handler to close the dropdown after a slight delay on mouse leave
    const handleMouseLeave = () => {
        timeoutId = setTimeout(() => {
            setIsOpen(false);
        }, delay);
    };

    return (
        // Wrapper for both the input and the dropdown panel to serve as the hover target
        <div className="space-y-2 relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <label htmlFor="support" className="text-sm font-medium text-gray-400">{label}</label>
            
            {/* The visibly styled input field */}
            <div
                className="w-full px-4 py-3 bg-transparent border border-purple-800 rounded-lg text-white placeholder-gray-500 flex justify-between items-center cursor-pointer"
                // No onClick, just visual container for the selected value
            >
                <span>{selected}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
            </div>

            {/* Dropdown Panel */}
            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-full bg-[#1b122c] border border-purple-800 rounded-lg shadow-xl z-50">
                    {options.map((option, index) => (
                        <div
                            key={index}
                            className={`px-4 py-2 text-sm cursor-pointer hover:bg-purple-600/30 transition flex justify-between items-center ${selected === option ? 'text-purple-400 font-semibold' : 'text-gray-300'}`}
                            onClick={() => handleSelect(option)}
                        >
                            {option}
                            {/* Checkmark icon for the selected item, matching the screenshot */}
                            {selected === option && <Check className="w-4 h-4 text-purple-400" />}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

interface BlogCardProps {
  category: string;
  imagePath: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ category, imagePath }) => (
  <div 
    className="w-full max-w-sm p-4 rounded-xl bg-purple-950/40 border border-purple-900 transition-transform hover:scale-[1.02] duration-300"
    style={cardShadowStyle}
  >
    <div 
      className="h-32 w-full rounded-lg bg-cover bg-center mb-4 relative"
      style={{ backgroundImage: `url(${imagePath})` }} // Placeholder image path
    >
      <div className="absolute top-2 left-2 px-3 py-1 bg-black/60 text-xs font-semibold rounded-full text-purple-400 border border-purple-700/50">
        {category}
      </div>
    </div>
    
    <h3 className="text-lg font-bold text-white line-clamp-2">The Future of Metro Systems by Company</h3>
    
    <p className="text-xs text-gray-400 mt-1 line-clamp-3">
      Brief description of Metro Solver and the image is added here to help present that Metro Solver can make a customer's business.
    </p>

    <div className="flex items-center justify-between text-xs text-gray-500 mt-4 pt-4 border-t border-purple-900">
      <div className="flex items-center space-x-3">
        <div className="flex items-center">
          <Clock className="h-3 w-3 mr-1 text-purple-400" />
          <span>10m Read</span>
        </div>
        <div className="flex items-center">
          <MessageSquare className="h-3 w-3 mr-1 text-purple-400" />
          <span>25 Likes/3 Comments</span>
        </div>
      </div>
    </div>
    
    <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-gray-500">JOIN: Gwen Garrowshael</span>
        <ArrowRight className="h-4 w-4 text-purple-400"/>
    </div>
  </div>
);

const PodcastCard: React.FC = () => (
    <div className="relative w-full max-w-md mx-auto p-2">
        {/* Placeholder Image/Video */}
        <div 
            className="w-full h-60 rounded-xl bg-cover bg-center flex items-center justify-center shadow-lg"
            style={{ backgroundImage: 'url(https://plus.unsplash.com/premium_photo-1664195074951-fe91ec456eed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG9kY2FzdHxlbnwwfHwwfHx8MA%3D%3D)', backgroundSize: 'cover' }}
        >
            <div className="absolute inset-0 bg-black/30 rounded-xl" />
            <button className="p-3 bg-purple-600/70 hover:bg-purple-600 rounded-full transition-colors backdrop-blur-sm z-10">
                <Play className="h-6 w-6 fill-white text-white" />
            </button>
          <span className="absolute top-3 left-3 right-3 flex justify-between items-center text-xs text-whitepx-2 py-1 rounded-full">
  <span className="flex items-center gap-1">
    <Calendar className="h-3 w-3" />
    March 11,2025
  </span>
  <span className="flex items-center gap-1">
    <Timer className="h-3 w-3" />
    30 Minutes
  </span>
</span>

        </div>
        <p className="mt-4 text-lg font-semibold text-white">
            How Brands Can Prepare for Black Friday & Christmas
        </p>
        <p className="text-sm text-gray-400 mt-1">
            Brief description of Metro Solver and the image is added here to help present that Metro Solver can make a customer's business.
        </p>
    </div>
);

// --- Main New Sections Component ---

const NewSections: React.FC = () => {
  return (
    <div className="bg-black text-white font-sans">
        
        {/* 5. Success Stories, Case Studies & Blog Section */}
        <section className="py-16 md:py-24 bg-gray-950/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold text-white">
                    The Success Stories, Case Studies & Blog
                </h2>
                <p className="mt-2 text-sm text-gray-400 max-w-xl mx-auto">
                    Brief description of Metro Solver and the image is added here to help present that Metro Solver can make a customer's business.
                </p>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
                    <BlogCard category="Success Stories" imagePath="/blog-placeholder-1.jpg" />
                    <BlogCard category="Case Studies" imagePath="/blog-placeholder-2.jpg" />
                    <BlogCard category="Blog and News" imagePath="/blog-placeholder-3.jpg" />
                </div>

                <button className="mt-12 px-8 py-3 rounded-lg font-semibold text-purple-400 border-2 border-purple-700 hover:bg-purple-900/50 transition-colors">
                    View More
                </button>
            </div>
        </section>

        {/* 6. Podcast Section */}
     <section className="py-16 md:py-24 bg-black">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
      <div className="text-left flex flex-col gap-4 md:gap-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">
          Did You Hear about Our Podcast?
        </h2>
        <p className="mt-2 text-sm text-gray-400 max-w-xl">
          Brief description of Metro Solver and the image is added here to help present that Metro Solver can make a customer's business.
        </p>
      </div>
      {/* Navigation Arrows (optional on top) */}
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <PodcastCard />
      <PodcastCard />
    </div>

    {/* Centered Navigation Arrows */}
    <div className="mt-6 flex justify-center space-x-4">
      <button className="p-3 border border-purple-700/50 rounded-full text-purple-400 hover:bg-purple-900/50 transition">
        <ArrowLeft className="h-5 w-5" />
      </button>
      <button className="p-3 border border-purple-700/50 rounded-full text-purple-400 hover:bg-purple-900/50 transition">
        <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  </div>
</section>


        {/* 7. Contact/Still Have A Questions? Section */}
        <section className="py-16 md:py-24 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div 
                    className="grid grid-cols-1 lg:grid-cols-2 rounded-xl p-8 lg:p-12"
                    style={contactFormBackgroundStyle}
                >
                    {/* Left Column: Logo, Text, and Socials */}
                    <div className="flex flex-col justify-between p-4 lg:p-8">
                        <div>
                            {/* Logo Placeholder (Custom 'M' logo) */}
                            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-500/20 mb-4">
                                <span className="text-4xl text-purple-400 font-extrabold" style={{lineHeight: '0.8'}}>M</span>
                            </div>
                            <h3 className="text-3xl font-extrabold text-white mt-4">
                                Still Have <br/>A Questions?
                            </h3>
                        </div>
                        
                        {/* Social Icons */}
                        <div className="mt-8 flex space-x-4 text-gray-400">
                            <a href="#" className="hover:text-purple-400"><Linkedin className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-purple-400"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-purple-400"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-purple-400"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-purple-400"><Youtube className="h-5 w-5" /></a>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="p-4 lg:p-8">
                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Name Field */}
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-400">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        placeholder="Enter your name"
                                        className="w-full px-4 py-3 bg-transparent border border-purple-800 rounded-lg text-white placeholder-gray-500 focus:ring-purple-500 focus:border-purple-500"
                                    />
                                </div>
                                {/* Email Field */}
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-400">Email address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="Enter your email"
                                        className="w-full px-4 py-3 bg-transparent border border-purple-800 rounded-lg text-white placeholder-gray-500 focus:ring-purple-500 focus:border-purple-500"
                                    />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Phone Field */}
                                <div className="space-y-2">
                                    <label htmlFor="whatsapp" className="text-sm font-medium text-gray-400">Whatsapp/Phone</label>
                                    <input
                                        type="tel"
                                        id="whatsapp"
                                        placeholder="Enter your number..."
                                        className="w-full px-4 py-3 bg-transparent border border-purple-800 rounded-lg text-white placeholder-gray-500 focus:ring-purple-500 focus:border-purple-500"
                                    />
                                </div>
                                {/* Support Field (Dropdown/Text) */}
                                <div className="space-y-2">
                                   <CustomSelect 
                                    label="Which Are You Looking for Support?" 
                                    options={serviceOptions} 
                                />
                                </div>
                            </div>

                            {/* Message Field */}
                          <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-400">How Can We Help?</label>
                                <textarea
                                    id="message"
                                    placeholder="Message goes in here..."
                                    rows={4}
                                    className="w-full px-4 py-3 bg-transparent border border-purple-800 rounded-lg text-white placeholder-gray-500 focus:ring-1 focus:ring-purple-500 focus:border-purple-500 resize-none outline-none"
                                ></textarea>
                            </div>

                            {/* Send Message Button (Gradient) */}
                            <button
                                type="submit"
                                className="w-full flex items-center justify-center space-x-2 px-6 py-3 font-semibold rounded-lg text-white transition-all"
                                style={{ 
                                    background: 'linear-gradient(to right, #8b5cf6, #c084fc)', // Purple gradient
                                    boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)'
                                }}
                            >
                                <Send className="h-5 w-5" />
                                <span>Send Message</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
}

export default NewSections; 