import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function UserRow({ user, onEdit, onDelete, index }) {
  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
  const colors = ['bg-amber-100 text-amber-700', 'bg-emerald-100 text-emerald-700', 'bg-indigo-100 text-indigo-700', 'bg-rose-100 text-rose-700', 'bg-sky-100 text-sky-700'];
  const avatarColor = colors[user.id % colors.length];

  return (
    <motion.tr 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.03, duration: 0.2 }}
      className="group hover:bg-zinc-50/50 transition-colors relative"
    >
      <td className="px-4 sm:px-2 py-5 text-[11px] text-zinc-400 font-mono tracking-tight hidden sm:table-cell w-16">
        {user.id}
      </td>
      <td className="px-4 sm:px-2 py-5">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 shadow-inner ${avatarColor}`}>
            {initials}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-zinc-900 text-sm truncate tracking-tight">{user.firstName} {user.lastName}</span>
            <span className="text-xs text-zinc-500 truncate sm:hidden mt-0.5">{user.email}</span>
          </div>
        </div>
      </td>
      <td className="px-4 sm:px-2 py-5 text-sm text-zinc-500 hidden sm:table-cell truncate max-w-[200px]">
        {user.email}
      </td>
      <td className="px-4 sm:px-2 py-5">
        <span className="inline-flex items-center px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-semibold bg-zinc-100 text-zinc-600 whitespace-nowrap">
          {user.department}
        </span>
      </td>
      <td className="px-2 sm:px-2 py-5 text-right sticky right-0 bg-[#FDFDFD] group-hover:bg-[#F8F8F8] transition-colors sm:static sm:bg-transparent sm:group-hover:bg-transparent">
        <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-transparent to-[#FDFDFD] group-hover:to-[#F8F8F8] sm:hidden -ml-4"></div>
        <div className="flex justify-end gap-1 opacity-100 relative z-10">
          <button 
            onClick={() => onEdit(user)}
            className="p-2 sm:p-2.5 text-zinc-400 hover:text-sky-500 hover:bg-sky-50 rounded-full transition-all"
          >
            <Edit2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button 
            onClick={() => onDelete(user)}
            className="p-2 sm:p-2.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all ml-1 sm:ml-0"
          >
            <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </td>
    </motion.tr>
  );
}
