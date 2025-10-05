'use client'
import React from "react";
import {  User, Users, CreditCard, LogOut, X } from "lucide-react";
import Image from 'next/image';

// --- [ BEGIN TopOfferBar Component ] ---
const TopOfferBar: React.FC = () => (
    <div className="w-full bg-[#0b021c] text-white/80 text-xs py-2.5 flex items-center justify-center border-b border-purple-900/50">
        <div className="flex items-center space-x-4 sm:space-x-8">
            <span className="hidden sm:inline">Budget friendly</span>
            <span className="hidden sm:inline">・</span>
            <span className="hidden sm:inline">No. 1 in Europe</span>
            <span className="hidden sm:inline">・</span>
            
            <div className="flex items-center space-x-2">
                <span className="hidden md:inline">On your first order</span>
                {/* The highlighted 30% OFF button */}
                <button className="bg-gradient-to-r from-red-500 to-red-600 text-white font-bold px-3 py-1 rounded-md shadow-lg text-xs">
                    30% OFF
                </button>
            </div>
            
            <span className="hidden sm:inline">For all products buy now get the offer</span>
            
            <span className="hidden sm:inline">・</span>
            <span className="hidden md:inline">User Friendly</span>
            <span className="hidden md:inline">・</span>
            <span className="hidden md:inline">24/7 Service</span>
        </div>
        {/* Optional: Add a close button if this is a dismissible banner */}
        {/* <button className="absolute right-4 text-white/50 hover:text-white transition"><X className="w-4 h-4" /></button> */}
    </div>
);
export default TopOfferBar;


