"use client";
import React, { useState } from "react";
import {
  ShoppingCart,
  ChevronDown,
  User,
  Users,
  CreditCard,
  LogOut,
  X,
} from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Lottie from "lottie-react";
import animationData from "../../assests/Lottie Files/Logo.json";
// --- [ BEGIN ProfileDropdown Component (for a runnable example) ] ---
const ProfileDropdown: React.FC = () => {
  const MenuItem: React.FC<{
    icon: React.ElementType;
    label: string;
    badge?: string;
  }> = ({ icon: Icon, label, badge }) => (
    <div className="flex items-center space-x-3 p-3 rounded-lg text-sm text-gray-300 hover:bg-white/5 cursor-pointer transition-colors">
      <Icon className="w-5 h-5 text-purple-400" />
      <span className="flex-1">{label}</span>
      {badge && (
        <span className="bg-red-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </div>
  );
  return (
    <div className="absolute top-full  right-0 mt-4 w-72 bg-[#1b122c] rounded-xl shadow-2xl border border-white/10 z-50 transform origin-top-right">
      {/* Top Profile Info */}
      <div className="p-6 border-b border-white/10 flex flex-col items-center">
        <Image
          src="/avatar.jpg"
          alt="Albert Flores Avatar"
          width={64}
          height={64}
          className="w-16 h-16 rounded-full object-cover border-4 border-purple-500/50"
        />
        <p className="text-lg font-semibold text-white mt-3">Albert Flores</p>
        <p className="text-xs text-gray-400">baker@example.com</p>

        {/* Website / Dashboard Buttons */}
        <div className="flex space-x-2 mt-4 text-xs font-medium">
          <button className="px-3 py-1.5 rounded-full bg-purple-600/30 text-purple-300 border border-purple-600 hover:bg-purple-600/50 transition">
            Website
          </button>
          <button className="px-3 py-1.5 rounded-full bg-white/10 text-gray-300 hover:bg-white/20 transition">
            Dashboard
          </button>
        </div>
      </div>

      {/* Menu Items */}
      <div className="p-4 space-y-1">
        <MenuItem icon={User} label="User Profile" />
        <MenuItem icon={Users} label="Referrals" />
        <MenuItem icon={CreditCard} label="Rewards" badge="450 Tokens" />
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <MenuItem icon={LogOut} label="Logout" />
      </div>
    </div>
  );
};
// --- [ END ProfileDropdown Component ] ---
interface MenuItemType {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export default function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  let timeoutId: NodeJS.Timeout | null = null;
  const delay = 150;

  const handleMouseEnter = () => {
    if (timeoutId) clearTimeout(timeoutId);
    setIsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutId = setTimeout(() => {
      setIsDropdownOpen(false);
    }, delay);
  };
  const pathname = usePathname();

  // Placeholder path for the avatar image
  const avatarPath = "/placeholder-avatar.jpg";

  // Placeholders for menu links
  const menuItems: MenuItemType[] = [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about" },
    { label: "Services", href: "/services", hasDropdown: true },
    { label: "White label", href: "/white-label" },
    { label: "Contact us", href: "/contact" },
  ];


  return (
    <header className="fixed w-full top-[40px]  z-40 text-white">
      <div className="w-full bg-[#0b021c]/95 backdrop-blur-sm border-b border-purple-900/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 py-3">
          {/* Logo (Abstract M shapes) */}
          {/* Using a placeholder SVG or styled div to replicate the logo geometry */}
          <div className="w-12 h-12 flex items-center justify-center">
           <Lottie animationData={animationData} loop={true} />
          </div>

          {/* Navigation Menu (Hidden on mobile) */}
          <nav className="hidden md:flex items-center bg-[#140922] rounded-full px-2 py-1 text-sm border border-[#2b1f3a] shadow-lg shadow-purple-900/20">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <div key={item.label} className="relative">
                  <a
                    href={item.href}
                    className={`
            cursor-pointer px-4 py-2 transition-colors flex items-center
            ${
              isActive
                ? "text-white font-medium rounded-full bg-black/50 border border-purple-500/50 shadow-inner"
                : "text-gray-300 hover:text-purple-300"
            }
          `}
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <ChevronDown className="w-3 h-3 ml-1" />
                    )}
                  </a>
                </div>
              );
            })}
          </nav>

          {/* Right Icons and User Dropdown Container */}
          <div className="flex items-center gap-2 relative">
            {/* Cart Icon (with background and border) */}
            <div className="w-10 h-10 rounded-full bg-[#140922] border border-[#2b1f3a] flex items-center justify-center cursor-pointer hover:border-purple-600 transition">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>

            {/* User Avatar & Dropdown combined into a single hover target */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`w-10 h-10 rounded-full overflow-hidden transition-all border-2 border-transparent ${
                  isDropdownOpen ? "border-purple-500" : ""
                }`}
                aria-haspopup="true"
                aria-expanded={isDropdownOpen}
                aria-label="User profile menu"
              >
                <Image
                  src={avatarPath}
                  alt="User Avatar"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </button>

              {/* Profile Dropdown Panel - Conditional Rendering */}
              {isDropdownOpen && <ProfileDropdown />}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
