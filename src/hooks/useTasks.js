import { useState, useEffect } from 'react';

const STORAGE_KEY = 'capsule_tasks_v2'; // Changed key to force fresh seed data

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setTasks(JSON.parse(stored));
          setLoading(false);
          return;
        }

        // Fetch JSONPlaceholder tasks and distribute them across a 10-day window
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        const data = await response.json();
        
        const today = new Date();
        const initialTasks = data.slice(0, 100).map((t, index) => {
          // Spread tasks roughly between 5 days ago and 5 days in the future
          const dateOffset = (index % 11) - 5; 
          const taskDate = new Date(today);
          taskDate.setDate(today.getDate() + dateOffset);
          
          return {
            id: t.id,
            userId: t.userId, // JSON placeholder uses userIds 1-10
            title: t.title,
            completed: t.completed,
            dateString: taskDate.toISOString().split('T')[0]
          };
        });
        
        setTasks(initialTasks);
      } catch (e) {
        console.error("Failed to load tasks", e);
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, loading]);

  const addTask = (userId, dateString, title) => {
    const newTask = {
      id: Date.now(),
      userId,
      dateString,
      title,
      completed: false
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTaskCompletion = (taskId) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ));
  };

  const editTask = (taskId, newTitle) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, title: newTitle } : t
    ));
  };

  const reassignTask = (taskId, newUserId, newDateString) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, userId: newUserId, dateString: newDateString } : t
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const getTasksForUserOnDate = (userId, dateString) => {
    return tasks.filter(t => t.userId === userId && t.dateString === dateString);
  };

  return { 
    tasks, 
    loading, 
    addTask, 
    toggleTaskCompletion, 
    editTask,
    reassignTask,
    deleteTask,
    getTasksForUserOnDate 
  };
}
