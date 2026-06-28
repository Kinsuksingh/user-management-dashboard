import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { DEPARTMENTS } from '../utils/constants';
import { validateUserForm } from '../utils/validators';
import { motion } from 'framer-motion';

export default function UserForm({ isOpen, onClose, onSubmit, initialData }) {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', department: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) setFormData(initialData);
    else setFormData({ firstName: '', lastName: '', email: '', department: '' });
    setErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateUserForm(formData);
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setIsSubmitting(true);
    await onSubmit(formData);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-zinc-900/20 backdrop-blur-sm" 
        onClick={onClose}
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative bg-white rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.08)] w-full max-w-lg overflow-hidden border border-zinc-100"
      >
        <div className="px-8 py-6 border-b border-zinc-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900 tracking-tight">
            {initialData ? 'Edit Record' : 'New Record'}
          </h2>
          <button onClick={onClose} className="p-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">First Name</label>
              <input 
                type="text" 
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-zinc-50 border rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all ${errors.firstName ? 'border-red-300 bg-red-50' : 'border-transparent'}`}
                placeholder="John"
              />
              {errors.firstName && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.firstName}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Last Name</label>
              <input 
                type="text" 
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-zinc-50 border rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all ${errors.lastName ? 'border-red-300 bg-red-50' : 'border-transparent'}`}
                placeholder="Doe"
              />
              {errors.lastName && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.lastName}</p>}
            </div>
          </div>
          
          <div className="mb-5">
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Email Address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-zinc-50 border rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all ${errors.email ? 'border-red-300 bg-red-50' : 'border-transparent'}`}
              placeholder="john.doe@example.com"
            />
            {errors.email && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.email}</p>}
          </div>
          
          <div className="mb-8">
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Department</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-zinc-50 border rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all appearance-none cursor-pointer ${errors.department ? 'border-red-300 bg-red-50' : 'border-transparent'}`}
            >
              <option value="">Select a department</option>
              {DEPARTMENTS.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            {errors.department && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.department}</p>}
          </div>
          
          <div className="flex justify-end gap-3 pt-6 border-t border-zinc-100">
            <button 
              type="button" 
              onClick={onClose}
              disabled={isSubmitting}
              className="px-6 py-3 border border-zinc-200 rounded-full text-zinc-700 text-sm font-medium hover:bg-zinc-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="px-6 py-3 bg-zinc-900 text-white rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors disabled:opacity-70 flex items-center justify-center min-w-[120px]"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                initialData ? 'Save Changes' : 'Add User'
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
