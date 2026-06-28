import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  format, addMonths, subMonths, startOfMonth, endOfMonth, 
  startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays 
} from 'date-fns';
import { ChevronLeft, ChevronRight, CheckCircle2, Circle, Plus, Trash2, Calendar as CalendarIcon, UserCheck, Edit2, Send } from 'lucide-react';
import { useUsers } from '../hooks/useUsers';
import { useAttendance } from '../hooks/useAttendance';
import { useTasks } from '../hooks/useTasks';

export default function TimeManagementPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  const { users } = useUsers();
  const { getAttendanceForDate, markAttendance } = useAttendance();
  const { tasks, addTask, toggleTaskCompletion, editTask, reassignTask, deleteTask, getTasksForUserOnDate } = useTasks();

  const [expandedUserId, setExpandedUserId] = useState(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskTitle, setEditingTaskTitle] = useState('');
  
  const [reassigningTaskId, setReassigningTaskId] = useState(null);
  const [reassignUserId, setReassignUserId] = useState('');
  const [reassignDate, setReassignDate] = useState('');

  const dateString = format(selectedDate, 'yyyy-MM-dd');
  const todaysAttendance = getAttendanceForDate(dateString);

  // Calendar logic
  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-zinc-900 tracking-tight">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex gap-1">
          <button type="button" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-1.5 hover:bg-zinc-100 rounded-full transition-colors">
            <ChevronLeft className="w-5 h-5 text-zinc-600" />
          </button>
          <button type="button" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-1.5 hover:bg-zinc-100 rounded-full transition-colors">
            <ChevronRight className="w-5 h-5 text-zinc-600" />
          </button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const dateFormat = "EEE";
    let startDate = startOfWeek(currentMonth);

    for (let i = 0; i < 7; i++) {
      days.push(
        <div className="text-center font-semibold text-[10px] uppercase tracking-wider text-zinc-400 py-2" key={`day-${i}`}>
          {format(addDays(startDate, i), dateFormat)}
        </div>
      );
    }
    return <div className="grid grid-cols-7 mb-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = "";

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, "d");
        const cloneDay = new Date(day);
        
        const isSelected = isSameDay(day, selectedDate);
        const isCurrentMonth = isSameMonth(day, monthStart);

        days.push(
          <div
            className={`p-1 flex items-center justify-center cursor-pointer transition-all ${
              !isCurrentMonth ? "opacity-30" : ""
            }`}
            key={day.toISOString()}
            onClick={() => setSelectedDate(cloneDay)}
          >
            <div className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium transition-all ${
              isSelected ? "bg-zinc-900 text-white shadow-md" : "hover:bg-zinc-100 text-zinc-700"
            }`}>
              {formattedDate}
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7 gap-1 mb-1" key={day}>
          {days}
        </div>
      );
      days = [];
    }
    return <div>{rows}</div>;
  };

  const handleAddTask = (e, userId) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask(userId, dateString, newTaskTitle);
    setNewTaskTitle('');
  };

  return (
    <div className="flex flex-col h-full w-full min-h-0">
      <motion.div 
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 mb-6 sm:mb-8 mt-2"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">Schedule</h1>
          <p className="text-zinc-500 mt-2 text-sm sm:text-base">Manage daily attendance and assign tasks.</p>
        </div>
      </motion.div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        
        {/* Left Pane: Calendar */}
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full lg:w-80 flex-shrink-0 flex flex-col min-h-0"
        >
          <div className="bg-white p-5 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.03)] border border-zinc-100">
            {renderHeader()}
            {renderDays()}
            {renderCells()}
          </div>
          
          <div className="mt-6 bg-gradient-to-br from-indigo-50 to-sky-50 p-5 rounded-3xl border border-indigo-100/50">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white rounded-xl shadow-sm text-indigo-500">
                <CalendarIcon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-zinc-900 tracking-tight">Selected Date</h3>
            </div>
            <p className="text-2xl font-bold text-zinc-800 tracking-tight">
              {format(selectedDate, 'MMMM d, yyyy')}
            </p>
            <p className="text-sm text-zinc-500 mt-1">{format(selectedDate, 'EEEE')}</p>
          </div>
        </motion.div>

        {/* Right Pane: Daily Roster */}
        <motion.div 
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 flex flex-col min-w-0 bg-white rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.03)] border border-zinc-100 overflow-hidden"
        >
          <div className="p-5 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
            <h3 className="font-semibold flex items-center gap-2 text-zinc-800">
              <UserCheck className="w-5 h-5 text-zinc-400" />
              Daily Roster & Tasks
            </h3>
            <span className="text-xs font-medium px-3 py-1 bg-zinc-200 text-zinc-600 rounded-full">
              {users.length} Team Members
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            {users.map(user => {
              const status = todaysAttendance[user.id];
              const userTasks = getTasksForUserOnDate(user.id, dateString);
              const isExpanded = expandedUserId === user.id;

              return (
                <div key={user.id} className="mb-2 bg-white border border-zinc-100 rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.01)] transition-all">
                  
                  {/* User Header */}
                  <div 
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-zinc-50/50 transition-colors"
                    onClick={() => setExpandedUserId(isExpanded ? null : user.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center font-bold text-sm text-zinc-600 shrink-0">
                        {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-zinc-900 text-sm tracking-tight">{user.firstName} {user.lastName}</h4>
                        <p className="text-[11px] text-zinc-500">{user.department}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 ml-13 sm:ml-0" onClick={e => e.stopPropagation()}>
                      {/* Attendance Toggles */}
                      <div className="flex bg-zinc-100 p-0.5 rounded-full">
                        <button 
                          onClick={() => markAttendance(dateString, user.id, 'present')}
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${status === 'present' ? 'bg-emerald-500 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-700 hover:bg-zinc-200'}`}
                        >
                          P
                        </button>
                        <button 
                          onClick={() => markAttendance(dateString, user.id, 'absent')}
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${status === 'absent' ? 'bg-rose-500 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-700 hover:bg-zinc-200'}`}
                        >
                          A
                        </button>
                        <button 
                          onClick={() => markAttendance(dateString, user.id, 'leave')}
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${status === 'leave' ? 'bg-amber-500 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-700 hover:bg-zinc-200'}`}
                        >
                          L
                        </button>
                      </div>
                      
                      <div className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${userTasks.length > 0 ? 'bg-sky-100 text-sky-700' : 'bg-zinc-100 text-zinc-500'}`}>
                        {userTasks.length} {userTasks.length === 1 ? 'Task' : 'Tasks'}
                      </div>
                    </div>
                  </div>

                  {/* Tasks Expansion Pane */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-zinc-100 bg-zinc-50/50"
                      >
                        <div className="p-4 sm:p-5 ml-13">
                          <h5 className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-3">Tasks for {format(selectedDate, 'MMM d')}</h5>
                          
                          <div className="space-y-2 mb-4">
                            {userTasks.length === 0 ? (
                              <p className="text-sm text-zinc-400 italic">No tasks assigned for this day.</p>
                            ) : (
                              userTasks.map(task => (
                                <div key={task.id} className="flex flex-col group p-2 hover:bg-white rounded-lg border border-transparent hover:border-zinc-200 transition-all">
                                  
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3 flex-1">
                                      <div 
                                        className="cursor-pointer"
                                        onClick={() => toggleTaskCompletion(task.id)}
                                      >
                                        {task.completed ? (
                                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                                        ) : (
                                          <Circle className="w-5 h-5 text-zinc-300 shrink-0" />
                                        )}
                                      </div>
                                      
                                      {editingTaskId === task.id ? (
                                        <input
                                          autoFocus
                                          value={editingTaskTitle}
                                          onChange={(e) => setEditingTaskTitle(e.target.value)}
                                          onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                              e.preventDefault();
                                              if(editingTaskTitle.trim()) editTask(task.id, editingTaskTitle);
                                              setEditingTaskId(null);
                                            }
                                            if (e.key === 'Escape') {
                                              e.preventDefault();
                                              setEditingTaskId(null);
                                            }
                                          }}
                                          className="flex-1 text-sm border-b-2 border-zinc-900 outline-none bg-transparent py-0.5"
                                          onClick={(e) => e.stopPropagation()}
                                        />
                                      ) : (
                                        <span 
                                          className={`text-sm cursor-text flex-1 py-0.5 ${task.completed ? 'text-zinc-400 line-through' : 'text-zinc-800'}`}
                                          onClick={() => {
                                            setEditingTaskId(task.id);
                                            setEditingTaskTitle(task.title);
                                            setReassigningTaskId(null);
                                          }}
                                        >
                                          {task.title}
                                        </span>
                                      )}
                                    </div>
                                    
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-4">
                                      <button 
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setEditingTaskId(task.id);
                                          setEditingTaskTitle(task.title);
                                          setReassigningTaskId(null);
                                        }}
                                        className="p-1.5 text-zinc-400 hover:text-sky-500 hover:bg-sky-50 rounded-md transition-all"
                                        title="Edit Task"
                                      >
                                        <Edit2 className="w-3.5 h-3.5" />
                                      </button>
                                      <button 
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setReassigningTaskId(reassigningTaskId === task.id ? null : task.id);
                                          setReassignUserId(user.id);
                                          setReassignDate(dateString);
                                          setEditingTaskId(null);
                                        }}
                                        className="p-1.5 text-zinc-400 hover:text-indigo-500 hover:bg-indigo-50 rounded-md transition-all"
                                        title="Reassign Task"
                                      >
                                        <Send className="w-3.5 h-3.5" />
                                      </button>
                                      <button 
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          deleteTask(task.id);
                                        }}
                                        className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all"
                                        title="Delete Task"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>

                                  {/* Reassign Panel */}
                                  <AnimatePresence>
                                    {reassigningTaskId === task.id && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                      >
                                        <div className="mt-3 ml-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-3 bg-zinc-100/50 rounded-xl border border-zinc-200/50">
                                          <select 
                                            value={reassignUserId}
                                            onChange={e => setReassignUserId(Number(e.target.value))}
                                            className="text-xs border border-zinc-200 rounded-lg px-2 py-1.5 flex-1 bg-white outline-none focus:border-zinc-400"
                                          >
                                            {users.map(u => (
                                              <option key={u.id} value={u.id}>{u.firstName} {u.lastName}</option>
                                            ))}
                                          </select>
                                          <input 
                                            type="date" 
                                            value={reassignDate}
                                            onChange={e => setReassignDate(e.target.value)}
                                            className="text-xs border border-zinc-200 rounded-lg px-2 py-1.5 flex-1 bg-white outline-none focus:border-zinc-400"
                                          />
                                          <button
                                            onClick={() => {
                                              reassignTask(task.id, reassignUserId, reassignDate);
                                              setReassigningTaskId(null);
                                            }}
                                            className="px-3 py-1.5 bg-zinc-900 text-white text-xs font-medium rounded-lg hover:bg-zinc-800 transition-colors"
                                          >
                                            Move Task
                                          </button>
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>

                                </div>
                              ))
                            )}
                          </div>

                          <form onSubmit={(e) => handleAddTask(e, user.id)} className="flex items-center gap-2 max-w-md mt-4">
                            <input
                              type="text"
                              value={newTaskTitle}
                              onChange={(e) => setNewTaskTitle(e.target.value)}
                              placeholder="Assign a new task..."
                              className="flex-1 bg-white border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition-shadow"
                            />
                            <button 
                              type="submit"
                              disabled={!newTaskTitle.trim()}
                              className="p-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 disabled:opacity-50 transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </form>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
