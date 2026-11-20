import React, { useState } from 'react';
import { BarChart3, Download, Printer, TrendingUp, Users, Calendar, FlaskConical, Pill, Receipt, BedDouble, Stethoscope, FileText } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useApp } from '../context';
import { PageHeader, Card, Btn } from '../components/UI';

const REPORT_TYPES = [
  { id: 'revenue', label: 'Revenue Reports', icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400', desc: 'Daily, monthly, and yearly revenue analysis' },
  { id: 'patients', label: 'Patient Reports', icon: Users, color: 'bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400', desc: 'Patient registration, demographics, and trends' },
  { id: 'appointments', label: 'Appointment Reports', icon: Calendar, color: 'bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400', desc: 'Appointment statistics and doctor-wise breakdowns' },
  { id: 'opd', label: 'OPD Reports', icon: Stethoscope, color: 'bg-teal-50 text-teal-600 dark:bg-teal-950 dark:text-teal-400', desc: 'OPD volume, department-wise distribution' },
  { id: 'ipd', label: 'IPD Reports', icon: BedDouble, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400', desc: 'Admission statistics and average length of stay' },
  { id: 'lab', label: 'Laboratory Reports', icon: FlaskConical, color: 'bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400', desc: 'Lab test volumes, TAT, and revenue' },
  { id: 'pharmacy', label: 'Pharmacy Reports', icon: Pill, color: 'bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-400', desc: 'Drug sales, stock consumption, and revenue' },
  { id: 'billing', label: 'Billing Reports', icon: Receipt, color: 'bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400', desc: 'Invoice analysis, payments, and outstanding dues' },
  { id: 'doctors', label: 'Doctor Reports', icon: Stethoscope, color: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-950 dark:text-cyan-400', desc: 'Doctor-wise revenue and patient load' },
  { id: 'beds', label: 'Bed Occupancy', icon: BedDouble, color: 'bg-pink-50 text-pink-600 dark:bg-pink-950 dark:text-pink-400', desc: 'Ward and bed occupancy rates' },
  { id: 'daily', label: 'Daily Hospital Report', icon: FileText, color: 'bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-400', desc: 'Comprehensive daily summary report' },
];

const monthlyRevenue = [
  { month: 'Apr', revenue: 4200000 }, { month: 'May', revenue: 4800000 }, { month: 'Jun', revenue: 5100000 },
  { month: 'Jul', revenue: 5800000 }, { month: 'Aug', revenue: 6200000 }, { month: 'Sep', revenue: 4820000 },
];

const deptRevenue = [
  { dept: 'Cardiology', revenue: 1240000, fill: '#0EA5E9' },
  { dept: 'Orthopedics', revenue: 980000, fill: '#6366F1' },
  { dept: 'Gynecology', revenue: 820000, fill: '#EC4899' },
  { dept: 'Nephrology', revenue: 760000, fill: '#F59E0B' },
  { dept: 'General', revenue: 640000, fill: '#10B981' },
];

function RevenueReport() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200">Revenue Overview — September 2026</h3>
        <div className="flex gap-2">
          <Btn variant="secondary" size="sm" icon={<Download size={13} />}>Export</Btn>
          <Btn variant="secondary" size="sm" icon={<Printer size={13} />}>Print</Btn>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Today's Revenue", value: '₹4.82L', change: '+8.4%', up: true },
          { label: 'Monthly Revenue', value: '₹62.4L', change: '+12.1%', up: true },
          { label: 'Pending Collections', value: '₹9.0L', change: '-3.2%', up: false },
        ].map(s => (
          <Card key={s.label}>
            <p className="text-xs text-slate-400">{s.label}</p>
            <p className="text-xl font-display font-bold text-slate-900 dark:text-slate-100 mt-0.5">{s.value}</p>
            <p className={`text-xs mt-1 ${s.up ? 'text-emerald-600' : 'text-red-500'}`}>{s.up ? '↑' : '↓'} {s.change} vs last month</p>
          </Card>
        ))}
      </div>
      <Card>
        <h4 className="font-display font-semibold text-slate-800 dark:text-slate-200 mb-4">Monthly Revenue Trend (Apr–Sep 2026)</h4>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={monthlyRevenue}>
            <defs>
              <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.06} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={v => `₹${(v/100000).toFixed(0)}L`} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <Tooltip formatter={(v: any) => [`₹${(v/100000).toFixed(2)}L`, 'Revenue']} contentStyle={{ background: '#0F172A', border: '1px solid #1E293B', borderRadius: 10, fontSize: 12 }} />
            <Area type="monotone" dataKey="revenue" stroke="#0EA5E9" strokeWidth={2} fill="url(#rg)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
      <Card>
        <h4 className="font-display font-semibold text-slate-800 dark:text-slate-200 mb-4">Department-wise Revenue</h4>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={deptRevenue} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="currentColor" strokeOpacity={0.06} />
            <XAxis type="number" tickFormatter={v => `₹${(v/100000).toFixed(0)}L`} tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} />
            <YAxis type="category" dataKey="dept" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} width={80} />
            <Tooltip formatter={(v: any) => [`₹${(v/100000).toFixed(2)}L`, 'Revenue']} contentStyle={{ background: '#0F172A', border: '1px solid #1E293B', borderRadius: 10, fontSize: 12 }} />
            <Bar dataKey="revenue" radius={[0, 6, 6, 0]}>
              {deptRevenue.map((d, i) => <Cell key={i} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

export default function Reports() {
  const [activeReport, setActiveReport] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState({ from: '2026-09-01', to: '2026-09-03' });

  return (
    <div>
      <PageHeader title="Reports & Analytics" subtitle="Comprehensive hospital performance reports and analytics." />

      {activeReport ? (
        <div>
          <button onClick={() => setActiveReport(null)} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-4 transition">
            ← Back to Reports
          </button>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 mb-4">
            <div className="flex items-center gap-4">
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">From Date</label>
                <input type="date" value={dateRange.from} onChange={e => setDateRange(d => ({ ...d, from: e.target.value }))}
                  className="h-8 px-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">To Date</label>
                <input type="date" value={dateRange.to} onChange={e => setDateRange(d => ({ ...d, to: e.target.value }))}
                  className="h-8 px-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500" />
              </div>
              <div className="mt-4">
                <Btn size="sm">Generate Report</Btn>
              </div>
            </div>
          </div>
          {activeReport === 'revenue' ? <RevenueReport /> : (
            <Card>
              <p className="text-sm text-slate-400 text-center py-12">
                {REPORT_TYPES.find(r => r.id === activeReport)?.label} — Report data will be displayed here based on the selected date range.
              </p>
            </Card>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {REPORT_TYPES.map(r => {
            const Icon = r.icon;
            return (
              <button key={r.id} onClick={() => setActiveReport(r.id)}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 hover:shadow-md hover:border-sky-300 dark:hover:border-sky-700 hover:-translate-y-0.5 transition-all duration-200">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${r.color}`}>
                  <Icon size={18} />
                </div>
                <p className="font-display font-semibold text-slate-800 dark:text-slate-200 text-sm mb-1">{r.label}</p>
                <p className="text-xs text-slate-400">{r.desc}</p>
                <div className="flex items-center gap-1 mt-3 text-sky-600 text-xs font-medium">
                  View Report <span>→</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
