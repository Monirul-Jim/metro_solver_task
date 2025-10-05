// components/ProfileDropdown.tsx
import { 
  User as UserIcon, Users, CreditCard, LogOut as LogoutIcon,
} from "lucide-react";
import Image from 'next/image';

interface ProfileDropdownProps {}

export const ProfileDropdown: React.FC<ProfileDropdownProps> = () => {
  // A helper component for the menu items
  const MenuItem: React.FC<{ icon: React.ElementType, label: string, badge?: string }> = ({ icon: Icon, label, badge }) => (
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
    // The panel container: dark, rounded, and uses a shadow
    <div className="absolute top-full right-0 mt-4 w-72 bg-[#1b122c] rounded-xl shadow-2xl border border-white/10 z-50 transform origin-top-right">
      
      {/* Top Profile Info */}
      <div className="p-6 border-b border-white/10 flex flex-col items-center">
        <Image
          src="/avatar.jpg" // Use a consistent path for the avatar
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
        <MenuItem icon={UserIcon} label="User Profile" />
        <MenuItem icon={Users} label="Referrals" />
        <MenuItem icon={CreditCard} label="Rewards" badge="450 Tokens" />
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <MenuItem icon={LogoutIcon} label="Logout" />
      </div>
    </div>
  );
};