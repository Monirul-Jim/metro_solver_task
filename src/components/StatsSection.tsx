'use client'
import { Plus } from "lucide-react";

interface StatItemProps {
  number: string;
  label: string;
}

const StatItem: React.FC<StatItemProps> = ({ number, label }) => (
  <div className="flex flex-col items-center justify-center p-8 rounded-lg min-h-[140px] w-full bg-[#1A1225] shadow-xl">
    <div className="flex items-center text-white text-4xl font-extrabold mb-1">
      {number}
      <Plus className="w-6 h-6 text-yellow-400 font-bold" />
    </div>
    <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">
      {label}
    </p>
  </div>
);

export function StatsSection() {
  return (
    <div className="bg-[#1A1225] py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatItem number="150" label="Current Clients" />
        <StatItem number="25k" label="Completed Projects" />
        <StatItem number="90" label="Metro Solver Teams" />
      </div>
    </div>
  );
}