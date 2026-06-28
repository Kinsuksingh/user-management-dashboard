import React from 'react';
import { Filter } from 'lucide-react';
import { DEPARTMENTS } from '../utils/constants';

export default function FilterPopup({ selectedDepartment, onSelectDepartment }) {
  return (
    <div className="relative group w-full sm:w-auto">
      <button className="flex items-center justify-center sm:justify-start gap-2 w-full px-5 py-2.5 sm:py-2 bg-zinc-100/50 hover:bg-zinc-100 border border-zinc-200/60 hover:border-zinc-300 rounded-full text-sm font-medium text-zinc-700 transition-all duration-300">
        <Filter className="w-4 h-4 sm:w-3.5 sm:h-3.5 opacity-70" />
        {selectedDepartment || 'Filter Dept'}
      </button>
      
      <div className="absolute right-0 sm:left-auto sm:right-0 mt-2 w-full sm:w-48 bg-white border border-zinc-100 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className="p-2 flex flex-col gap-0.5 max-h-[300px] overflow-y-auto">
          <button
            onClick={() => onSelectDepartment('')}
            className={`text-left px-4 py-3 sm:py-2.5 text-sm sm:text-xs rounded-xl transition-colors ${!selectedDepartment ? 'bg-zinc-900 text-white font-medium' : 'text-zinc-600 hover:bg-zinc-100'}`}
          >
            All Departments
          </button>
          {DEPARTMENTS.map(dept => (
            <button
              key={dept}
              onClick={() => onSelectDepartment(dept)}
              className={`text-left px-4 py-3 sm:py-2.5 text-sm sm:text-xs rounded-xl transition-colors ${selectedDepartment === dept ? 'bg-zinc-900 text-white font-medium' : 'text-zinc-600 hover:bg-zinc-100'}`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
