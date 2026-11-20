import React, { useState } from 'react';
import {
  Building2, Bell, Shield, CreditCard, Percent, Users, Settings as SettingsIcon,
  User, ChevronRight, Menu as MenuIcon, X,
} from 'lucide-react';
import { PageHeader, Card, Btn, Input } from '../components/UI';
import { useApp } from '../context';

const SECTIONS = [
  { id: 'hospital',       label: 'Hospital Profile',      icon: Building2 },
  { id: 'departments',    label: 'Departments',            icon: Users },
  { id: 'charges',        label: 'Consultation Charges',   icon: CreditCard },
  { id: 'billing',        label: 'Billing Settings',       icon: CreditCard },
  { id: 'taxes',          label: 'Taxes & GST',            icon: Percent },
  { id: 'notifications',  label: 'Notifications',          icon: Bell },
  { id: 'system',         label: 'System',                 icon: SettingsIcon },
  { id: 'profile',        label: 'My Profile',             icon: User },
];

const DEPTS = [
  { name: 'Cardiology',   head: 'Dr. Rahul Sharma',  beds: 24, charge: 1500 },
  { name: 'Orthopedics',  head: 'Dr. Amit Verma',    beds: 18, charge: 1000 },
  { name: 'Gynecology',   head: 'Dr. Priya Mehta',   beds: 16, charge: 900  },
  { name: 'Nephrology',   head: 'Dr. Sanjay Gupta',  beds: 12, charge: 1500 },
  { name: 'Neurology',    head: 'Dr. Sunil Kapoor',  beds: 14, charge: 2000 },
  { name: 'Pediatrics',   head: 'Dr. Anjali Desai',  beds: 20, charge: 800  },
];

