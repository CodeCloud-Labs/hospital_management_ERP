import React, { useState } from 'react';
import { Building2, Eye, EyeOff, ChevronRight } from 'lucide-react';
import { useApp } from '../context';
import type { Role } from '../types';

const roles: { role: Role; label: string; color: string }[] = [
  { role: 'Super Admin', label: 'Super Admin', color: 'bg-slate-800 text-white hover:bg-slate-900' },
  { role: 'Hospital Admin', label: 'Hospital Admin', color: 'bg-sky-600 text-white hover:bg-sky-700' },
  { role: 'Doctor', label: 'Doctor', color: 'bg-violet-600 text-white hover:bg-violet-700' },
  { role: 'Receptionist', label: 'Receptionist', color: 'bg-teal-600 text-white hover:bg-teal-700' },
  { role: 'Nurse', label: 'Nurse', color: 'bg-rose-500 text-white hover:bg-rose-600' },
  { role: 'Lab Technician', label: 'Lab Technician', color: 'bg-amber-600 text-white hover:bg-amber-700' },
  { role: 'Pharmacist', label: 'Pharmacist', color: 'bg-emerald-600 text-white hover:bg-emerald-700' },
  { role: 'Accountant', label: 'Accountant', color: 'bg-indigo-600 text-white hover:bg-indigo-700' },
  { role: 'HR Manager', label: 'HR Manager', color: 'bg-orange-600 text-white hover:bg-orange-700' },
];

export default function Login() {
  const { dispatch } = useApp();
  const [email, setEmail] = useState('admin@medicare.in');
  const [password, setPassword] = useState('demo1234');
  const [showPass, setShowPass] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>('Super Admin');
  const [loading, setLoading] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      dispatch({ type: 'SET_ROLE', role: selectedRole });
      dispatch({ type: 'LOGIN' });
    }, 800);
  }

  function quickLogin(role: Role) {
    setSelectedRole(role);
    dispatch({ type: 'SET_ROLE', role });
    dispatch({ type: 'LOGIN' });
  }

  return (
    <div className="min-h-full flex bg-slate-50 dark:bg-slate-950">
      {/* Left panel */}
      <div className="hidden lg:flex lg:flex-1 bg-slate-900 dark:bg-slate-900 flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #0EA5E9 0%, transparent 60%), radial-gradient(circle at 80% 20%, #6366F1 0%, transparent 50%)' }} />
        <div className="relative">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center">
              <Building2 size={20} className="text-white" />
            </div>
            <div>
              <p className="font-display font-bold text-white text-lg">Medicare</p>
              <p className="text-slate-400 text-xs">Hospital Management ERP</p>
            </div>
          </div>
          <h1 className="font-display text-4xl font-bold text-white leading-tight mb-4">
            Smarter Healthcare<br />Management
          </h1>
          <p className="text-slate-400 text-base leading-relaxed max-w-sm">
            A complete end-to-end ERP solution for modern hospitals — managing patients, appointments, clinical workflows, pharmacy, billing, and more.
          </p>
        </div>
        <div className="relative grid grid-cols-2 gap-3">
          {[
            ['12,845', 'Total Patients'],
            ['128', "Today's Appointments"],
            ['47', 'Available Beds'],
            ['₹4.82L', "Today's Revenue"],
          ].map(([v, l]) => (
            <div key={l} className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="font-display font-bold text-white text-2xl">{v}</p>
              <p className="text-slate-400 text-xs mt-0.5">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 lg:max-w-xl flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-sky-600 rounded-xl flex items-center justify-center">
              <Building2 size={18} className="text-white" />
            </div>
            <p className="font-display font-bold text-slate-900 dark:text-slate-100">Medicare Hospital ERP</p>
          </div>

          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">Welcome back</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-7">Sign in to access your dashboard</p>

          <form onSubmit={handleLogin} className="space-y-4 mb-6">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full h-10 px-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full h-10 px-3 pr-10 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Login Role</label>
              <select value={selectedRole} onChange={e => setSelectedRole(e.target.value as Role)}
                className="w-full h-10 px-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition">
                {roles.map(r => <option key={r.role} value={r.role}>{r.role}</option>)}
              </select>
            </div>
            <button type="submit" disabled={loading}
              className="w-full h-10 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm rounded-lg transition disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : null}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Quick Demo Login</p>
            <div className="flex flex-wrap gap-2">
              {roles.map(r => (
                <button key={r.role} onClick={() => quickLogin(r.role)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-lg transition flex items-center gap-1 ${r.color}`}>
                  {r.label}
                  <ChevronRight size={11} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
