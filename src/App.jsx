import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import UsersPage from './pages/UsersPage';
import DashboardPage from './pages/DashboardPage';
import TimeManagementPage from './pages/TimeManagementPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col h-screen bg-[#FDFDFD] font-sans text-zinc-900 overflow-hidden selection:bg-zinc-200 selection:text-zinc-900">
        <Header />
        
        <main className="flex-1 flex flex-col min-w-0 min-h-0 z-10 overflow-hidden">
          <div className="px-4 sm:px-10 lg:px-12 pt-4 sm:pt-10 lg:pt-12 flex-1 flex flex-col w-full min-h-0">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/schedule" element={<TimeManagementPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}