// ── Section: Hospital Profile ──────────────────────────────────────────────────
function HospitalProfile({ onSave }: { onSave: () => void }) {
  const [hospital, setHospital] = useState({
    name: 'Medicare Hospital',
    tagline: 'A Unit of Medicare Health Pvt. Ltd.',
    address: 'Sector 44, Gurgaon, Haryana - 122003',
    phone: '0124-456-7890',
    email: 'info@medicare.in',
    gstin: '06AABCM1234A1Z5',
    website: 'www.medicare.in',
  });

  const set = (k: string) => (v: string) => setHospital(h => ({ ...h, [k]: v }));

  return (
    <div className="space-y-5">
      {/* Logo & name row */}
      <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-sky-50 to-indigo-50 dark:from-sky-950/40 dark:to-indigo-950/40 rounded-xl border border-sky-100 dark:border-sky-900">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sky-500 to-sky-700 flex items-center justify-center shadow-md shrink-0">
          <Building2 size={24} className="text-white" />
        </div>
        <div>
          <p className="font-display font-bold text-slate-900 dark:text-slate-100">{hospital.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{hospital.tagline}</p>
        </div>
        <button className="ml-auto text-xs text-sky-600 hover:text-sky-700 font-medium border border-sky-200 dark:border-sky-800 px-3 py-1.5 rounded-lg hover:bg-sky-50 dark:hover:bg-sky-950 transition-colors">
          Change Logo
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Hospital Name" value={hospital.name} onChange={set('name')} className="sm:col-span-2" />
        <Input label="Tagline / Description" value={hospital.tagline} onChange={set('tagline')} className="sm:col-span-2" />
        <Input label="Address" value={hospital.address} onChange={set('address')} className="sm:col-span-2" />
        <Input label="Phone" value={hospital.phone} onChange={set('phone')} />
        <Input label="Email" value={hospital.email} onChange={set('email')} />
        <Input label="GSTIN" value={hospital.gstin} onChange={set('gstin')} />
        <Input label="Website" value={hospital.website} onChange={set('website')} />
      </div>
      <div className="flex justify-end">
        <Btn onClick={onSave}>Save Changes</Btn>
      </div>
    </div>
  );
}

// ── Section: Departments ───────────────────────────────────────────────────────
function Departments() {
  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-sm min-w-[480px]">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50">
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Department</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide hidden sm:table-cell">Head</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Beds</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">OPD Charge</th>
            </tr>
          </thead>
          <tbody>
            {DEPTS.map(d => (
              <tr key={d.name} className="border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                  {d.name}
                  <p className="text-xs text-slate-400 sm:hidden mt-0.5">{d.head}</p>
                </td>
                <td className="px-4 py-3 text-slate-500 dark:text-slate-400 text-xs hidden sm:table-cell">{d.head}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{d.beds}</td>
                <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">₹{d.charge.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Section: Charges ───────────────────────────────────────────────────────────
function ConsultationCharges({ onSave }: { onSave: () => void }) {
  return (
    <div className="space-y-1">
      {DEPTS.map(d => (
        <div key={d.name} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300 sm:w-44">{d.name}</span>
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-sm">₹</span>
            <input
              type="number"
              defaultValue={d.charge}
              className="h-9 w-32 px-3 border border-slate-200 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
            />
            <span className="text-xs text-slate-400">per consultation</span>
          </div>
        </div>
      ))}
      <div className="flex justify-end pt-4">
        <Btn onClick={onSave}>Save Charges</Btn>
      </div>
    </div>
  );
}

// ── Section: Taxes ─────────────────────────────────────────────────────────────
function TaxesGST({ onSave }: { onSave: () => void }) {
  const taxes = [
    { label: 'OPD Consultation Tax',    val: '0%',  note: 'Health services exempt' },
    { label: 'IPD Ward Charges Tax',    val: '5%',  note: 'GST slab B' },
    { label: 'Lab Tests Tax',           val: '18%', note: 'Diagnostic services' },
    { label: 'Pharmacy Tax',            val: '5%',  note: 'Essential medicines' },
    { label: 'Surgical Procedures Tax', val: '12%', note: 'Procedure charges' },
  ];

  return (
    <div className="space-y-1">
      {taxes.map(t => (
        <div key={t.label} className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800 last:border-0 gap-4">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t.label}</p>
            <p className="text-xs text-slate-400 mt-0.5">{t.note}</p>
          </div>
          <span className="text-sm font-bold text-sky-600 dark:text-sky-400 shrink-0">{t.val}</span>
        </div>
      ))}
      <div className="flex justify-end pt-4">
        <Btn onClick={onSave}>Save Tax Settings</Btn>
      </div>
    </div>
  );
}

// ── Notifications settings ──────────────────────────────────────────────────────
function NotificationsSettings({ onSave }: { onSave: () => void }) {
  const [settings, setSettings] = useState({
    emailAlerts: true, smsAlerts: false, emergencyAlerts: true,
    labReports: true, appointmentReminders: true, billingAlerts: false,
  });
  const toggle = (k: keyof typeof settings) => setSettings(s => ({ ...s, [k]: !s[k] }));

  const rows = [
    { k: 'emailAlerts',           label: 'Email Alerts',           sub: 'Send system alerts via email' },
    { k: 'smsAlerts',             label: 'SMS Notifications',       sub: 'Send SMS to staff and patients' },
    { k: 'emergencyAlerts',       label: 'Emergency Alerts',        sub: 'Immediate ER and critical notifications' },
    { k: 'labReports',            label: 'Lab Report Ready',        sub: 'Notify when reports are released' },
    { k: 'appointmentReminders',  label: 'Appointment Reminders',   sub: '24 hours before appointment' },
    { k: 'billingAlerts',         label: 'Billing Alerts',          sub: 'Pending and overdue invoices' },
  ] as const;

  return (
    <div className="space-y-1">
      {rows.map(row => (
        <div key={row.k} className="flex items-center justify-between py-3.5 border-b border-slate-100 dark:border-slate-800 last:border-0 gap-4">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{row.label}</p>
            <p className="text-xs text-slate-400 mt-0.5">{row.sub}</p>
          </div>
          <button
            onClick={() => toggle(row.k)}
            className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 shrink-0 ${settings[row.k] ? 'bg-sky-600' : 'bg-slate-200 dark:bg-slate-700'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform duration-200 ${settings[row.k] ? 'translate-x-[18px]' : 'translate-x-0'}`} />
          </button>
        </div>
      ))}
      <div className="flex justify-end pt-4">
        <Btn onClick={onSave}>Save Preferences</Btn>
      </div>
    </div>
  );
}

// ── My Profile ─────────────────────────────────────────────────────────────────
function MyProfile({ onSave }: { onSave: () => void }) {
  const { state } = useApp();
  const [profile, setProfile] = useState({ name: 'Admin User', email: 'admin@medicare.in', phone: '9876543210', role: state.role });
  const [pwd, setPwd] = useState({ current: '', next: '', confirm: '' });
  const set = (k: string) => (v: string) => setProfile(p => ({ ...p, [k]: v }));

  return (
    <div className="space-y-6">
      {/* Avatar */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-sky-700 flex items-center justify-center text-white text-xl font-bold shadow-md">A</div>
        <div>
          <p className="font-semibold text-slate-800 dark:text-slate-200">{profile.name}</p>
          <p className="text-sm text-slate-400 mt-0.5">{profile.role}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Full Name" value={profile.name} onChange={set('name')} />
        <Input label="Email" value={profile.email} onChange={set('email')} />
        <Input label="Phone" value={profile.phone} onChange={set('phone')} />
        <Input label="Role" value={profile.role} onChange={set('role')} />
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">Change Password</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input label="Current Password" type="password" value={pwd.current} onChange={v => setPwd(p => ({ ...p, current: v }))} placeholder="••••••••" />
          <Input label="New Password" type="password" value={pwd.next} onChange={v => setPwd(p => ({ ...p, next: v }))} placeholder="••••••••" />
          <Input label="Confirm Password" type="password" value={pwd.confirm} onChange={v => setPwd(p => ({ ...p, confirm: v }))} placeholder="••••••••" />
        </div>
      </div>

      <div className="flex justify-end">
        <Btn onClick={onSave}>Save Profile</Btn>
      </div>
    </div>
  );
}

// ── System settings placeholder ────────────────────────────────────────────────
function SystemSettings({ onSave }: { onSave: () => void }) {
  const [settings, setSettings] = useState({ timezone: 'Asia/Kolkata', dateFormat: 'DD/MM/YYYY', currency: 'INR (₹)', language: 'English', sessionTimeout: '30' });
  const set = (k: string) => (v: string) => setSettings(s => ({ ...s, [k]: v }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Time Zone" value={settings.timezone} onChange={set('timezone')} />
        <Input label="Date Format" value={settings.dateFormat} onChange={set('dateFormat')} />
        <Input label="Currency" value={settings.currency} onChange={set('currency')} />
        <Input label="Language" value={settings.language} onChange={set('language')} />
        <Input label="Session Timeout (minutes)" value={settings.sessionTimeout} onChange={set('sessionTimeout')} type="number" />
      </div>
      <div className="flex justify-end pt-2">
        <Btn onClick={onSave}>Save System Settings</Btn>
      </div>
    </div>
  );
}

// ── Main Settings page ─────────────────────────────────────────────────────────
export default function Settings() {
  const { toast } = useApp();
  const [activeSection, setActiveSection] = useState('hospital');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  function save() { toast('Settings saved successfully'); }

  const activeLabel = SECTIONS.find(s => s.id === activeSection)?.label ?? 'Settings';

  function renderContent() {
    switch (activeSection) {
      case 'hospital':      return <HospitalProfile onSave={save} />;
      case 'departments':   return <Departments />;
      case 'charges':       return <ConsultationCharges onSave={save} />;
      case 'taxes':         return <TaxesGST onSave={save} />;
      case 'notifications': return <NotificationsSettings onSave={save} />;
      case 'profile':       return <MyProfile onSave={save} />;
      case 'system':        return <SystemSettings onSave={save} />;
      default: return (
        <div className="py-16 text-center">
          <p className="text-sm text-slate-400">Configuration options for <strong>{activeLabel}</strong> will appear here.</p>
        </div>
      );
    }
  }

  return (
    <div>
      <PageHeader title="Settings" subtitle="Configure hospital profile, departments, and system preferences." />

      {/* Mobile section picker */}
      <div className="md:hidden mb-4">
        <button
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm"
        >
          <span className="flex items-center gap-2">
            {(() => { const s = SECTIONS.find(s => s.id === activeSection); const Icon = s?.icon ?? SettingsIcon; return <Icon size={15} className="text-slate-400" />; })()}
            {activeLabel}
          </span>
          <ChevronRight size={15} className={`text-slate-400 transition-transform ${mobileNavOpen ? 'rotate-90' : ''}`} />
        </button>

        {mobileNavOpen && (
          <div className="mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-md animate-scale-in">
            {SECTIONS.map(s => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => { setActiveSection(s.id); setMobileNavOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm border-b border-slate-100 dark:border-slate-800 last:border-0 transition-colors ${activeSection === s.id ? 'bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-400 font-medium' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                >
                  <Icon size={14} className="shrink-0" />
                  {s.label}
                  {activeSection === s.id && <ChevronRight size={12} className="ml-auto" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Desktop: sidebar + content */}
      <div className="flex gap-6">
        {/* Desktop sidebar nav */}
        <div className="hidden md:block w-48 shrink-0">
          <nav className="space-y-0.5 sticky top-4">
            {SECTIONS.map(s => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors ${
                    activeSection === s.id
                      ? 'bg-sky-600 text-white shadow-sm shadow-sky-600/20'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon size={14} className="shrink-0" />
                  {s.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content panel */}
        <div className="flex-1 min-w-0">
          <Card>
            <h2 className="font-display font-semibold text-slate-800 dark:text-slate-200 mb-5 text-[15px]">{activeLabel}</h2>
            {renderContent()}
          </Card>
        </div>
      </div>
    </div>
  );
}
