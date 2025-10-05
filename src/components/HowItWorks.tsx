'use client'
import { Package, Truck, PhoneCall, ScrollText, Settings, Users } from "lucide-react";

// Helper component for the repeating icon box
interface IconBoxProps {
  label: string;
  icon: React.ElementType;
  position: "left" | "right";
  isTop: boolean;
}

const IconBox: React.FC<IconBoxProps> = ({ label, icon: Icon, position, isTop }) => (
  <div
    className={`flex items-center text-white space-x-3 w-64 ${
      position === "right" ? "justify-start" : "justify-end"
    } ${isTop ? "mt-4" : "mb-4"}`}
  >
    {position === "right" && (
      <>
        <div className="p-3 rounded-full bg-indigo-900 border-2 border-indigo-700">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="text-sm font-medium">{label}</span>
      </>
    )}
    {position === "left" && (
      <>
        <span className="text-sm font-medium">{label}</span>
        <div className="p-3 rounded-full bg-indigo-900 border-2 border-indigo-700">
          <Icon className="w-5 h-5 text-white" />
        </div>
      </>
    )}
  </div>
);

export function HowItWorks() {
  return (
    <div className="bg-[#120D1A] py-16">
      <div className="flex justify-center items-start">
        {/* Left Column (Items aligned right) */}
        <div className="flex flex-col items-end mr-4">
          <IconBox label="Delivery and Support" icon={Truck} position="left" isTop={true} />
          <IconBox label="Quality Assurance" icon={Package} position="left" isTop={false} />
          <IconBox label="Implement & Develop" icon={Settings} position="left" isTop={false} />
        </div>

        {/* Center Ring */}
        <div className="relative w-40 h-40 flex items-center justify-center">
          <div className="absolute w-full h-full border-2 border-indigo-700 rounded-full animate-spin-slow opacity-50" />
          <div className="relative z-10 text-center text-white">
            <p className="text-lg font-bold">How</p>
            <p className="text-2xl font-extrabold text-indigo-400">to Works?</p>
          </div>
        </div>

        {/* Right Column (Items aligned left) */}
        <div className="flex flex-col items-start ml-4">
          <IconBox label="Book a Call" icon={PhoneCall} position="right" isTop={true} />
          <IconBox label="Requirement Analysis" icon={ScrollText} position="right" isTop={false} />
          <IconBox label="Service Customization" icon={Users} position="right" isTop={false} />
        </div>
      </div>
    </div>
  );
}
