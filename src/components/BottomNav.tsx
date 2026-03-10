import React from 'react';
import { Home, Compass, PlusSquare, Wallet, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'discover', icon: Compass, label: 'Discover' },
    { id: 'upload', icon: PlusSquare, label: '', special: true },
    { id: 'wallet', icon: Wallet, label: 'ዋሌት' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="h-16 bg-black border-t border-white/10 flex items-center justify-around px-2 pb-1">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        if (tab.special) {
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative flex items-center justify-center -mt-2"
            >
              <div className="bg-white rounded-lg p-1 w-11 h-8 flex items-center justify-center">
                <Icon className="text-black" size={24} />
              </div>
            </button>
          );
        }

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === tab.id ? 'text-white' : 'text-white/40 hover:text-white/60'
            }`}
          >
            <Icon size={24} />
            {tab.label && <span className="text-[10px] font-medium">{tab.label}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;