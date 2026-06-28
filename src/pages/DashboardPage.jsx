import React from 'react';
import { motion } from 'framer-motion';
import { Users, Activity, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto pr-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <motion.div 
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 mt-2"
      >
        <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Overview</h1>
        <p className="text-zinc-500 mt-1">Metrics and analytics for your organization.</p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { title: 'Total Members', value: '1,248', icon: Users, color: 'text-zinc-900', bg: 'bg-zinc-100', trend: '+12% this week' },
          { title: 'Active Sessions', value: '892', icon: Activity, color: 'text-zinc-900', bg: 'bg-zinc-100', trend: '+4% today' },
          { title: 'Security Status', value: '100%', icon: ShieldCheck, color: 'text-zinc-900', bg: 'bg-zinc-100', trend: 'Fully secure' }
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-[2rem] p-8 border border-zinc-200/50 shadow-[0_4px_20px_rgba(0,0,0,0.02)]"
          >
            <div className="flex items-center justify-between mb-6">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-4xl font-bold text-zinc-900 tracking-tight mb-2">{stat.value}</p>
            <h3 className="text-zinc-500 font-medium text-sm mb-4">{stat.title}</h3>
            <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-semibold">
              {stat.trend}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-zinc-900 rounded-[2rem] p-8 sm:p-12 shadow-lg flex-1 min-h-[300px] flex flex-col justify-center relative overflow-hidden group"
      >
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Abstract background" 
            className="w-full h-full object-cover object-right opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/80 to-transparent"></div>
        </div>
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-zinc-800 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 text-xs font-semibold mb-6">
            New Feature
          </div>
          <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Manage your users seamlessly.</h2>
          <p className="text-zinc-400 mb-8 leading-relaxed">
            Head over to the Users page to add, edit, and organize your team members with our new lightning-fast interface.
          </p>
          <Link 
            to="/users" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-zinc-900 rounded-full text-sm font-bold hover:bg-zinc-100 transition-colors"
          >
            Go to Users
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
