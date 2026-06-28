import { useState, useEffect } from 'react';

const STORAGE_KEY = 'capsule_attendance_v2'; // Changed key to force fresh seed data

export function useAttendance() {
  const [attendanceRecords, setAttendanceRecords] = useState({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setAttendanceRecords(JSON.parse(stored));
      } else {
        // Seed rich mock data for the current week
        const today = new Date();
        const seedData = {};
        const statuses = ['present', 'present', 'present', 'absent', 'leave'];
        
        for (let i = -5; i <= 5; i++) {
          const d = new Date(today);
          d.setDate(today.getDate() + i);
          const dStr = d.toISOString().split('T')[0];
          
          seedData[dStr] = {
            1: statuses[Math.abs(i) % 5],
            2: statuses[(Math.abs(i) + 1) % 5],
            3: statuses[(Math.abs(i) + 2) % 5],
            4: 'present',
            5: 'present',
            6: 'absent',
            7: 'present',
            8: 'leave',
            9: 'present',
            10: 'present'
          };
        }
        setAttendanceRecords(seedData);
      }
    } catch (e) {
      console.error("Failed to load attendance", e);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  const getAttendanceForDate = (dateString) => {
    return attendanceRecords[dateString] || {};
  };

  const markAttendance = (dateString, userId, status) => {
    setAttendanceRecords(prev => {
      const dateRecord = prev[dateString] || {};
      return {
        ...prev,
        [dateString]: {
          ...dateRecord,
          [userId]: status
        }
      };
    });
  };

  return { attendanceRecords, getAttendanceForDate, markAttendance };
}
