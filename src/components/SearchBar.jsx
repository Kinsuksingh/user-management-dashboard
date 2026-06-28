import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full">
      <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
      <input 
        type="text" 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name or email..." 
        className="w-full pl-11 pr-4 py-2.5 sm:py-2 bg-white border border-zinc-200 hover:border-zinc-300 rounded-full text-sm focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-400 outline-none shadow-sm transition-all"
      />
    </div>
  );
}
