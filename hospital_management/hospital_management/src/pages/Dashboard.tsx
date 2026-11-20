import React, { useState } from 'react';
import {
  Users, Calendar, BedDouble, Stethoscope, Receipt, Pill, FlaskConical,
  Plus, Heart, Package, BarChart3, UserCheck, Activity, Bell,
  ClipboardList, FileText, AlertTriangle, CheckCircle,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { useApp } from '../context';
import { KPICard, Card, Badge, AppointmentStatusBadge, InvoiceStatusBadge, StockBadge, PriorityBadge, LabStatusBadge } from '../components/UI';
import type { Role } from '../types';

// ── Chart data ───────────────────────────────────────────────────────────────────
const revenueData7 = [
  { day: 'Mon', revenue: 185000 }, { day: 'Tue', revenue: 204000 }, { day: 'Wed', revenue: 196000 },
  { day: 'Thu', revenue: 228000 }, { day: 'Fri', revenue: 241000 }, { day: 'Sat', revenue: 219000 },
  { day: 'Sun', revenue: 168000 },
];
const revenueData30 = [
  { day: 'W1', revenue: 1240000 }, { day: 'W2', revenue: 1420000 }, { day: 'W3', revenue: 1380000 },
  { day: 'W4', revenue: 1640000 },
];
const revenueData90 = [
  { day: 'Jun', revenue: 12400000 }, { day: 'Jul', revenue: 14200000 }, { day: 'Aug', revenue: 13800000 },
];
const revenueData180 = [
  { day: 'Apr', revenue: 11200000 }, { day: 'May', revenue: 12800000 }, { day: 'Jun', revenue: 12400000 },
  { day: 'Jul', revenue: 14200000 }, { day: 'Aug', revenue: 13800000 }, { day: 'Sep', revenue: 19600000 },
];
const revDataMap: Record<string, typeof revenueData7> = {
  '7 Days': revenueData7, '30 Days': revenueData30, '3 Months': revenueData90, '6 Months': revenueData180,
};

const aptData = [
  { name: 'Completed', value: 96, fill: '#10B981' },
  { name: 'Scheduled', value: 24, fill: '#0EA5E9' },
  { name: 'Cancelled', value: 5, fill: '#EF4444' },
  { name: 'No Show', value: 3, fill: '#94A3B8' },
];

const patientDonut = [
  { name: 'New', value: 38, fill: '#0EA5E9' },
  { name: 'Returning', value: 90, fill: '#6366F1' },
  { name: 'Male', value: 56, fill: '#3B82F6' },
  { name: 'Female', value: 72, fill: '#EC4899' },
];

const bedOccupancy = [
  { name: 'Emergency', occ: 88, fill: '#EF4444' },
  { name: 'ICU', occ: 91, fill: '#F97316' },
  { name: 'General', occ: 82, fill: '#F59E0B' },
  { name: 'Semi Pvt', occ: 74, fill: '#10B981' },
  { name: 'Private', occ: 67, fill: '#0EA5E9' },
];

const recentActivity = [
  { text: 'Dr. Rahul Sharma completed consultation', sub: 'Priya Sharma · Cardiology', time: '5 min ago', type: 'completed' },
  { text: 'Girish Malhotra admitted to ICU', sub: 'ADM-2026-00486 · Stroke', time: '12 min ago', type: 'admission' },
  { text: 'CBC report uploaded for Kavitha Nair', sub: 'LAB-2026-08249 · Result Ready', time: '18 min ago', type: 'lab' },
  { text: 'Payment ₹20,000 received', sub: 'INV-2026-04921 · Arjun Patel', time: '25 min ago', type: 'payment' },
  { text: 'New patient registered', sub: 'Pooja Kapoor · MED-2026-001306', time: '32 min ago', type: 'patient' },
  { text: 'Emergency case arrived', sub: 'Trauma patient · ER-1 Bed 01', time: '45 min ago', type: 'emergency' },
];

const activityColors: Record<string, string> = {
  completed: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400',
  admission: 'bg-sky-100 text-sky-600 dark:bg-sky-950 dark:text-sky-400',
  lab: 'bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-400',
  payment: 'bg-teal-100 text-teal-600 dark:bg-teal-950 dark:text-teal-400',
  patient: 'bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400',
  emergency: 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400',
};
const activityDots: Record<string, string> = {
  completed: 'bg-emerald-500', admission: 'bg-sky-500', lab: 'bg-violet-500',
  payment: 'bg-teal-500', patient: 'bg-blue-500', emergency: 'bg-red-500',
};

const weeklyApts = [
  { day: 'Mon', apts: 7 }, { day: 'Tue', apts: 9 }, { day: 'Wed', apts: 6 },
  { day: 'Thu', apts: 10 }, { day: 'Fri', apts: 8 }, { day: 'Sat', apts: 5 }, { day: 'Sun', apts: 3 },
];
const ageDistribution = [
  { name: 'Pediatric', value: 15, fill: '#0EA5E9' },
  { name: 'Adult', value: 52, fill: '#6366F1' },
  { name: 'Senior', value: 33, fill: '#10B981' },
];
const aptStatusData = [
  { name: 'Completed', value: 96, fill: '#10B981' },
  { name: 'Scheduled', value: 24, fill: '#0EA5E9' },
  { name: 'Cancelled', value: 5, fill: '#EF4444' },
  { name: 'No Show', value: 3, fill: '#94A3B8' },
];
const monthlyRevenue = [
  { month: 'Apr', revenue: 4200000 }, { month: 'May', revenue: 4800000 },
  { month: 'Jun', revenue: 5100000 }, { month: 'Jul', revenue: 5800000 },
  { month: 'Aug', revenue: 6200000 }, { month: 'Sep', revenue: 4820000 },
];
const deptHeadcount = [
  { dept: 'Cardiology', count: 12 }, { dept: 'Orthopedics', count: 8 },
  { dept: 'Nursing', count: 18 }, { dept: 'Laboratory', count: 10 },
  { dept: 'Pharmacy', count: 8 }, { dept: 'Admin', count: 14 }, { dept: 'Others', count: 17 },
];
const pharmacySales = [
  { cat: 'Tablets', val: 48 }, { cat: 'Injections', val: 22 }, { cat: 'Syrups', val: 15 },
  { cat: 'Capsules', val: 10 }, { cat: 'Others', val: 5 },
];
const labWorkflow = [
  { label: 'Ordered', count: 8, color: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' },
  { label: 'Sample Collected', count: 5, color: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400' },
  { label: 'Processing', count: 3, color: 'bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-400' },
  { label: 'Result Ready', count: 4, color: 'bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-400' },
  { label: 'Report Released', count: 15, color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400' },
];

const nursePatients = [
  { name: 'Arjun Patel', room: 'ICU-02', condition: 'Critical', bp: '160/100', spo2: 91, pulse: 112, abnormal: true },
  { name: 'Priya Sharma', room: 'Gen-14', condition: 'Stable', bp: '120/80', spo2: 98, pulse: 76, abnormal: false },
  { name: 'Kavitha Nair', room: 'ICU-05', condition: 'Critical', bp: '175/110', spo2: 88, pulse: 124, abnormal: true },
  { name: 'Rohit Verma', room: 'Pvt-08', condition: 'Recovering', bp: '130/85', spo2: 96, pulse: 82, abnormal: false },
  { name: 'Sunita Devi', room: 'Gen-22', condition: 'Stable', bp: '118/78', spo2: 99, pulse: 70, abnormal: false },
  { name: 'Anil Kumar', room: 'ICU-03', condition: 'Critical', bp: '155/105', spo2: 90, pulse: 108, abnormal: true },
];

const nurseTasks = [
  { time: '07:00', task: 'Morning vitals check', done: true },
  { time: '08:00', task: 'Administer morning medications', done: true },
  { time: '09:30', task: 'Wound dressing – Anil Kumar', done: false },
  { time: '11:00', task: 'IV drip change – Kavitha Nair', done: false },
  { time: '13:00', task: 'Post-lunch medications', done: false },
  { time: '15:00', task: 'Afternoon vitals check', done: false },
];

const revPeriods = ['7 Days', '30 Days', '3 Months', '6 Months'];

// ── Helpers ──────────────────────────────────────────────────────────────────────
function fmtRev(v: number) {
  if (v >= 1e6) return `₹${(v / 1e5).toFixed(1)}L`;
  if (v >= 1e3) return `₹${(v / 1e3).toFixed(0)}K`;
  return `₹${v}`;
}

const TOOLTIP_STYLE = { background: '#0F172A', border: '1px solid #1E293B', borderRadius: 10, fontSize: 12 };

function SectionHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100 text-[15px]">{title}</h2>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </div>
  );
}

function QBtn({ primary, children, onClick }: { primary?: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 h-8 px-3 text-xs font-medium rounded-lg transition ${
        primary
          ? 'bg-sky-600 hover:bg-sky-700 text-white'
          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
      }`}
    >
      {children}
    </button>
  );
}

function GreetingHeader({
  greeting, subtitle, children,
}: { greeting: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">{greeting}</h1>
        {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

// ── Admin Dashboard ───────────────────────────────────────────────────────────────
function AdminDashboard() {
  const { navigate, toast } = useApp();
  const [revPeriod, setRevPeriod] = useState('7 Days');
  const revData = revDataMap[revPeriod];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="space-y-6">
      <GreetingHeader
        greeting={`${greeting}, Administrator 👋`}
        subtitle="Here's what's happening at Medicare Hospital today."
      >
        <QBtn primary onClick={() => { navigate('patients'); setTimeout(() => toast('Opening patient registration form'), 100); }}>
          <Plus size={13} /> Register Patient
        </QBtn>
        <QBtn onClick={() => navigate('appointments')}><Plus size={13} /> Book Appointment</QBtn>
        <QBtn onClick={() => navigate('ipd')}><Plus size={13} /> New Admission</QBtn>
        <QBtn onClick={() => navigate('billing')}><Plus size={13} /> Create Invoice</QBtn>
      </GreetingHeader>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard title="Total Patients" value="12,845" sub="All registered" icon={<Users size={18} />} color="sky" trend={{ value: '8.4%', up: true }} />
        <KPICard title="Today's Appointments" value="128" sub="34 completed" icon={<Calendar size={18} />} color="violet" />
        <KPICard title="Today's Admissions" value="24" sub="18 active" icon={<BedDouble size={18} />} color="teal" trend={{ value: '3.2%', up: true }} />
        <KPICard title="Available Beds" value="47" sub="72% occupancy" icon={<BedDouble size={18} />} color="emerald" trend={{ value: '2.1%', up: false }} />
        <KPICard title="Doctors On Duty" value="18" sub="3 departments" icon={<Stethoscope size={18} />} color="indigo" />
        <KPICard title="Pending Bills" value="₹4.82L" sub="32 invoices" icon={<Receipt size={18} />} color="amber" />
        <KPICard title="Pharmacy Sales" value="₹86,420" sub="Today" icon={<Pill size={18} />} color="rose" trend={{ value: '12.5%', up: true }} />
        <KPICard title="Lab Tests" value="186" sub="24 pending" icon={<FlaskConical size={18} />} color="orange" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100">Revenue Overview</h2>
              <p className="text-xs text-slate-400 mt-0.5">Total revenue by period</p>
            </div>
            <div className="flex gap-1">
              {revPeriods.map(p => (
                <button key={p} onClick={() => setRevPeriod(p)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition ${revPeriod === p ? 'bg-sky-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.06} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickFormatter={fmtRev} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v: any) => [fmtRev(Number(v)), 'Revenue']} contentStyle={TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="revenue" stroke="#0EA5E9" strokeWidth={2} fill="url(#revGrad)" dot={false} activeDot={{ r: 4, fill: '#0EA5E9' }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100 mb-1">Appointments</h2>
          <p className="text-xs text-slate-400 mb-5">Today's status breakdown</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={aptData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.06} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {aptData.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100 mb-1">Bed Occupancy</h2>
          <p className="text-xs text-slate-400 mb-5">Real-time ward occupancy rates</p>
          <div className="space-y-3">
            {bedOccupancy.map(b => (
              <div key={b.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-700 dark:text-slate-300">{b.name}</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{b.occ}%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${b.occ}%`, background: b.fill }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100 mb-1">Patient Statistics</h2>
          <p className="text-xs text-slate-400 mb-3">Today's patient breakdown</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={patientDonut} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={3} dataKey="value">
                {patientDonut.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {patientDonut.map(d => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: d.fill }} />
                <span className="text-xs text-slate-500 dark:text-slate-400">{d.name}: {d.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent activity */}
      <Card>
        <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100 mb-4">Recent Activity</h2>
        <div className="space-y-0">
          {recentActivity.map((a, i) => (
            <div key={i} className="flex items-start gap-3 py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${activityColors[a.type]}`}>
                <div className={`w-2 h-2 rounded-full ${activityDots[a.type]}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{a.text}</p>
                <p className="text-xs text-slate-400 mt-0.5">{a.sub}</p>
              </div>
              <span className="text-xs text-slate-400 shrink-0">{a.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ── Doctor Dashboard ──────────────────────────────────────────────────────────────
function DoctorDashboard() {
  const { state, navigate } = useApp();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  const myApts = state.appointments
    .filter(a => a.doctor === 'Dr. Rahul Sharma')
    .slice(0, 6);

  const aptTypeBadge = (type: string) => {
    const map: Record<string, 'blue' | 'yellow' | 'red' | 'gray'> = {
      'OPD': 'blue', 'Follow-up': 'yellow', 'Emergency': 'red', 'Teleconsult': 'gray',
    };
    return <Badge label={type} variant={map[type] ?? 'gray'} />;
  };

  return (
    <div className="space-y-6">
      <GreetingHeader
        greeting={`${greeting}, Dr. Rahul Sharma 👋`}
        subtitle="You have 5 patients waiting in OPD. Stay on top of your schedule."
      >
        <QBtn primary onClick={() => navigate('opd')}><ClipboardList size={13} /> Start OPD Queue</QBtn>
        <QBtn onClick={() => navigate('prescriptions')}><FileText size={13} /> Write Prescription</QBtn>
      </GreetingHeader>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard title="Today's Appointments" value="8" sub="All time slots" icon={<Calendar size={18} />} color="sky" />
        <KPICard title="Completed" value="3" sub="This morning" icon={<CheckCircle size={18} />} color="emerald" />
        <KPICard title="Pending Consult" value="5" sub="In queue" icon={<ClipboardList size={18} />} color="violet" />
        <KPICard title="Prescriptions Today" value="12" sub="Written today" icon={<FileText size={18} />} color="teal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Today's schedule */}
        <Card className="lg:col-span-2">
          <SectionHeader title="Today's Schedule" sub="Your appointments for September 4, 2026" />
          <div className="space-y-0">
            {myApts.length > 0 ? myApts.map((apt) => (
              <div key={apt.id} className="flex items-center gap-3 py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                <div className="w-16 shrink-0">
                  <p className="text-xs font-mono-data font-semibold text-slate-700 dark:text-slate-300">{apt.time}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{apt.patient}</p>
                  <p className="text-xs text-slate-400 font-mono-data">{apt.id}</p>
                </div>
                <div className="shrink-0">{aptTypeBadge(apt.type)}</div>
                <div className="shrink-0"><AppointmentStatusBadge status={apt.status} /></div>
              </div>
            )) : (
              // Fallback static schedule
              [
                { time: '09:00', name: 'Priya Sharma', id: 'APT-001', type: 'OPD', status: 'Completed' },
                { time: '09:30', name: 'Arjun Patel', id: 'APT-002', type: 'Follow-up', status: 'Completed' },
                { time: '10:00', name: 'Kavitha Nair', id: 'APT-003', type: 'OPD', status: 'In Consultation' },
                { time: '10:30', name: 'Rohit Verma', id: 'APT-004', type: 'OPD', status: 'Checked-in' },
                { time: '11:00', name: 'Sunita Devi', id: 'APT-005', type: 'Emergency', status: 'Scheduled' },
                { time: '11:30', name: 'Anil Kumar', id: 'APT-006', type: 'Follow-up', status: 'Scheduled' },
              ].map((apt) => (
                <div key={apt.id} className="flex items-center gap-3 py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                  <div className="w-16 shrink-0">
                    <p className="text-xs font-mono-data font-semibold text-slate-700 dark:text-slate-300">{apt.time}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{apt.name}</p>
                    <p className="text-xs text-slate-400 font-mono-data">{apt.id}</p>
                  </div>
                  <div className="shrink-0">{aptTypeBadge(apt.type)}</div>
                  <div className="shrink-0"><AppointmentStatusBadge status={apt.status} /></div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Age distribution donut */}
        <Card>
          <SectionHeader title="Patient Age Distribution" sub="Your patients breakdown" />
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={ageDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={3} dataKey="value">
                {ageDistribution.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-3">
            {ageDistribution.map(d => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: d.fill }} />
                  <span className="text-xs text-slate-500 dark:text-slate-400">{d.name}</span>
                </div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{d.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Weekly chart */}
      <Card>
        <SectionHeader title="This Week's Appointments" sub="Mon – Sun · appointments seen" />
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={weeklyApts} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.06} />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <Tooltip formatter={(v: any) => [v, 'Appointments']} contentStyle={TOOLTIP_STYLE} />
            <Bar dataKey="apts" fill="#6366F1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

// ── Receptionist Dashboard ────────────────────────────────────────────────────────
function ReceptionistDashboard() {
  const { state, navigate, toast } = useApp();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const queueApts = state.appointments.slice(0, 8);

  return (
    <div className="space-y-6">
      <GreetingHeader
        greeting={`${greeting}, Reception 👋`}
        subtitle="Manage patient check-ins and today's appointment queue."
      >
        <QBtn primary onClick={() => navigate('patients')}><Plus size={13} /> Register Patient</QBtn>
        <QBtn onClick={() => navigate('appointments')}><Calendar size={13} /> Book Appointment</QBtn>
        <QBtn onClick={() => toast('Check-in panel opening...')}><CheckCircle size={13} /> Check-in Patient</QBtn>
      </GreetingHeader>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard title="Today's Appointments" value="128" sub="All booked" icon={<Calendar size={18} />} color="sky" />
        <KPICard title="Pending Check-in" value="34" sub="Awaiting arrival" icon={<AlertTriangle size={18} />} color="amber" />
        <KPICard title="Registered Today" value="8" sub="New patients" icon={<Users size={18} />} color="emerald" />
        <KPICard title="Pending Bills" value="12" sub="Unpaid invoices" icon={<Receipt size={18} />} color="rose" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Queue table */}
        <Card className="lg:col-span-2" padding={false}>
          <div className="p-5 pb-0">
            <SectionHeader title="Appointment Queue" sub="Today's patient list — token order" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  {['Token', 'Patient', 'Doctor', 'Time', 'Status', ''].map(h => (
                    <th key={h} className="px-4 py-2.5 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wide bg-slate-50 dark:bg-slate-800/40">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {queueApts.map(apt => (
                  <tr key={apt.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="px-4 py-3">
                      <span className="font-mono-data text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-1.5 py-0.5 rounded">#{apt.tokenNo}</span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200 max-w-[120px] truncate">{apt.patient}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs max-w-[100px] truncate">{apt.doctor}</td>
                    <td className="px-4 py-3 font-mono-data text-xs text-slate-600 dark:text-slate-400">{apt.time}</td>
                    <td className="px-4 py-3"><AppointmentStatusBadge status={apt.status} /></td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toast(`Calling token #${apt.tokenNo}`)}
                        className="h-7 px-2.5 text-xs font-medium rounded-md bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 hover:bg-sky-100 dark:hover:bg-sky-900 transition"
                      >
                        Call
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Status donut */}
        <Card>
          <SectionHeader title="Appointment Status" sub="Today's breakdown" />
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={aptStatusData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={3} dataKey="value">
                {aptStatusData.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-3">
            {aptStatusData.map(d => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: d.fill }} />
                  <span className="text-xs text-slate-500 dark:text-slate-400">{d.name}</span>
                </div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{d.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Nurse Dashboard ───────────────────────────────────────────────────────────────
function NurseDashboard() {
  const { navigate, toast } = useApp();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="space-y-6">
      <GreetingHeader
        greeting={`${greeting}, Nurse 👋`}
        subtitle="3 critical patients need immediate attention. Check vitals first."
      >
        <QBtn primary onClick={() => navigate('nursing')}><Heart size={13} /> Update Vitals</QBtn>
        <QBtn onClick={() => toast('Assignments panel opening...')}><ClipboardList size={13} /> View Assignments</QBtn>
      </GreetingHeader>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard title="Assigned Patients" value="6" sub="Your ward" icon={<Users size={18} />} color="rose" />
        <KPICard title="Critical Patients" value="3" sub="Needs attention" icon={<AlertTriangle size={18} />} color="rose" />
        <KPICard title="Vitals Pending" value="8" sub="Not yet recorded" icon={<Activity size={18} />} color="amber" />
        <KPICard title="Medications Due" value="12" sub="Next 2 hours" icon={<Pill size={18} />} color="violet" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Vitals grid */}
        <div className="lg:col-span-2">
          <SectionHeader title="Patient Vitals Summary" sub="Highlight: abnormal readings in red" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {nursePatients.map(p => (
              <div key={p.name} className={`bg-white dark:bg-slate-900 border rounded-xl p-4 ${p.abnormal ? 'border-red-200 dark:border-red-900' : 'border-slate-200 dark:border-slate-800'}`}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{p.name}</p>
                    <p className="text-xs text-slate-400">{p.room}</p>
                  </div>
                  <Badge
                    label={p.condition}
                    variant={p.condition === 'Critical' ? 'red' : p.condition === 'Stable' ? 'green' : 'yellow'}
                    dot
                  />
                </div>
                <div className="grid grid-cols-3 gap-2 mt-3">
                  <div className={`text-center p-1.5 rounded-lg ${p.abnormal ? 'bg-red-50 dark:bg-red-950/40' : 'bg-slate-50 dark:bg-slate-800'}`}>
                    <p className={`text-xs font-bold font-mono-data ${p.abnormal ? 'text-red-600 dark:text-red-400' : 'text-slate-700 dark:text-slate-300'}`}>{p.bp}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">BP</p>
                  </div>
                  <div className={`text-center p-1.5 rounded-lg ${p.spo2 < 94 ? 'bg-red-50 dark:bg-red-950/40' : 'bg-slate-50 dark:bg-slate-800'}`}>
                    <p className={`text-xs font-bold font-mono-data ${p.spo2 < 94 ? 'text-red-600 dark:text-red-400' : 'text-slate-700 dark:text-slate-300'}`}>{p.spo2}%</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">SpO₂</p>
                  </div>
                  <div className={`text-center p-1.5 rounded-lg ${p.pulse > 100 ? 'bg-red-50 dark:bg-red-950/40' : 'bg-slate-50 dark:bg-slate-800'}`}>
                    <p className={`text-xs font-bold font-mono-data ${p.pulse > 100 ? 'text-red-600 dark:text-red-400' : 'text-slate-700 dark:text-slate-300'}`}>{p.pulse}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Pulse</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task schedule */}
        <Card>
          <SectionHeader title="Today's Tasks" sub="Scheduled nursing tasks" />
          <div className="space-y-0">
            {nurseTasks.map((task, i) => (
              <div key={i} className="flex items-start gap-3 py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${task.done ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium ${task.done ? 'text-slate-400 line-through' : 'text-slate-700 dark:text-slate-300'}`}>{task.task}</p>
                  <p className="text-[11px] font-mono-data text-slate-400 mt-0.5">{task.time}</p>
                </div>
                {task.done && <span className="text-[10px] text-emerald-500 font-semibold shrink-0">Done</span>}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Lab Technician Dashboard ──────────────────────────────────────────────────────
function LabDashboard() {
  const { state, navigate, toast } = useApp();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const pendingOrders = state.labOrders.slice(0, 6);

  return (
    <div className="space-y-6">
      <GreetingHeader
        greeting={`${greeting}, Lab Team 👋`}
        subtitle="8 tests pending. 4 reports ready to release."
      >
        <QBtn primary onClick={() => navigate('laboratory')}><FlaskConical size={13} /> Collect Sample</QBtn>
        <QBtn onClick={() => toast('Entering results...')}><FileText size={13} /> Enter Results</QBtn>
      </GreetingHeader>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard title="Pending Tests" value="8" sub="Awaiting action" icon={<FlaskConical size={18} />} color="amber" />
        <KPICard title="Sample Collection" value="5" sub="In progress" icon={<Activity size={18} />} color="sky" />
        <KPICard title="Processing" value="3" sub="In analyzer" icon={<AlertTriangle size={18} />} color="violet" />
        <KPICard title="Results Ready" value="4" sub="To be released" icon={<CheckCircle size={18} />} color="emerald" />
      </div>

      {/* Lab workflow pipeline */}
      <div>
        <SectionHeader title="Lab Workflow Pipeline" sub="Click a stage to navigate to laboratory" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {labWorkflow.map((stage) => (
            <button
              key={stage.label}
              onClick={() => navigate('laboratory')}
              className={`${stage.color} rounded-xl p-4 text-center hover:opacity-90 transition-opacity border border-transparent hover:border-current/10`}
            >
              <p className="text-2xl font-display font-bold">{stage.count}</p>
              <p className="text-xs font-medium mt-1 leading-tight">{stage.label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Pending orders table */}
      <Card padding={false}>
        <div className="p-5 pb-0">
          <SectionHeader title="Pending Lab Orders" sub="Ordered, sample collected, and processing" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                {['Order ID', 'Patient', 'Tests', 'Priority', 'Status', 'Doctor'].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wide bg-slate-50 dark:bg-slate-800/40">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pendingOrders.map(order => (
                <tr key={order.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/30">
                  <td className="px-4 py-3"><span className="font-mono-data text-xs text-sky-600 dark:text-sky-400">{order.id}</span></td>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">{order.patient}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs max-w-[140px] truncate">{order.tests.join(', ')}</td>
                  <td className="px-4 py-3"><PriorityBadge priority={order.priority} /></td>
                  <td className="px-4 py-3"><LabStatusBadge status={order.status} /></td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs">{order.doctor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ── Pharmacist Dashboard ──────────────────────────────────────────────────────────
function PharmacistDashboard() {
  const { state, navigate } = useApp();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const lowStockMeds = state.medicines
    .filter(m => m.status === 'Low Stock' || m.status === 'Out of Stock')
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <GreetingHeader
        greeting={`${greeting}, Pharmacist 👋`}
        subtitle="5 items are low on stock. Review before dispensing."
      >
        <QBtn primary onClick={() => navigate('pharmacy')}><Plus size={13} /> New Sale</QBtn>
        <QBtn onClick={() => navigate('prescriptions')}><FileText size={13} /> View Prescriptions</QBtn>
      </GreetingHeader>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard title="Today's Sales" value="₹18,420" sub="Revenue today" icon={<Receipt size={18} />} color="emerald" trend={{ value: '6.2%', up: true }} />
        <KPICard title="Prescriptions Pending" value="7" sub="Awaiting fulfilment" icon={<FileText size={18} />} color="amber" />
        <KPICard title="Low Stock Items" value="5" sub="Need reorder" icon={<AlertTriangle size={18} />} color="rose" />
        <KPICard title="Items Dispensed" value="124" sub="Today" icon={<Pill size={18} />} color="teal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Low stock alerts */}
        <Card className="lg:col-span-2">
          <SectionHeader title="Low Stock Alerts" sub="Items requiring immediate reorder" />
          <div className="space-y-2">
            {lowStockMeds.length > 0 ? lowStockMeds.map(med => (
              <div key={med.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="w-9 h-9 rounded-lg bg-rose-100 dark:bg-rose-950 flex items-center justify-center shrink-0">
                  <Pill size={16} className="text-rose-600 dark:text-rose-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{med.name}</p>
                  <p className="text-xs text-slate-400">{med.category} · {med.unit}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold font-mono-data text-slate-700 dark:text-slate-300">{med.stock}</p>
                  <p className="text-[10px] text-slate-400">in stock</p>
                </div>
                <StockBadge status={med.status} />
              </div>
            )) : (
              [
                { name: 'Amoxicillin 500mg', cat: 'Antibiotics', stock: 12, status: 'Low Stock' },
                { name: 'Metformin 1000mg', cat: 'Antidiabetic', stock: 0, status: 'Out of Stock' },
                { name: 'Atorvastatin 20mg', cat: 'Cardiac', stock: 8, status: 'Low Stock' },
                { name: 'Paracetamol 650mg', cat: 'Analgesic', stock: 25, status: 'Low Stock' },
                { name: 'Omeprazole 20mg', cat: 'GI', stock: 0, status: 'Out of Stock' },
              ].map((med, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <div className="w-9 h-9 rounded-lg bg-rose-100 dark:bg-rose-950 flex items-center justify-center shrink-0">
                    <Pill size={16} className="text-rose-600 dark:text-rose-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{med.name}</p>
                    <p className="text-xs text-slate-400">{med.cat}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold font-mono-data text-slate-700 dark:text-slate-300">{med.stock}</p>
                    <p className="text-[10px] text-slate-400">in stock</p>
                  </div>
                  <StockBadge status={med.status as any} />
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Sales by category */}
        <Card>
          <SectionHeader title="Sales by Category" sub="Today · % of total volume" />
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={pharmacySales} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.06} horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="cat" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} width={70} />
              <Tooltip formatter={(v: any) => [`${v}%`, 'Share']} contentStyle={TOOLTIP_STYLE} />
              <Bar dataKey="val" fill="#10B981" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

// ── Accountant Dashboard ──────────────────────────────────────────────────────────
function AccountantDashboard() {
  const { state, navigate } = useApp();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const recentInvoices = state.invoices.slice(0, 8);

  return (
    <div className="space-y-6">
      <GreetingHeader
        greeting={`${greeting}, Accounts 👋`}
        subtitle="₹9.0L in pending collections. 8 invoices are overdue."
      >
        <QBtn primary onClick={() => navigate('billing')}><Plus size={13} /> Create Invoice</QBtn>
        <QBtn onClick={() => navigate('reports')}><BarChart3 size={13} /> View Reports</QBtn>
      </GreetingHeader>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard title="Today's Revenue" value="₹4.82L" sub="Collected today" icon={<Receipt size={18} />} color="emerald" trend={{ value: '11.2%', up: true }} />
        <KPICard title="Pending Collections" value="₹9.0L" sub="Outstanding" icon={<AlertTriangle size={18} />} color="amber" />
        <KPICard title="Invoices Today" value="24" sub="Generated" icon={<FileText size={18} />} color="sky" />
        <KPICard title="Overdue Invoices" value="8" sub="Past due date" icon={<AlertTriangle size={18} />} color="rose" />
      </div>

      {/* Revenue chart */}
      <Card>
        <SectionHeader title="Monthly Revenue" sub="Apr – Sep 2026" />
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={monthlyRevenue} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="accRevGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.06} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickFormatter={fmtRev} axisLine={false} tickLine={false} />
            <Tooltip formatter={(v: any) => [fmtRev(Number(v)), 'Revenue']} contentStyle={TOOLTIP_STYLE} />
            <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} fill="url(#accRevGrad)" dot={false} activeDot={{ r: 4, fill: '#10B981' }} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Recent invoices table */}
      <Card padding={false}>
        <div className="p-5 pb-0">
          <SectionHeader title="Recent Invoices" sub="Latest billing activity" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                {['Invoice ID', 'Patient', 'Amount', 'Paid', 'Balance', 'Status'].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wide bg-slate-50 dark:bg-slate-800/40">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentInvoices.map(inv => (
                <tr key={inv.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/30">
                  <td className="px-4 py-3"><span className="font-mono-data text-xs text-emerald-600 dark:text-emerald-400">{inv.id}</span></td>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">{inv.patient}</td>
                  <td className="px-4 py-3 font-mono-data text-xs text-slate-700 dark:text-slate-300">₹{inv.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 font-mono-data text-xs text-emerald-600 dark:text-emerald-400">₹{inv.paid.toLocaleString()}</td>
                  <td className="px-4 py-3 font-mono-data text-xs text-amber-600 dark:text-amber-400">₹{inv.balance.toLocaleString()}</td>
                  <td className="px-4 py-3"><InvoiceStatusBadge status={inv.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ── HR Manager Dashboard ──────────────────────────────────────────────────────────
function HRDashboard() {
  const { state, navigate } = useApp();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const staffList = state.staff.slice(0, 8);

  const staffStatusBadge = (status: string) => {
    const map: Record<string, 'green' | 'yellow' | 'gray'> = {
      'Active': 'green', 'On Leave': 'yellow', 'Inactive': 'gray',
    };
    return <Badge label={status} variant={map[status] ?? 'gray'} dot />;
  };

  return (
    <div className="space-y-6">
      <GreetingHeader
        greeting={`${greeting}, HR Team 👋`}
        subtitle="4 new joinings this month. 6 staff members on leave today."
      >
        <QBtn primary onClick={() => navigate('staff')}><UserCheck size={13} /> Add Staff</QBtn>
        <QBtn onClick={() => navigate('activity-log')}><Activity size={13} /> View Activity</QBtn>
      </GreetingHeader>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard title="Total Staff" value="87" sub="All departments" icon={<Users size={18} />} color="sky" />
        <KPICard title="Active Today" value="74" sub="On duty" icon={<CheckCircle size={18} />} color="emerald" />
        <KPICard title="On Leave" value="6" sub="Approved leaves" icon={<Bell size={18} />} color="amber" />
        <KPICard title="New Joinings" value="4" sub="This month" icon={<UserCheck size={18} />} color="violet" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Dept headcount chart */}
        <Card>
          <SectionHeader title="Dept. Headcount" sub="Staff by department" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={deptHeadcount} layout="vertical" margin={{ top: 0, right: 10, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.06} horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="dept" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} width={72} />
              <Tooltip formatter={(v: any) => [v, 'Staff']} contentStyle={TOOLTIP_STYLE} />
              <Bar dataKey="count" fill="#6366F1" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Staff table */}
        <Card className="lg:col-span-2" padding={false}>
          <div className="p-5 pb-0">
            <SectionHeader title="Staff Directory" sub="Recent employee records" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  {['Emp ID', 'Name', 'Department', 'Designation', 'Status'].map(h => (
                    <th key={h} className="px-4 py-2.5 text-left text-[11px] font-semibold text-slate-400 uppercase tracking-wide bg-slate-50 dark:bg-slate-800/40">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {staffList.map(s => (
                  <tr key={s.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="px-4 py-3"><span className="font-mono-data text-xs text-sky-600 dark:text-sky-400">{s.empId}</span></td>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">{s.name}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs">{s.department}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs">{s.designation}</td>
                    <td className="px-4 py-3">{staffStatusBadge(s.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Main Dashboard ────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const { state } = useApp();
  const role: Role = state.role;

  switch (role) {
    case 'Super Admin':
    case 'Hospital Admin':
      return <AdminDashboard />;
    case 'Doctor':
      return <DoctorDashboard />;
    case 'Receptionist':
      return <ReceptionistDashboard />;
    case 'Nurse':
      return <NurseDashboard />;
    case 'Lab Technician':
      return <LabDashboard />;
    case 'Pharmacist':
      return <PharmacistDashboard />;
    case 'Accountant':
      return <AccountantDashboard />;
    case 'HR Manager':
      return <HRDashboard />;
    default:
      return <AdminDashboard />;
  }
}
