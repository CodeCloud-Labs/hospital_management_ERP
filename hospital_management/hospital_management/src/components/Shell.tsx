import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  LayoutDashboard, Users, Calendar, Stethoscope, ClipboardList, BedDouble, Zap,
  FlaskConical, Pill, Receipt, UserCheck, Heart, Package, BarChart3, Settings,
  Bell, Sun, Moon, Menu, LogOut, Search, X, ChevronDown, ChevronRight,
  Building2, Shield, FileText, Activity, ChevronLeft,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useApp } from '../context';
import type { Page, Role } from '../types';

type NavItem = { id: string; label: string; icon: LucideIcon; badge?: number };
type NavSection = { section: string; items: NavItem[] };

const ALL_NAV: NavSection[] = [
  { section: 'MAIN', items: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ]},
  { section: 'PATIENT CARE', items: [
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar, badge: 4 },
    { id: 'opd', label: 'OPD', icon: ClipboardList },
    { id: 'ipd', label: 'IPD / Admissions', icon: BedDouble },
    { id: 'emergency', label: 'Emergency', icon: Zap, badge: 3 },
  ]},
  { section: 'CLINICAL', items: [
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
    { id: 'nursing', label: 'Nursing', icon: Heart },
    { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
  ]},
  { section: 'OPERATIONS', items: [
    { id: 'laboratory', label: 'Laboratory', icon: FlaskConical, badge: 5 },
    { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'beds', label: 'Beds & Wards', icon: BedDouble },
  ]},
  { section: 'FINANCE', items: [
    { id: 'billing', label: 'Billing & Payments', icon: Receipt },
  ]},
  { section: 'ADMINISTRATION', items: [
    { id: 'staff', label: 'Staff', icon: UserCheck },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'users-roles', label: 'Users & Roles', icon: Shield },
    { id: 'activity-log', label: 'Activity Logs', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]},
];

