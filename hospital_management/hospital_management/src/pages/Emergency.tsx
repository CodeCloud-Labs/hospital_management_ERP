import React, { useState } from 'react';
import { Zap, AlertTriangle, Activity, BedDouble } from 'lucide-react';
import { useApp } from '../context';
import { KPICard, PageHeader, Card, Badge } from '../components/UI';

const ER_CASES = [
  { id: 'ER-001', name: 'Girish Malhotra', age: 72, complaint: 'Sudden loss of consciousness, weakness in left side', triage: 'CRITICAL', bp: '168/100', pulse: 92, spo2: 91, temp: '99.6°F', doctor: 'Dr. Sunil Kapoor', bed: 'ICU-1 Bed 04', since: '14:18', status: 'Admitted to ICU' },
  { id: 'ER-002', name: 'Unknown Patient', age: null, complaint: 'Severe chest trauma, RTA victim', triage: 'CRITICAL', bp: '80/40', pulse: 128, spo2: 85, temp: '97.2°F', doctor: 'Dr. Ravi Kumar', bed: 'ER-1 Bed 01', since: '13:45', status: 'Resuscitation' },
  { id: 'ER-003', name: 'Ramesh Yadav', age: 58, complaint: 'Acute severe abdominal pain, rigidity', triage: 'URGENT', bp: '110/70', pulse: 108, spo2: 96, temp: '101.2°F', doctor: 'Dr. Ravi Kumar', bed: 'ER-1 Bed 03', since: '12:30', status: 'Awaiting CT Scan' },
  { id: 'ER-004', name: 'Sunita Verma', age: 34, complaint: 'Severe allergic reaction, urticaria', triage: 'URGENT', bp: '88/58', pulse: 118, spo2: 93, temp: '98.8°F', doctor: 'Dr. Anjali Desai', bed: 'ER-2 Bed 01', since: '11:55', status: 'Epinephrine given' },
  { id: 'ER-005', name: 'Mohan Lal', age: 45, complaint: 'Suspected snake bite, swelling', triage: 'URGENT', bp: '100/64', pulse: 96, spo2: 97, temp: '98.6°F', doctor: 'Dr. Ravi Kumar', bed: 'ER-3 Bed 01', since: '11:20', status: 'Antivenom administered' },
  { id: 'ER-006', name: 'Priya Nath', age: 22, complaint: 'Drug overdose, altered sensorium', triage: 'URGENT', bp: '94/62', pulse: 56, spo2: 88, temp: '96.4°F', doctor: 'Dr. Sunil Kapoor', bed: 'ER-2 Bed 02', since: '10:45', status: 'Naloxone given, monitoring' },
  { id: 'ER-007', name: 'Rajkumar S.', age: 66, complaint: 'Dyspnea, bilateral ankle swelling', triage: 'MODERATE', bp: '152/96', pulse: 88, spo2: 90, temp: '98.6°F', doctor: 'Dr. Rahul Sharma', bed: 'ER-3 Bed 02', since: '10:10', status: 'Diuretics started' },
  { id: 'ER-008', name: 'Ananya Roy', age: 8, complaint: 'High fever (104°F), febrile seizure', triage: 'MODERATE', bp: '90/58', pulse: 138, spo2: 97, temp: '104°F', doctor: 'Dr. Anjali Desai', bed: 'Pediatric ER Bed 01', since: '09:30', status: 'Seizure controlled' },
  { id: 'ER-009', name: 'Sunil Tomar', age: 39, complaint: 'Laceration on forearm, bleeding', triage: 'LOW', bp: '124/78', pulse: 88, spo2: 99, temp: '98.6°F', doctor: 'Dr. Ravi Kumar', bed: 'Minor OT', since: '09:10', status: 'Suturing in progress' },
  { id: 'ER-010', name: 'Kavya Mishra', age: 27, complaint: 'Ankle sprain, unable to bear weight', triage: 'LOW', bp: '116/74', pulse: 78, spo2: 99, temp: '98.4°F', doctor: 'Dr. Amit Verma', bed: 'ER Waiting', since: '08:55', status: 'X-ray ordered' },
];

