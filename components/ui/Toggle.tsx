import React from 'react';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export const Toggle: React.FC<ToggleProps> = ({ checked, onChange, label }) => {
  return (
    <label className="inline-flex items-center cursor-pointer group">
      <input 
        type="checkbox" 
        className="sr-only peer" 
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <div className={`
        relative w-11 h-6 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-500 rounded-full peer 
        bg-slate-700 peer-checked:bg-primary-500
        after:content-[''] after:absolute after:top-[2px] after:start-[2px] 
        after:bg-white after:border-gray-300 after:border after:rounded-full 
        after:h-5 after:w-5 after:transition-all 
        peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full
      `}></div>
      {label && <span className="ms-3 text-sm font-medium text-slate-300 group-hover:text-white transition-colors">{label}</span>}
    </label>
  );
};