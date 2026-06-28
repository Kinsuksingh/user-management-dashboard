import React, { useState, useMemo, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import FilterPopup from '../components/FilterPopup';
import UserTable from '../components/UserTable';
import UserForm from '../components/UserForm';
import ConfirmDelete from '../components/ConfirmDelete';
import Pagination from '../components/Pagination';
import { useUsers } from '../hooks/useUsers';

export default function UsersPage() {
  const { users, loading, error, addUser, editUser, removeUser } = useUsers();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  
  const [sortField, setSortField] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');
  
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const handleSort = (field) => {
    if (field === sortField) setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortOrder('asc'); }
  };

  const processedUsers = useMemo(() => {
    let result = users.filter(user => {
      const matchesSearch = 
        user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDepartment = selectedDepartment ? user.department === selectedDepartment : true;
      return matchesSearch && matchesDepartment;
    });
    
    result.sort((a, b) => {
      let valueA = a[sortField];
      let valueB = b[sortField];
      if (typeof valueA === 'string') {
        valueA = valueA.toLowerCase();
        valueB = valueB.toLowerCase();
        return sortOrder === 'asc' ? valueA.localeCompare(valueB) : valueB.localeCompare(valueA);
      }
      return sortOrder === 'asc' ? valueA - valueB : valueB - valueA;
    });
    
    return result;
  }, [users, searchQuery, selectedDepartment, sortField, sortOrder]);

  const visibleUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return processedUsers.slice(startIndex, startIndex + pageSize);
  }, [processedUsers, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedDepartment, users.length]);

  const handleFormSubmit = async (formData) => {
    let result = editingUser ? await editUser(editingUser.id, formData) : await addUser(formData);
    if (result.success) setIsFormOpen(false);
    else alert(result.error);
  };

  const handleConfirmDelete = async () => {
    if (userToDelete) {
      const result = await removeUser(userToDelete.id);
      if (result.success) {
        setIsDeleteOpen(false);
        setUserToDelete(null);
      } else alert(result.error);
    }
  };

  return (
    <div className="flex flex-col h-full w-full min-h-0">
      <motion.div 
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 mb-6 sm:mb-10 mt-2"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">Users</h1>
          <p className="text-zinc-500 mt-2 text-sm sm:text-base">Manage and organize your network.</p>
        </div>
        <button 
          onClick={() => { setEditingUser(null); setIsFormOpen(true); }}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 sm:py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-full text-sm font-medium transition-all shadow-[0_4px_14px_rgba(0,0,0,0.1)] active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Add User
        </button>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6 w-full"
      >
        <div className="flex-1 w-full sm:max-w-md">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
        <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto gap-3">
          <FilterPopup 
            selectedDepartment={selectedDepartment} 
            onSelectDepartment={setSelectedDepartment} 
          />
          {processedUsers.length > 0 && (
            <Pagination 
              totalItems={processedUsers.length}
              pageSize={pageSize}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex-1 flex flex-col relative -mx-4 sm:mx-0 overflow-hidden min-h-0"
      >
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#FDFDFD]/80 backdrop-blur-sm z-20">
            <div className="w-6 h-6 border-2 border-zinc-200 border-t-zinc-900 rounded-full animate-spin"></div>
          </div>
        )}
        <UserTable 
          users={visibleUsers}
          error={error}
          sortField={sortField}
          onSort={handleSort}
          onEdit={(u) => { setEditingUser(u); setIsFormOpen(true); }}
          onDelete={(u) => { setUserToDelete(u); setIsDeleteOpen(true); }}
        />
      </motion.div>

      <AnimatePresence>
        {isFormOpen && (
          <UserForm 
            isOpen={isFormOpen}
            onClose={() => setIsFormOpen(false)}
            onSubmit={handleFormSubmit}
            initialData={editingUser}
          />
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {isDeleteOpen && (
          <ConfirmDelete 
            isOpen={isDeleteOpen}
            onClose={() => setIsDeleteOpen(false)}
            onConfirm={handleConfirmDelete}
            userName={userToDelete ? `${userToDelete.firstName} ${userToDelete.lastName}` : ''}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
