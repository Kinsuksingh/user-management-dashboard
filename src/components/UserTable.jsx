import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import UserRow from './UserRow';

export default function UserTable({ users, onEdit, onDelete, error, sortField, onSort }) {
  const SortIcon = () => <ArrowUpDown className="w-3 h-3 ml-1.5 inline-block opacity-40 group-hover:opacity-100 transition-opacity" />;

  return (
    <div className="flex flex-col h-full relative min-h-0">
      {error && (
        <div className="bg-red-50 p-4 border-b border-red-100 flex items-center justify-center rounded-2xl mb-4">
          <p className="text-sm text-red-700 font-medium">{error}</p>
        </div>
      )}
      
      <div className="overflow-auto flex-1 relative scrollbar-hide sm:scrollbar-default pb-4">
        <table className="w-full text-left min-w-[500px] sm:min-w-[800px] border-collapse">
          <thead className="sticky top-0 z-30 bg-[#FDFDFD] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
            <tr className="text-[10px] sm:text-[11px] tracking-wider text-zinc-500 font-bold uppercase">
              <th className="px-4 sm:px-2 py-4 cursor-pointer hover:text-zinc-900 transition-colors w-16 hidden sm:table-cell group border-b-2 border-zinc-200/80" onClick={() => onSort('id')}>
                ID {sortField === 'id' && <SortIcon />}
              </th>
              <th className="px-4 sm:px-2 py-4 cursor-pointer hover:text-zinc-900 transition-colors group border-b-2 border-zinc-200/80" onClick={() => onSort('firstName')}>
                User {sortField === 'firstName' && <SortIcon />}
              </th>
              <th className="px-4 sm:px-2 py-4 cursor-pointer hover:text-zinc-900 transition-colors hidden sm:table-cell group border-b-2 border-zinc-200/80" onClick={() => onSort('email')}>
                Email {sortField === 'email' && <SortIcon />}
              </th>
              <th className="px-4 sm:px-2 py-4 cursor-pointer hover:text-zinc-900 transition-colors group border-b-2 border-zinc-200/80" onClick={() => onSort('department')}>
                Department {sortField === 'department' && <SortIcon />}
              </th>
              <th className="px-4 sm:px-2 py-4 text-right sticky right-0 bg-[#FDFDFD] sm:static sm:bg-transparent z-40 shadow-[-5px_0_10px_-5px_rgba(0,0,0,0.02)] sm:shadow-none border-b-2 border-zinc-200/80">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100/60">
            {users.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-20 text-center text-zinc-400 text-sm">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="w-12 h-12 bg-zinc-50 rounded-full flex items-center justify-center border border-zinc-100 mb-2">
                      <span className="text-xl">🔍</span>
                    </div>
                    <p>No records match your criteria.</p>
                  </div>
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <UserRow 
                  key={user.id} 
                  user={user} 
                  index={index}
                  onEdit={onEdit} 
                  onDelete={onDelete} 
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
