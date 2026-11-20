import React, { useState } from 'react';
import { Phone, Mail, Star, Users } from 'lucide-react';
import { useApp } from '../context';
import { PageHeader, DoctorStatusBadge, Badge, SearchInput, Card } from '../components/UI';

export default function Doctors() {
  const { state } = useApp();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const depts = ['All', ...new Set(state.doctors.map(d => d.department))];
  const filtered = state.doctors.filter(d => {
    const matchSearch = !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'All' || d.department === deptFilter;
    return matchSearch && matchDept;
  });

  const colors = ['bg-sky-500', 'bg-violet-500', 'bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-teal-500', 'bg-indigo-500'];

  return (
    <div>
      <PageHeader title="Doctors" subtitle="Doctor directory, schedules, and consultation management." />

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
        <SearchInput value={search} onChange={setSearch} placeholder="Search doctors, specialization..." />
        <div className="flex gap-1.5 flex-wrap">
          {depts.slice(0, 6).map(d => (
            <button key={d} onClick={() => setDeptFilter(d)}
              className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition ${deptFilter === d ? 'bg-sky-600 text-white border-sky-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'}`}>
              {d}
            </button>
          ))}
        </div>
        <div className="flex gap-1 border border-slate-200 dark:border-slate-700 rounded-lg p-0.5 ml-auto">
          <button onClick={() => setView('grid')} className={`px-2 py-1 text-xs rounded-md transition ${view === 'grid' ? 'bg-sky-600 text-white' : 'text-slate-500'}`}>Grid</button>
          <button onClick={() => setView('list')} className={`px-2 py-1 text-xs rounded-md transition ${view === 'list' ? 'bg-sky-600 text-white' : 'text-slate-500'}`}>List</button>
        </div>
      </div>

      <div className={view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4' : 'space-y-3'}>
        {filtered.map((d, idx) => {
          const bg = colors[idx % colors.length];
          const initials = d.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('');
          if (view === 'list') {
            return (
              <Card key={d.id} className="flex items-center gap-4" padding>
                <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center text-white font-bold text-sm shrink-0`}>{initials}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{d.name}</p>
                  <p className="text-xs text-slate-500">{d.specialization} · {d.department}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400 hidden sm:flex">
                  <Star size={12} className="text-amber-400 fill-amber-400" />{d.rating}
                </div>
                <DoctorStatusBadge status={d.status} />
                <button className="px-2.5 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-400">View</button>
              </Card>
            );
          }
          return (
            <Card key={d.id} padding className="hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
              <div className="flex flex-col items-center text-center mb-4">
                <div className={`w-14 h-14 rounded-2xl ${bg} flex items-center justify-center text-white font-bold text-xl mb-3`}>{initials}</div>
                <p className="font-display font-semibold text-slate-800 dark:text-slate-200 text-sm">{d.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{d.specialization}</p>
                <div className="mt-1.5"><DoctorStatusBadge status={d.status} /></div>
              </div>
              <div className="space-y-1.5 text-xs mb-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Department</span>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{d.department}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Experience</span>
                  <span className="text-slate-700 dark:text-slate-300">{d.experience} years</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Patients</span>
                  <span className="text-slate-700 dark:text-slate-300">{d.patients}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Rating</span>
                  <div className="flex items-center gap-1"><Star size={10} className="text-amber-400 fill-amber-400" /><span className="text-slate-700 dark:text-slate-300">{d.rating}</span></div>
                </div>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Phone size={11} />{d.phone}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 truncate">
                  <Mail size={11} />{d.email}
                </div>
              </div>
              <div className="mt-3 flex gap-1.5">
                <button className="flex-1 px-2 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-400">Schedule</button>
                <button className="flex-1 px-2 py-1.5 text-xs bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition">View Profile</button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
