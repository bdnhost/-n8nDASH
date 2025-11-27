import React from 'react';
import { Search, Filter } from 'lucide-react';
import { CATEGORIES } from '../constants';

interface FilterBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  showActiveOnly: boolean;
  setShowActiveOnly: (val: boolean) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  showActiveOnly,
  setShowActiveOnly
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6 sticky top-0 z-20 bg-dark-900/95 backdrop-blur-md py-4 border-b border-slate-800">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute top-1/2 -translate-y-1/2 start-3 text-slate-500" size={18} />
        <input 
          type="text"
          placeholder="חיפוש אוטומציה..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 ps-10 pe-4 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
        />
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
        {/* Category Select */}
        <div className="relative min-w-[140px]">
          <Filter className="absolute top-1/2 -translate-y-1/2 start-3 text-slate-500 pointer-events-none" size={16} />
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full appearance-none bg-slate-800 border border-slate-700 rounded-lg py-2.5 ps-10 pe-8 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 cursor-pointer hover:bg-slate-750 transition-colors"
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {/* Custom Arrow for select */}
          <div className="absolute top-1/2 -translate-y-1/2 end-3 pointer-events-none">
            <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>

        {/* Status Toggle Button */}
        <button 
          onClick={() => setShowActiveOnly(!showActiveOnly)}
          className={`
            whitespace-nowrap px-4 py-2.5 rounded-lg text-sm font-medium border transition-all
            ${showActiveOnly 
              ? 'bg-primary-500/10 border-primary-500/50 text-primary-400' 
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'}
          `}
        >
          {showActiveOnly ? 'מוצג: פעילים בלבד' : 'הצג הכל'}
        </button>
      </div>
    </div>
  );
};