function getNavForRole(role: Role): NavSection[] {
  switch (role) {
    case 'Super Admin':
    case 'Hospital Admin':
      return ALL_NAV;

    case 'Doctor':
      return [
        { section: 'MY WORKSPACE', items: [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        ]},
        { section: 'PATIENTS', items: [
          { id: 'patients', label: 'Patients', icon: Users },
          { id: 'appointments', label: 'Appointments', icon: Calendar, badge: 4 },
          { id: 'opd', label: 'OPD', icon: ClipboardList },
          { id: 'consultation', label: 'Consultation', icon: Stethoscope },
        ]},
        { section: 'CLINICAL', items: [
          { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
          { id: 'nursing', label: 'Nursing', icon: Heart },
        ]},
        { section: 'OPERATIONS', items: [
          { id: 'laboratory', label: 'Laboratory', icon: FlaskConical },
        ]},
        { section: 'SETTINGS', items: [
          { id: 'settings', label: 'Settings', icon: Settings },
        ]},
      ];

    case 'Receptionist':
      return [
        { section: 'MAIN', items: [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        ]},
        { section: 'PATIENT CARE', items: [
          { id: 'patients', label: 'Patients', icon: Users },
          { id: 'appointments', label: 'Appointments', icon: Calendar, badge: 4 },
          { id: 'opd', label: 'OPD', icon: ClipboardList },
          { id: 'ipd', label: 'IPD / Admissions', icon: BedDouble },
          { id: 'emergency', label: 'Emergency', icon: Zap, badge: 3 },
        ]},
        { section: 'FINANCE', items: [
          { id: 'billing', label: 'Billing & Payments', icon: Receipt },
        ]},
        { section: 'NOTIFICATIONS', items: [
          { id: 'notifications', label: 'Notifications', icon: Bell },
        ]},
      ];

    case 'Nurse':
      return [
        { section: 'MAIN', items: [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        ]},
        { section: 'NURSING', items: [
          { id: 'nursing', label: 'Nursing', icon: Heart },
          { id: 'patients', label: 'Patients', icon: Users },
          { id: 'ipd', label: 'IPD / Admissions', icon: BedDouble },
          { id: 'beds', label: 'Beds & Wards', icon: BedDouble },
        ]},
        { section: 'CLINICAL', items: [
          { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
        ]},
        { section: 'LAB', items: [
          { id: 'laboratory', label: 'Laboratory', icon: FlaskConical },
        ]},
      ];

    case 'Lab Technician':
      return [
        { section: 'MAIN', items: [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        ]},
        { section: 'LABORATORY', items: [
          { id: 'laboratory', label: 'Laboratory', icon: FlaskConical, badge: 5 },
        ]},
        { section: 'PATIENTS', items: [
          { id: 'patients', label: 'Patients', icon: Users },
        ]},
        { section: 'NOTIFICATIONS', items: [
          { id: 'notifications', label: 'Notifications', icon: Bell },
        ]},
      ];

    case 'Pharmacist':
      return [
        { section: 'MAIN', items: [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        ]},
        { section: 'PHARMACY', items: [
          { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
          { id: 'inventory', label: 'Inventory', icon: Package },
        ]},
        { section: 'PRESCRIPTIONS', items: [
          { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
        ]},
        { section: 'NOTIFICATIONS', items: [
          { id: 'notifications', label: 'Notifications', icon: Bell },
        ]},
      ];

    case 'Accountant':
      return [
        { section: 'MAIN', items: [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        ]},
        { section: 'FINANCE', items: [
          { id: 'billing', label: 'Billing & Payments', icon: Receipt },
        ]},
        { section: 'REPORTS', items: [
          { id: 'reports', label: 'Reports', icon: BarChart3 },
          { id: 'inventory', label: 'Inventory', icon: Package },
        ]},
        { section: 'NOTIFICATIONS', items: [
          { id: 'notifications', label: 'Notifications', icon: Bell },
        ]},
      ];

    case 'HR Manager':
      return [
        { section: 'MAIN', items: [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        ]},
        { section: 'ADMINISTRATION', items: [
          { id: 'staff', label: 'Staff', icon: UserCheck },
          { id: 'reports', label: 'Reports', icon: BarChart3 },
          { id: 'activity-log', label: 'Activity Logs', icon: Activity },
          { id: 'settings', label: 'Settings', icon: Settings },
        ]},
        { section: 'SYSTEM', items: [
          { id: 'users-roles', label: 'Users & Roles', icon: Shield },
          { id: 'notifications', label: 'Notifications', icon: Bell },
        ]},
      ];

    default:
      return ALL_NAV;
  }
}

// ── Shared nav content ─────────────────────────────────────────────────────────
function SidebarNav({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const { state, dispatch, navigate } = useApp();
  const unread = state.notifications.filter(n => !n.read).length;

  function go(id: string) {
    navigate(id as Page);
    onNavigate?.();
  }

  return (
    <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
      {getNavForRole(state.role).map(section => (
        <div key={section.section}>
          {!collapsed && (
            <p className="px-2 py-1 text-[9px] font-bold text-slate-400 dark:text-slate-600 tracking-widest uppercase mt-3 mb-0.5 first:mt-1">
              {section.section}
            </p>
          )}
          {collapsed && <div className="h-3" />}
          {section.items.map(item => {
            const Icon = item.icon;
            const active = state.page === item.id;
            const badge = item.id === 'notifications' ? unread : (item.badge ?? 0);
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                title={collapsed ? item.label : undefined}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 relative group
                  ${active
                    ? 'bg-sky-600 text-white shadow-sm shadow-sky-600/30'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
              >
                <Icon size={15} className="shrink-0" />
                {!collapsed && <span className="flex-1 text-left truncate text-[13px]">{item.label}</span>}
                {!collapsed && badge > 0 && (
                  <span className={`text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shrink-0 ${active ? 'bg-white/25 text-white' : 'bg-red-500 text-white'}`}>
                    {badge}
                  </span>
                )}
                {collapsed && badge > 0 && (
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
                )}
                {/* Tooltip when collapsed */}
                {collapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-slate-900 dark:bg-slate-700 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 z-50 shadow-lg">
                    {item.label}
                    <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-900 dark:border-r-slate-700" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

// ── Desktop sidebar ─────────────────────────────────────────────────────────────
function DesktopSidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const { dispatch } = useApp();

  return (
    <aside
      className={`hidden md:flex h-full flex-col bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out shrink-0 ${collapsed ? 'w-[60px]' : 'w-[228px]'}`}
    >
      {/* Logo row */}
      <div className={`flex items-center h-14 border-b border-slate-200 dark:border-slate-800 shrink-0 ${collapsed ? 'justify-center px-0' : 'px-4 gap-2.5'}`}>
        <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-sky-700 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
          <Building2 size={15} className="text-white" />
        </div>
        {!collapsed && (
          <div className="flex-1 overflow-hidden">
            <p className="font-display font-bold text-[13px] text-slate-900 dark:text-slate-100 leading-tight">Medicare</p>
            <p className="text-[10px] text-slate-400 leading-tight tracking-wide">Hospital ERP</p>
          </div>
        )}
        {!collapsed && (
          <button
            onClick={onToggle}
            className="w-6 h-6 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            <ChevronLeft size={14} />
          </button>
        )}
      </div>

      <SidebarNav collapsed={collapsed} />

      {/* Bottom: collapse toggle (collapsed state) + logout */}
      <div className="border-t border-slate-200 dark:border-slate-800 p-2 shrink-0 space-y-1">
        {collapsed && (
          <button
            onClick={onToggle}
            className="w-full flex justify-center items-center py-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Expand sidebar"
          >
            <ChevronRight size={15} />
          </button>
        )}
        <button
          onClick={() => dispatch({ type: 'LOGOUT' })}
          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-600 dark:hover:text-red-400 transition-colors ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut size={14} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}

// ── Mobile sidebar (portal overlay drawer) ──────────────────────────────────────
function MobileSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { dispatch } = useApp();

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  return createPortal(
    <div className={`md:hidden fixed inset-0 z-[150] flex ${open ? '' : 'pointer-events-none'}`}>
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      {/* Drawer */}
      <aside
        className={`relative w-[260px] flex flex-col h-full bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 shadow-2xl transition-transform duration-300 ease-out ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Logo + close */}
        <div className="flex items-center gap-2.5 h-14 px-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-sky-700 rounded-lg flex items-center justify-center shadow-sm">
            <Building2 size={15} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="font-display font-bold text-[13px] text-slate-900 dark:text-slate-100 leading-tight">Medicare</p>
            <p className="text-[10px] text-slate-400 leading-tight tracking-wide">Hospital ERP</p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <SidebarNav collapsed={false} onNavigate={onClose} />

        <div className="border-t border-slate-200 dark:border-slate-800 p-2 shrink-0">
          <button
            onClick={() => { dispatch({ type: 'LOGOUT' }); onClose(); }}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            <LogOut size={14} className="shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </div>,
    document.body
  );
}

// ── Global search ───────────────────────────────────────────────────────────────
function GlobalSearch() {
  const { state, dispatch, navigate } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const q = state.searchQuery.toLowerCase();

  useEffect(() => {
    if (state.searchOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [state.searchOpen]);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) dispatch({ type: 'SET_SEARCH_OPEN', open: false });
    }
    if (state.searchOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [state.searchOpen, dispatch]);

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); dispatch({ type: 'SET_SEARCH_OPEN', open: true }); }
      if (e.key === 'Escape') dispatch({ type: 'SET_SEARCH_OPEN', open: false });
    }
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [dispatch]);

  const patientResults = q.length > 1 ? state.patients.filter(p => p.name.toLowerCase().includes(q) || p.uhid.toLowerCase().includes(q)).slice(0, 3) : [];
  const doctorResults = q.length > 1 ? state.doctors.filter(d => d.name.toLowerCase().includes(q)).slice(0, 2) : [];
  const aptResults = q.length > 1 ? state.appointments.filter(a => a.id.toLowerCase().includes(q) || a.patient.toLowerCase().includes(q)).slice(0, 2) : [];
  const invoiceResults = q.length > 1 ? state.invoices.filter(i => i.id.toLowerCase().includes(q) || i.patient.toLowerCase().includes(q)).slice(0, 2) : [];
  const hasResults = patientResults.length || doctorResults.length || aptResults.length || invoiceResults.length;

  if (!state.searchOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[180] flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px] animate-fade-in" onClick={() => dispatch({ type: 'SET_SEARCH_OPEN', open: false })} />
      <div ref={ref} className="relative w-full max-w-lg animate-scale-in">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.35)] border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 dark:border-slate-800">
            <Search size={15} className="text-slate-400 shrink-0" />
            <input
              ref={inputRef}
              value={state.searchQuery}
              onChange={e => dispatch({ type: 'SET_SEARCH', q: e.target.value })}
              placeholder="Search patients, doctors, appointments..."
              className="flex-1 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
            />
            {state.searchQuery ? (
              <button onClick={() => dispatch({ type: 'SET_SEARCH', q: '' })} className="text-slate-400 hover:text-slate-600 transition">
                <X size={14} />
              </button>
            ) : (
              <kbd className="text-[10px] text-slate-400 border border-slate-200 dark:border-slate-700 rounded-md px-1.5 py-0.5 font-mono">ESC</kbd>
            )}
          </div>
          <div className="p-2 max-h-[360px] overflow-y-auto">
            {!hasResults && q.length > 1 && <p className="text-sm text-slate-400 text-center py-8">No results for "{state.searchQuery}"</p>}
            {!q && (
              <div className="py-6 text-center">
                <p className="text-sm text-slate-400">Search across patients, doctors, appointments, and invoices</p>
              </div>
            )}
            {[
              { label: 'Patients', items: patientResults, render: (p: typeof patientResults[0]) => (
                <button key={p.id} onClick={() => { dispatch({ type: 'SELECT_PATIENT', id: p.id }); navigate('patient-profile'); dispatch({ type: 'SET_SEARCH_OPEN', open: false }); }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-sm flex items-center gap-2.5 transition">
                  <div className="w-7 h-7 rounded-full bg-sky-100 dark:bg-sky-950 flex items-center justify-center text-sky-600 dark:text-sky-400 text-[10px] font-bold shrink-0">{p.name.split(' ').map(n=>n[0]).join('')}</div>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{p.name}</span>
                  <span className="text-slate-400 font-mono-data text-xs ml-auto">{p.uhid}</span>
                </button>
              )},
              { label: 'Doctors', items: doctorResults, render: (d: typeof doctorResults[0]) => (
                <button key={d.id} onClick={() => { dispatch({ type: 'SELECT_DOCTOR', id: d.id }); navigate('doctors'); dispatch({ type: 'SET_SEARCH_OPEN', open: false }); }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-sm flex items-center gap-2.5 transition">
                  <div className="w-7 h-7 rounded-full bg-violet-100 dark:bg-violet-950 flex items-center justify-center text-violet-600 dark:text-violet-400 text-[10px] font-bold shrink-0">{d.name.split(' ').slice(1,2).map(n=>n[0]).join('')}</div>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{d.name}</span>
                  <span className="text-slate-400 text-xs ml-auto">{d.specialization}</span>
                </button>
              )},
              { label: 'Appointments', items: aptResults, render: (a: typeof aptResults[0]) => (
                <button key={a.id} onClick={() => { navigate('appointments'); dispatch({ type: 'SET_SEARCH_OPEN', open: false }); }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-sm flex items-center gap-2.5 transition">
                  <span className="font-mono-data text-xs text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950 px-1.5 py-0.5 rounded shrink-0">{a.id}</span>
                  <span className="text-slate-700 dark:text-slate-300">{a.patient}</span>
                </button>
              )},
              { label: 'Invoices', items: invoiceResults, render: (inv: typeof invoiceResults[0]) => (
                <button key={inv.id} onClick={() => { dispatch({ type: 'SELECT_INVOICE', id: inv.id }); navigate('invoice'); dispatch({ type: 'SET_SEARCH_OPEN', open: false }); }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-sm flex items-center gap-2.5 transition">
                  <span className="font-mono-data text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded shrink-0">{inv.id}</span>
                  <span className="text-slate-700 dark:text-slate-300">{inv.patient}</span>
                </button>
              )},
            ].map(({ label, items, render }) => items.length > 0 && (
              <div key={label} className="mb-1">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-3 py-1.5">{label}</p>
                {(items as any[]).map(render)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ── Navbar ───────────────────────────────────────────────────────────────────────
function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { state, dispatch, navigate } = useApp();
  const [userOpen, setUserOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const unread = state.notifications.filter(n => !n.read).length;

  const breadcrumbs: Record<string, string> = {
    dashboard: 'Dashboard', patients: 'Patients', 'patient-profile': 'Patient Profile',
    appointments: 'Appointments', doctors: 'Doctors', 'doctor-profile': 'Doctor Profile',
    opd: 'OPD', consultation: 'Consultation', ipd: 'IPD / Admissions',
    beds: 'Beds & Wards', emergency: 'Emergency', laboratory: 'Laboratory',
    pharmacy: 'Pharmacy', 'pharmacy-pos': 'Pharmacy POS', billing: 'Billing & Payments',
    invoice: 'Invoice', nursing: 'Nursing', prescriptions: 'Prescriptions',
    inventory: 'Inventory', staff: 'Staff', reports: 'Reports', notifications: 'Notifications',
    'users-roles': 'Users & Roles', 'activity-log': 'Activity Logs', settings: 'Settings',
  };

  // close dropdowns when clicking outside
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setUserOpen(false);
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header ref={navRef} className="h-14 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center px-3 sm:px-4 gap-2 shrink-0 relative z-10">
      {/* Mobile hamburger */}
      <button
        onClick={onMenuClick}
        className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        <Menu size={18} />
      </button>

      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 flex-1 min-w-0">
        <span className="hidden sm:inline text-xs text-slate-400">Medicare</span>
        <ChevronRight size={11} className="hidden sm:inline text-slate-300 shrink-0" />
        <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-300 truncate">
          {breadcrumbs[state.page] ?? state.page}
        </span>
      </div>

      {/* Search trigger */}
      <button
        onClick={() => dispatch({ type: 'SET_SEARCH_OPEN', open: true })}
        className="hidden sm:flex items-center gap-2 h-8 px-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 transition-colors text-xs"
      >
        <Search size={12} />
        <span>Search...</span>
        <kbd className="text-[10px] border border-slate-200 dark:border-slate-700 rounded px-1 font-mono ml-1">⌘K</kbd>
      </button>

      {/* Mobile search */}
      <button
        onClick={() => dispatch({ type: 'SET_SEARCH_OPEN', open: true })}
        className="sm:hidden w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        <Search size={16} />
      </button>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setNotifOpen(!notifOpen); setUserOpen(false); }}
          className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Bell size={16} />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-950" />
          )}
        </button>
        {notifOpen && (
          <div className="absolute right-0 top-[calc(100%+8px)] w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-[0_16px_48px_-8px_rgba(0,0,0,0.2)] z-50 animate-scale-in overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
              <span className="font-display font-semibold text-sm text-slate-800 dark:text-slate-200">Notifications</span>
              {unread > 0 && (
                <button onClick={() => dispatch({ type: 'MARK_ALL_READ' })} className="text-[11px] text-sky-600 hover:text-sky-700 font-medium transition-colors">
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-72 overflow-y-auto">
              {state.notifications.slice(0, 8).map(n => (
                <button key={n.id}
                  onClick={() => { dispatch({ type: 'MARK_NOTIFICATION_READ', id: n.id }); setNotifOpen(false); navigate('notifications'); }}
                  className={`w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 border-b border-slate-100 dark:border-slate-800 last:border-0 transition-colors flex items-start gap-3 ${n.read ? 'opacity-50' : ''}`}
                >
                  {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0 mt-1.5" />}
                  {n.read && <span className="w-1.5 h-1.5 shrink-0 mt-1.5" />}
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-300 leading-tight">{n.title}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5 truncate">{n.message}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                  </div>
                </button>
              ))}
            </div>
            <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800">
              <button onClick={() => { navigate('notifications'); setNotifOpen(false); }} className="text-[11px] text-sky-600 hover:text-sky-700 font-medium w-full text-center transition-colors">
                View all notifications →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Theme toggle */}
      <button
        onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
        className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        {state.theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
      </button>

      {/* User menu */}
      <div className="relative">
        <button
          onClick={() => { setUserOpen(!userOpen); setNotifOpen(false); }}
          className="flex items-center gap-2 h-9 pl-1 pr-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
        >
          <div className="w-7 h-7 bg-gradient-to-br from-sky-500 to-sky-700 rounded-full flex items-center justify-center text-white text-[11px] font-bold shadow-sm">
            A
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-300 leading-tight">Admin</p>
            <p className="text-[10px] text-slate-400 leading-tight truncate max-w-[80px]">{state.role}</p>
          </div>
          <ChevronDown size={11} className="text-slate-400 hidden sm:block" />
        </button>
        {userOpen && (
          <div className="absolute right-0 top-[calc(100%+8px)] w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-[0_16px_48px_-8px_rgba(0,0,0,0.2)] z-50 animate-scale-in overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
              <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-300">Admin User</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{state.role}</p>
            </div>
            <div className="p-1.5">
              <button onClick={() => { navigate('settings'); setUserOpen(false); }} className="w-full text-left px-3 py-2 text-[13px] text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors">
                Profile Settings
              </button>
              <button onClick={() => { navigate('activity-log'); setUserOpen(false); }} className="w-full text-left px-3 py-2 text-[13px] text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors">
                Activity Log
              </button>
              <div className="border-t border-slate-100 dark:border-slate-800 mt-1 pt-1">
                <button onClick={() => { dispatch({ type: 'LOGOUT' }); setUserOpen(false); }} className="w-full text-left px-3 py-2 text-[13px] text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg transition-colors">
                  Sign out
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

// ── Shell ────────────────────────────────────────────────────────────────────────
export function Shell({ children }: { children: React.ReactNode }) {
  const { state, dispatch } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const page = state.page;

  // close mobile sidebar on page change
  useEffect(() => { setMobileOpen(false); }, [page]);

  return (
    <div className="flex h-full bg-slate-50 dark:bg-slate-950">
      {/* Desktop sidebar */}
      <DesktopSidebar
        collapsed={state.sidebarCollapsed}
        onToggle={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
      />

      {/* Mobile sidebar overlay */}
      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto" key={page}>
          <div className="animate-fade-in p-4 sm:p-5 lg:p-6 max-w-screen-2xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      <GlobalSearch />
    </div>
  );
}
