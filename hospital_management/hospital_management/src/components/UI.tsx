import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import type { Toast } from '../types';

// Badge
type BadgeVariant = 'green' | 'red' | 'yellow' | 'blue' | 'purple' | 'orange' | 'gray' | 'teal' | 'pink' | 'sky' | 'indigo' | 'cyan';
const badgeColors: Record<BadgeVariant, string> = {
  green: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-900',
  red: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-400 dark:border-red-900',
  yellow: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-900',
  blue: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950 dark:text-sky-400 dark:border-sky-900',
  sky: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950 dark:text-sky-400 dark:border-sky-900',
  purple: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950 dark:text-violet-400 dark:border-violet-900',
  orange: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-400 dark:border-orange-900',
  gray: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
  teal: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950 dark:text-teal-400 dark:border-teal-900',
  pink: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950 dark:text-pink-400 dark:border-pink-900',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950 dark:text-indigo-400 dark:border-indigo-900',
  cyan: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950 dark:text-cyan-400 dark:border-cyan-900',
};

export function Badge({ label, variant = 'gray', dot }: { label: string; variant?: BadgeVariant; dot?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium border rounded-full ${badgeColors[variant]}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full bg-current`} />}
      {label}
    </span>
  );
}

// Status badge mapping for appointments
export function AppointmentStatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = {
    'Scheduled': 'blue', 'Confirmed': 'teal', 'Checked-in': 'yellow',
    'In Consultation': 'purple', 'Completed': 'green', 'Cancelled': 'red', 'No Show': 'gray',
  };
  return <Badge label={status} variant={map[status] ?? 'gray'} dot />;
}

export function PatientStatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = { 'Active': 'green', 'Admitted': 'blue', 'Discharged': 'gray', 'Critical': 'red' };
  return <Badge label={status} variant={map[status] ?? 'gray'} dot />;
}

export function DoctorStatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = { 'Available': 'green', 'In Consultation': 'blue', 'On Leave': 'yellow', 'Off Duty': 'gray' };
  return <Badge label={status} variant={map[status] ?? 'gray'} dot />;
}

export function LabStatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = {
    'Ordered': 'gray', 'Sample Collected': 'yellow', 'Processing': 'blue',
    'Result Ready': 'teal', 'Report Released': 'green',
  };
  return <Badge label={status} variant={map[status] ?? 'gray'} dot />;
}

export function InvoiceStatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = { 'Paid': 'green', 'Partial': 'yellow', 'Pending': 'red', 'Refunded': 'purple' };
  return <Badge label={status} variant={map[status] ?? 'gray'} />;
}

export function BedStatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = {
    'Available': 'green', 'Occupied': 'red', 'Reserved': 'yellow', 'Cleaning': 'blue', 'Maintenance': 'orange',
  };
  return <Badge label={status} variant={map[status] ?? 'gray'} dot />;
}

export function PriorityBadge({ priority }: { priority: string }) {
  const map: Record<string, BadgeVariant> = { 'Routine': 'gray', 'Urgent': 'yellow', 'STAT': 'red' };
  return <Badge label={priority} variant={map[priority] ?? 'gray'} />;
}

export function StockBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = { 'In Stock': 'green', 'Low Stock': 'yellow', 'Out of Stock': 'red', 'Expiring Soon': 'orange' };
  return <Badge label={status} variant={map[status] ?? 'gray'} dot />;
}

// Avatar
export function Avatar({ name, size = 'md', color }: { name: string; size?: 'sm' | 'md' | 'lg'; color?: string }) {
  const initials = name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  const colors = ['bg-sky-500', 'bg-violet-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-teal-500', 'bg-indigo-500', 'bg-pink-500'];
  const bg = color ?? colors[name.charCodeAt(0) % colors.length];
  const sz = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-12 h-12 text-base' }[size];
  return <div className={`${sz} ${bg} rounded-full flex items-center justify-center text-white font-semibold shrink-0`}>{initials}</div>;
}

// Button
type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
const btnStyles: Record<BtnVariant, string> = {
  primary: 'bg-sky-600 hover:bg-sky-700 text-white border-sky-600',
  secondary: 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 dark:border-slate-700',
  ghost: 'bg-transparent hover:bg-slate-100 text-slate-600 border-transparent dark:hover:bg-slate-800 dark:text-slate-400',
  danger: 'bg-red-600 hover:bg-red-700 text-white border-red-600',
  success: 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600',
};

export function Btn({
  children, variant = 'primary', size = 'md', onClick, disabled, type = 'button', icon, className = '',
}: {
  children?: React.ReactNode; variant?: BtnVariant; size?: 'sm' | 'md' | 'lg';
  onClick?: () => void; disabled?: boolean; type?: 'button' | 'submit';
  icon?: React.ReactNode; className?: string;
}) {
  const sz = { sm: 'h-7 px-2.5 text-xs gap-1', md: 'h-9 px-3.5 text-sm gap-1.5', lg: 'h-10 px-4 text-sm gap-2' }[size];
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={`inline-flex items-center justify-center font-medium border rounded-lg transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${sz} ${btnStyles[variant]} ${className}`}>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
}

// Input
export function Input({ label, value, onChange, placeholder, type = 'text', required, icon, className = '' }: {
  label?: string; value: string; onChange: (v: string) => void; placeholder?: string;
  type?: string; required?: boolean; icon?: React.ReactNode; className?: string;
}) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}{required && <span className="text-red-500 ml-0.5">*</span>}</label>}
      <div className="relative">
        {icon && <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} required={required}
          className={`w-full h-9 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition ${icon ? 'pl-8 pr-3' : 'px-3'}`} />
      </div>
    </div>
  );
}

export function Textarea({ label, value, onChange, placeholder, rows = 3 }: {
  label?: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</label>}
      <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows}
        className="w-full border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition p-3 resize-none" />
    </div>
  );
}

export function Select({ label, value, onChange, options, required, className = '' }: {
  label?: string; value: string; onChange: (v: string) => void; options: string[] | {value: string; label: string}[];
  required?: boolean; className?: string;
}) {
  const normalized = options.map(o => typeof o === 'string' ? { value: o, label: o } : o);
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}{required && <span className="text-red-500 ml-0.5">*</span>}</label>}
      <select value={value} onChange={e => onChange(e.target.value)} required={required}
        className="h-9 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition px-3">
        <option value="">Select...</option>
        {normalized.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

// Modal — rendered via portal to document.body to avoid stacking context issues
export function Modal({ open, onClose, title, children, size = 'md', footer }: {
  open: boolean; onClose: () => void; title: string; children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl'; footer?: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;
  const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };

  return createPortal(
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />
      {/* Sheet */}
      <div className={`relative w-full ${widths[size]} bg-white dark:bg-slate-900 rounded-2xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.35)] border border-slate-200/80 dark:border-slate-700/60 animate-scale-in max-h-[90dvh] flex flex-col overflow-hidden`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 shrink-0 bg-white dark:bg-slate-900">
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100 text-[15px] leading-tight">{title}</h2>
          <button
            onClick={onClose}
            className="ml-4 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={15} />
          </button>
        </div>
        {/* Body */}
        <div className="overflow-y-auto flex-1 px-6 py-5">{children}</div>
        {/* Footer */}
        {footer && (
          <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2.5 shrink-0 bg-slate-50/80 dark:bg-slate-900/80">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

// Drawer — rendered via portal
export function Drawer({ open, onClose, title, children, width = 'md' }: {
  open: boolean; onClose: () => void; title: string; children: React.ReactNode; width?: 'sm' | 'md' | 'lg';
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const widths = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-xl' };

  return createPortal(
    <div className={`fixed inset-0 z-[200] flex justify-end ${open ? '' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-slate-900/50 backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <div className={`relative w-full ${widths[width]} bg-white dark:bg-slate-900 shadow-[−32px_0_64px_-12px_rgba(0,0,0,0.3)] border-l border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100 text-[15px]">{title}</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <X size={15} />
          </button>
        </div>
        <div className="overflow-y-auto flex-1 px-6 py-5">{children}</div>
      </div>
    </div>,
    document.body
  );
}

// KPI Card
export function KPICard({ title, value, sub, icon, color = 'sky', trend }: {
  title: string; value: string; sub?: string; icon: React.ReactNode;
  color?: 'sky' | 'emerald' | 'violet' | 'amber' | 'rose' | 'teal' | 'indigo' | 'orange';
  trend?: { value: string; up: boolean };
}) {
  const iconColors: Record<string, string> = {
    sky: 'bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400',
    violet: 'bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400',
    rose: 'bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-400',
    teal: 'bg-teal-50 text-teal-600 dark:bg-teal-950 dark:text-teal-400',
    indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400',
    orange: 'bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400',
  };
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 animate-count-up">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconColors[color]}`}>
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-medium ${trend.up ? 'text-emerald-600' : 'text-red-500'}`}>
            {trend.up ? '↑' : '↓'} {trend.value}
          </span>
        )}
      </div>
      <p className="text-2xl font-display font-bold text-slate-900 dark:text-slate-100 mb-0.5">{value}</p>
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{title}</p>
      {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
    </div>
  );
}

// Toast container
const toastIcons: Record<string, React.ReactNode> = {
  success: <CheckCircle size={16} className="text-emerald-500" />,
  error: <XCircle size={16} className="text-red-500" />,
  warning: <AlertTriangle size={16} className="text-amber-500" />,
  info: <Info size={16} className="text-sky-500" />,
};

export function ToastContainer({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: string) => void }) {
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-80">
      {toasts.map(t => (
        <div key={t.id} className="animate-toast bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg px-4 py-3 flex items-start gap-3">
          <div className="shrink-0 mt-0.5">{toastIcons[t.type]}</div>
          <p className="text-sm text-slate-700 dark:text-slate-300 flex-1">{t.message}</p>
          <button onClick={() => onRemove(t.id)} className="text-slate-400 hover:text-slate-600 transition shrink-0">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

// Page header
export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
      <div>
        <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  );
}

// Table wrapper
export function TableWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
      <table className="w-full text-sm">{children}</table>
    </div>
  );
}

export function Th({ children, className = '' }: { children?: React.ReactNode; className?: string }) {
  return <th className={`px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide bg-slate-50 dark:bg-slate-800/50 ${className}`}>{children}</th>;
}

export function Td({ children, className = '' }: { children?: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 text-slate-700 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 ${className}`}>{children}</td>;
}

