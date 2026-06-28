import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ totalItems, pageSize, currentPage, onPageChange }) {
  const totalPages = Math.ceil(totalItems / pageSize) || 1;

  return (
    <div className="flex items-center gap-2 bg-zinc-100/50 p-1 rounded-full border border-zinc-200/50">
      <button 
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-1.5 rounded-full text-zinc-500 hover:bg-white hover:text-zinc-900 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <span className="text-[11px] font-semibold text-zinc-700 px-1 min-w-[32px] text-center">
        {currentPage} / {totalPages}
      </span>
      <button 
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-1.5 rounded-full text-zinc-500 hover:bg-white hover:text-zinc-900 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
