"use client";

import {
  Star,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Unlock,
  Users,
} from "lucide-react";
import React from "react";

// --- Custom Styles for Shadows/Glows ---

const mapBackgroundStyle: React.CSSProperties = {
  // Simulates the dark, glowing map background
  background:
    "radial-gradient(ellipse at center, rgba(30, 0, 60, 0.5) 0%, rgba(0, 0, 0, 1) 70%)",
  boxShadow: "0 0 30px rgba(128, 0, 128, 0.6)",
};

// --- Reusable Components ---

const AccordionItem: React.FC<{
  question: string;
  answer: string;
  open: boolean;
}> = ({ question, answer, open }) => (
  <div className="border-b border-purple-900/50">
    <button className="flex justify-between items-center w-full py-4 text-left">
      <span className="text-white font-medium text-lg">{question}</span>
      <ChevronDown
        className={`h-5 w-5 text-purple-400 transition-transform ${
          open ? "rotate-180" : ""
        }`}
      />
    </button>
    <div
      className={`overflow-hidden transition-all duration-500 ease-in-out ${
        open ? "max-h-40 py-2" : "max-h-0"
      }`}
    >
      <p className="text-gray-400 text-sm pb-4">{answer}</p>
    </div>
  </div>
);

const PolicyLink: React.FC<{
  label: string;
  featured?: boolean;
  icon?: any;
}> = ({ label, featured, icon: Icon }) => (
  <a
    href="#"
    className="flex items-center space-x-2 py-1 text-gray-400 hover:text-white transition-colors"
  >
    {featured ? (
      <Star className="h-4 w-4 text-amber-400" />
    ) : Icon ? (
      <Icon className="h-4 w-4 text-purple-400" />
    ) : (
      <span className="h-2 w-2 rounded-full border border-purple-500 flex-shrink-0" />
    )}
    <span className="text-sm">{label}</span>
  </a>
);

// --- Main Final Sections Component ---

const FinalSections: React.FC = () => {
  const faqs = [
    {
      question: "What services do you offer in digital marketing?",
      answer:
        "We provide SEO, social media management, email marketing, content marketing, PPC campaigns, and more.",
      open: true,
    },
    {
      question: "How can digital marketing help my business?",
      answer:
        "Digital marketing boosts brand visibility, drives targeted traffic, increases conversions, and provides measurable ROI.",
      open: false,
    },
    {
      question: "How do you measure campaign success?",
      answer:
        "We track key performance indicators (KPIs) like conversion rates, cost per acquisition (CPA), return on ad spend (ROAS), and website traffic, providing detailed monthly reports.",
      open: false,
    },
    {
      question: "Do you offer local SEO?",
      answer:
        "Yes, we specialize in local SEO, including Google My Business optimization, local citation building, and localized content strategies.",
      open: false,
    },
  ];

  return (
    <div className="bg-black text-white font-sans">
      {/* 8. FAQ/Accordion Section */}
      <section className="py-16 md:py-24 bg-gray-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Questions/Categories */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Got Questions? <br />
              We've got Answers
            </h2>

            <div className="mt-8 space-y-3 bg-purple-950/50 p-6 rounded-xl border border-purple-900 shadow-xl">
              <PolicyLink label="Digital Marketing" featured={true} />
              <PolicyLink label="Web & Software Development" />
              <PolicyLink label="Graphic Design & Logo" />
              <PolicyLink label="Multimedia & Video Editing" />
              <PolicyLink label="Creative Writing Solutions" />
              <PolicyLink label="E-Commerce Solutions" />
              <PolicyLink
                label="Refund, Earn & Cancel Policies"
                icon={Unlock}
              />
              <PolicyLink label="Getting Started & General Info" icon={Users} />
              <PolicyLink label="General Policies & Customer Support" />
            </div>
          </div>

          {/* Right Column: Accordions */}
          <div className="pt-10 lg:pt-0">
            {faqs.map((faq, index) => (
              // Note: In a real app, you'd use index to manage state for each accordion item
              <AccordionItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                // Only the first item is open in the image
                open={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Map/Contact Information Section */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative w-full h-96 rounded-xl overflow-hidden"
            style={mapBackgroundStyle}
          >
            {/* Placeholder for the Map Image - Using a dark, stylized map background */}
            <img
              src="/dark-world-map-placeholder.png"
              alt="World Map with location markers"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
              style={{ filter: "grayscale(100%) brightness(50%)" }} // Stylized dark map effect
            />

            {/* Placeholder Map Markers (Small yellow dots) */}
            <div className="absolute top-[40%] left-[20%] w-3 h-3 bg-amber-400 rounded-full shadow-lg shadow-amber-400/50" />
            <div className="absolute top-[30%] left-[45%] w-3 h-3 bg-amber-400 rounded-full shadow-lg shadow-amber-400/50" />
            <div className="absolute top-[65%] left-[80%] w-3 h-3 bg-amber-400 rounded-full shadow-lg shadow-amber-400/50" />

            {/* Contact Info Card */}
            <div className="absolute top-1/2 left-1/2 lg:left-[55%] -translate-x-1/2 -translate-y-1/2 w-80 p-6 rounded-xl bg-purple-900/80 backdrop-blur-sm border border-purple-800 shadow-2xl">
              <p className="text-xs font-semibold text-purple-400 mb-3">
                #1 Metro solver
              </p>

              <div className="flex flex-col space-y-2 text-sm text-gray-300">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span>
                    Head office: Metro Solver Limited Grantham Road, London E12
                    5LX, United Kingdom
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-purple-400 flex-shrink-0" />
                  <span>+447956-455446</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-purple-400 flex-shrink-0" />
                  <span>+447464850205</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-purple-400 flex-shrink-0" />
                  <span>02064844</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FinalSections;
