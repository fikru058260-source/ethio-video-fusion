import React from 'react';
import { Category } from '../types';
import { cn } from '../lib/utils';

interface TopNavProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const TopNav: React.FC<TopNavProps> = ({ activeCategory, onCategoryChange }) => {
  const categories: Category[] = ['All', 'Merchants', 'Tourism', 'Music'];

  return (
    <div className="absolute top-0 left-0 right-0 z-50 flex justify-center items-center py-4 bg-gradient-to-b from-black/80 to-transparent">
      <div className="flex gap-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={cn(
              "text-sm font-semibold transition-all relative px-1 py-1",
              activeCategory === cat ? "text-white scale-110" : "text-white/60 hover:text-white"
            )}
          >
            {cat}
            {activeCategory === cat && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TopNav;