export function MonoId({ id }: { id: string }) {
  return <span className="font-mono-data text-xs text-sky-600 dark:text-sky-400 font-medium">{id}</span>;
}

// Confirm dialog
export function ConfirmModal({ open, onClose, onConfirm, title, message }: {
  open: boolean; onClose: () => void; onConfirm: () => void; title: string; message: string;
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm"
      footer={<><Btn variant="secondary" onClick={onClose}>Cancel</Btn><Btn variant="danger" onClick={() => { onConfirm(); onClose(); }}>Delete</Btn></>}>
      <p className="text-sm text-slate-600 dark:text-slate-400">{message}</p>
    </Modal>
  );
}

// Skeleton
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse ${className}`} />;
}

// Section card
export function Card({ children, className = '', padding = true }: { children: React.ReactNode; className?: string; padding?: boolean }) {
  return <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl ${padding ? 'p-5' : ''} ${className}`}>{children}</div>;
}

// Tab bar
export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (t: string) => void }) {
  return (
    <div className="flex gap-1 border-b border-slate-200 dark:border-slate-800 mb-5 overflow-x-auto">
      {tabs.map(t => (
        <button key={t} onClick={() => onChange(t)}
          className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors -mb-px ${
            active === t ? 'border-sky-600 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
          }`}>
          {t}
        </button>
      ))}
    </div>
  );
}

// Search input
export function SearchInput({ value, onChange, placeholder = 'Search...' }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      </span>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="h-9 pl-8 pr-3 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition w-60" />
    </div>
  );
}

// Empty state
export function EmptyState({ title, message, icon }: { title: string; message: string; icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {icon && <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-3 text-slate-400">{icon}</div>}
      <p className="font-medium text-slate-700 dark:text-slate-300">{title}</p>
      <p className="text-sm text-slate-400 mt-1">{message}</p>
    </div>
  );
}

// Stat row
export function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
      <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>
      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{value}</span>
    </div>
  );
}