const TRIAGE_CONFIG: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  CRITICAL: { bg: 'bg-red-50 dark:bg-red-950', text: 'text-red-700 dark:text-red-400', border: 'border-red-300 dark:border-red-800', dot: 'bg-red-500 animate-pulse' },
  URGENT: { bg: 'bg-amber-50 dark:bg-amber-950', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-300 dark:border-amber-800', dot: 'bg-amber-500' },
  MODERATE: { bg: 'bg-sky-50 dark:bg-sky-950', text: 'text-sky-700 dark:text-sky-400', border: 'border-sky-200 dark:border-sky-800', dot: 'bg-sky-500' },
  LOW: { bg: 'bg-emerald-50 dark:bg-emerald-950', text: 'text-emerald-700 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-800', dot: 'bg-emerald-500' },
};

export default function Emergency() {
  const [filter, setFilter] = useState('All');

  const critical = ER_CASES.filter(c => c.triage === 'CRITICAL').length;
  const urgent = ER_CASES.filter(c => c.triage === 'URGENT').length;
  const active = ER_CASES.filter(c => !['Low', 'Discharged'].includes(c.triage)).length;

  const filtered = filter === 'All' ? ER_CASES : ER_CASES.filter(c => c.triage === filter);

  return (
    <div>
      <PageHeader title="Emergency Department" subtitle="Real-time emergency case management and triage." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KPICard title="Critical Cases" value={String(critical)} sub="Immediate attention" icon={<Zap size={18} />} color="rose" />
        <KPICard title="Active Cases" value={String(ER_CASES.length)} sub="Currently in ER" icon={<Activity size={18} />} color="amber" />
        <KPICard title="Waiting" value="11" sub="In triage queue" icon={<AlertTriangle size={18} />} color="violet" />
        <KPICard title="Emergency Beds" value="6" sub="Available" icon={<BedDouble size={18} />} color="teal" />
      </div>

      {/* Triage filter */}
      <div className="flex gap-1.5 mb-5">
        {['All', 'CRITICAL', 'URGENT', 'MODERATE', 'LOW'].map(t => (
          <button key={t} onClick={() => setFilter(t)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${filter === t ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(c => {
          const cfg = TRIAGE_CONFIG[c.triage];
          return (
            <div key={c.id} className={`rounded-xl border-2 p-4 ${cfg.bg} ${cfg.border}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} />
                  <span className={`text-xs font-bold uppercase tracking-widest ${cfg.text}`}>{c.triage}</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400">Since {c.since}</p>
                  <p className="font-mono-data text-[10px] text-slate-400">{c.id}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-display font-semibold text-slate-900 dark:text-slate-100">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.age ? `${c.age} years` : 'Age unknown'}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{c.doctor}</p>
                  <p className="text-xs text-slate-400">{c.bed}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-2 bg-white/50 dark:bg-black/20 rounded-lg px-2 py-1.5">{c.complaint}</p>
              <div className="grid grid-cols-4 gap-2 mb-2">
                {[['BP', c.bp], ['Pulse', `${c.pulse}`], ['SpO₂', `${c.spo2}%`], ['Temp', c.temp]].map(([k, v]) => (
                  <div key={k} className="text-center">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{v}</p>
                    <p className="text-[9px] text-slate-400 uppercase">{k}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-500">{c.status}</span>
                <div className="flex gap-1">
                  <button className="px-2 py-0.5 text-xs bg-white/60 dark:bg-black/20 border border-current/20 rounded-md text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-black/30 transition">Update</button>
                  <button className="px-2 py-0.5 text-xs bg-sky-600 text-white rounded-md hover:bg-sky-700 transition">Admit</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
