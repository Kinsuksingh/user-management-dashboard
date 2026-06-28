import React from 'react';
import { motion } from 'framer-motion';

export default function ConfirmDelete({ isOpen, onClose, onConfirm, userName }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-0">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-zinc-900/20 backdrop-blur-sm" 
        onClick={onClose}
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] w-full max-w-sm p-8 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-red-50 border-4 border-white shadow-[0_0_0_1px_rgba(239,68,68,0.2)] flex items-center justify-center mx-auto mb-5">
          <div className="w-6 h-1 bg-red-500 rounded-full"></div>
        </div>
        
        <h3 className="text-xl font-bold text-zinc-900 mb-2">Delete Record</h3>
        <p className="text-sm text-zinc-500 mb-8 leading-relaxed">
          Are you sure you want to delete <span className="font-semibold text-zinc-900">"{userName}"</span>? This action cannot be undone.
        </p>
        
        <div className="flex flex-col gap-3">
          <button 
            onClick={onConfirm}
            className="w-full py-3.5 bg-red-500 hover:bg-red-600 text-white rounded-full text-sm font-medium transition-colors"
          >
            Delete Permanently
          </button>
          <button 
            onClick={onClose}
            className="w-full py-3.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-full text-sm font-medium transition-colors"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </div>
  );
}
