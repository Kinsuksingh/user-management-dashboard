import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/userService';
import { DEPARTMENTS } from '../utils/constants';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.getUsers();
      
      const mappedUsers = response.data.map(user => {
        const names = user.name.split(" ");
        return {
          id: user.id,
          firstName: names[0] || "",
          lastName: names.slice(1).join(" ") || "",
          email: user.email,
          // Randomly assign a department or default to IT if we wanted
          // To keep it deterministic but varied, we can use the ID mod
          department: DEPARTMENTS[user.id % DEPARTMENTS.length] || "IT"
        };
      });
      
      setUsers(mappedUsers);
    } catch (err) {
      setError("Failed to load users. Please check your connection.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const addUser = async (userData) => {
    try {
      // Mock API call
      const response = await api.createUser(userData);
      const newUser = { ...userData, id: response.data.id || Date.now() };
      setUsers(prev => [newUser, ...prev]);
      return { success: true };
    } catch (err) {
      return { success: false, error: "Failed to add user." };
    }
  };

  const editUser = async (id, userData) => {
    try {
      await api.updateUser(id, userData);
      setUsers(prev => prev.map(user => user.id === id ? { ...userData, id } : user));
      return { success: true };
    } catch (err) {
      return { success: false, error: "Failed to update user." };
    }
  };

  const removeUser = async (id) => {
    try {
      await api.deleteUser(id);
      setUsers(prev => prev.filter(user => user.id !== id));
      return { success: true };
    } catch (err) {
      return { success: false, error: "Failed to delete user." };
    }
  };

  return { users, loading, error, fetchUsers, addUser, editUser, removeUser };
};
