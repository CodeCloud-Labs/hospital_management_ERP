import React, { useState } from 'react';
import { Plus, Calendar as CalIcon, List, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context';
import {
  PageHeader, TableWrapper, Th, Td, MonoId, AppointmentStatusBadge, Badge,
  Modal, Btn, Input, Select, SearchInput, Drawer, Tabs, Avatar
} from '../components/UI';
import type { Appointment } from '../types';

const DEPARTMENTS = ['Cardiology', 'Orthopedics', 'Neurology', 'Gynecology', 'Pediatrics', 'ENT', 'Nephrology', 'Psychiatry', 'Gastroenterology', 'Pulmonology'];
const DOCTORS_BY_DEPT: Record<string, string[]> = {
  Cardiology: ['Dr. Rahul Sharma'], Orthopedics: ['Dr. Amit Verma'], Neurology: ['Dr. Sunil Kapoor'],
  Gynecology: ['Dr. Priya Mehta'], Pediatrics: ['Dr. Anjali Desai'], Nephrology: ['Dr. Sanjay Gupta'],
  Psychiatry: ['Dr. Neha Singh'], Gastroenterology: ['Dr. Kiran Rao'], Pulmonology: ['Dr. Prakash Menon'],
};
const TIMES = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'];
const STATUS_FILTERS = ['All', 'Scheduled', 'Confirmed', 'Checked-in', 'In Consultation', 'Completed', 'Cancelled'];

function BookModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, dispatch, toast } = useApp();
  const [form, setForm] = useState({ patient: '', department: '', doctor: '', date: '', time: '', type: 'OPD', reason: '', notes: '' });
  const [success, setSuccess] = useState(false);

  const deptDoctors = DOCTORS_BY_DEPT[form.department] ?? [];

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    const id = `APT-2026-${Math.floor(10000 + Math.random() * 9000)}`;
    const apt: Appointment = {
      id, patientId: state.patients[0]?.id ?? '',
      patient: form.patient, doctor: form.doctor, department: form.department,
      date: form.date, time: form.time, type: form.type as 'OPD',
      status: 'Scheduled', reason: form.reason, notes: form.notes,
      tokenNo: Math.floor(Math.random() * 50) + 1,
    };
    dispatch({ type: 'ADD_APPOINTMENT', appointment: apt });
    setSuccess(true);
    setTimeout(() => { toast('Appointment booked successfully'); setSuccess(false); onClose(); setForm({ patient: '', department: '', doctor: '', date: '', time: '', type: 'OPD', reason: '', notes: '' }); }, 1200);
  }

  return (
    <Modal open={open} onClose={onClose} title="Book Appointment" size="lg"
      footer={!success ? <><Btn variant="secondary" onClick={onClose}>Cancel</Btn><Btn onClick={() => handleSubmit(new Event('submit') as any)}>Book Appointment</Btn></> : undefined}>
      {success ? (
        <div className="flex flex-col items-center py-8">
          <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950 rounded-full flex items-center justify-center mb-3">
            <svg className="text-emerald-500" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <p className="font-display font-bold text-emerald-600 text-lg">Appointment Booked!</p>
          <p className="text-sm text-slate-500 mt-1">The appointment has been scheduled successfully.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <Input label="Patient Name" value={form.patient} onChange={v => setForm(f => ({ ...f, patient: v }))} placeholder="Enter patient name" required className="col-span-2" />
          <Select label="Department" value={form.department} onChange={v => setForm(f => ({ ...f, department: v, doctor: '' }))} options={DEPARTMENTS} required />
          <Select label="Doctor" value={form.doctor} onChange={v => setForm(f => ({ ...f, doctor: v }))} options={deptDoctors.length ? deptDoctors : ['Select department first']} required />
          <Input label="Date" value={form.date} onChange={v => setForm(f => ({ ...f, date: v }))} type="date" required />
          <Select label="Available Time" value={form.time} onChange={v => setForm(f => ({ ...f, time: v }))} options={TIMES} required />
          <Select label="Appointment Type" value={form.type} onChange={v => setForm(f => ({ ...f, type: v }))} options={['OPD', 'Follow-up', 'Emergency', 'Teleconsult']} required />
          <Input label="Reason for Visit" value={form.reason} onChange={v => setForm(f => ({ ...f, reason: v }))} placeholder="Chief complaint" required />
          <Input label="Notes" value={form.notes} onChange={v => setForm(f => ({ ...f, notes: v }))} placeholder="Additional notes" className="col-span-2" />
        </form>
      )}
    </Modal>
  );
}

function CalendarView() {
  const { state, dispatch } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 8, 3)); // Sep 3, 2026
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = currentDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  const cells = Array.from({ length: 42 }, (_, i) => {
    const day = i - firstDay + 1;
    if (day < 1 || day > daysInMonth) return null;
    const dateStr = `${String(day).padStart(2, '0')} ${currentDate.toLocaleDateString('en-IN', { month: 'short' })} ${year}`;
    const apts = state.appointments.filter(a => a.date === dateStr);
    return { day, apts };
  });

  const statusColors: Record<string, string> = {
    Completed: 'bg-emerald-500', Scheduled: 'bg-sky-500', Confirmed: 'bg-teal-500',
    'In Consultation': 'bg-violet-500', Cancelled: 'bg-red-400', 'Checked-in': 'bg-amber-500',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() - 1))} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition"><ChevronLeft size={16} /></button>
          <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200">{monthName}</h3>
          <button onClick={() => setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() + 1))} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition"><ChevronRight size={16} /></button>
        </div>
        <div className="flex gap-1 border border-slate-200 dark:border-slate-700 rounded-lg p-0.5">
          {(['month', 'week', 'day'] as const).map(v => (
            <button key={v} onClick={() => setView(v)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize transition ${view === v ? 'bg-sky-600 text-white' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
              {v}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
          <div key={d} className="text-center text-xs font-semibold text-slate-400 py-2">{d}</div>
        ))}
        {cells.map((cell, i) => (
          <div key={i} className={`min-h-[80px] border border-slate-100 dark:border-slate-800 rounded-lg p-1 ${!cell ? 'bg-slate-50 dark:bg-slate-900' : 'bg-white dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-sky-950 transition'} ${cell?.day === 3 ? 'ring-2 ring-sky-500' : ''}`}>
            {cell && (
              <>
                <p className={`text-xs font-medium mb-1 ${cell.day === 3 ? 'text-sky-600' : 'text-slate-600 dark:text-slate-400'}`}>{cell.day}</p>
                <div className="space-y-0.5">
                  {cell.apts.slice(0, 3).map(a => (
                    <div key={a.id} className={`text-[9px] text-white px-1 py-0.5 rounded truncate cursor-pointer ${statusColors[a.status] ?? 'bg-slate-400'}`} title={`${a.patient} · ${a.time}`}>
                      {a.patient.split(' ')[0]} {a.time}
                    </div>
                  ))}
                  {cell.apts.length > 3 && <p className="text-[9px] text-slate-400">+{cell.apts.length - 3} more</p>}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Appointments() {
  const { state, dispatch, toast, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showBook, setShowBook] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);

  const filtered = state.appointments.filter(a => {
    const matchSearch = !search || a.patient.toLowerCase().includes(search.toLowerCase()) || a.doctor.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  function updateStatus(id: string, status: Appointment['status']) {
    dispatch({ type: 'UPDATE_APPOINTMENT', id, data: { status } });
    toast(`Appointment ${status.toLowerCase()}`);
    setSelectedApt(null);
  }

  return (
    <div>
      <PageHeader title="Appointments" subtitle="Schedule and manage patient appointments."
        actions={
          <>
            <div className="flex gap-1 border border-slate-200 dark:border-slate-700 rounded-lg p-0.5">
              <button onClick={() => setViewMode('list')} className={`px-2 py-1 rounded-md transition ${viewMode === 'list' ? 'bg-sky-600 text-white' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}><List size={15} /></button>
              <button onClick={() => setViewMode('calendar')} className={`px-2 py-1 rounded-md transition ${viewMode === 'calendar' ? 'bg-sky-600 text-white' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}><CalIcon size={15} /></button>
            </div>
            <Btn icon={<Plus size={14} />} onClick={() => setShowBook(true)}>Book Appointment</Btn>
          </>
        }
      />

      {viewMode === 'calendar' ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <CalendarView />
        </div>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
            <SearchInput value={search} onChange={setSearch} placeholder="Search patient, doctor, ID..." />
            <div className="flex gap-1.5 flex-wrap">
              {STATUS_FILTERS.map(s => (
                <button key={s} onClick={() => setStatusFilter(s)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition ${statusFilter === s ? 'bg-sky-600 text-white border-sky-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <TableWrapper>
            <thead>
              <tr>
                <Th>Appointment ID</Th>
                <Th>Patient</Th>
                <Th>Doctor</Th>
                <Th>Department</Th>
                <Th>Date & Time</Th>
                <Th>Type</Th>
                <Th>Status</Th>
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <Td><MonoId id={a.id} /></Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <Avatar name={a.patient} size="sm" />
                      <span className="font-medium text-sm text-slate-800 dark:text-slate-200">{a.patient}</span>
                    </div>
                  </Td>
                  <Td><span className="text-sm text-slate-600 dark:text-slate-400">{a.doctor}</span></Td>
                  <Td><span className="text-xs text-slate-500">{a.department}</span></Td>
                  <Td>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{a.date}</p>
                    <p className="text-xs text-slate-400">{a.time}</p>
                  </Td>
                  <Td><Badge label={a.type} variant="gray" /></Td>
                  <Td><AppointmentStatusBadge status={a.status} /></Td>
                  <Td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setSelectedApt(a)} className="px-2 py-1 text-xs border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-400">View</button>
                      {a.status === 'Scheduled' && (
                        <button onClick={() => updateStatus(a.id, 'Checked-in')}
                          className="px-2 py-1 text-xs bg-sky-50 border border-sky-200 text-sky-700 rounded-md hover:bg-sky-100 transition">Check-in</button>
                      )}
                      {a.status !== 'Completed' && a.status !== 'Cancelled' && (
                        <button onClick={() => updateStatus(a.id, 'Cancelled')}
                          className="px-2 py-1 text-xs bg-red-50 border border-red-200 text-red-600 rounded-md hover:bg-red-100 transition">Cancel</button>
                      )}
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </TableWrapper>
        </>
      )}

      <BookModal open={showBook} onClose={() => setShowBook(false)} />

      {selectedApt && (
        <Drawer open={!!selectedApt} onClose={() => setSelectedApt(null)} title="Appointment Details">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <MonoId id={selectedApt.id} />
              <AppointmentStatusBadge status={selectedApt.status} />
            </div>
            <div className="flex items-center gap-3">
              <Avatar name={selectedApt.patient} size="md" />
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{selectedApt.patient}</p>
                <p className="text-xs text-slate-400">Token #{selectedApt.tokenNo}</p>
              </div>
            </div>
            <div className="space-y-0 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              {[
                ['Doctor', selectedApt.doctor],
                ['Department', selectedApt.department],
                ['Date', selectedApt.date],
                ['Time', selectedApt.time],
                ['Type', selectedApt.type],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between px-3 py-2.5 border-b border-slate-100 dark:border-slate-800 last:border-0">
                  <span className="text-xs text-slate-400">{k}</span>
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{v}</span>
                </div>
              ))}
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
              <p className="text-xs font-medium text-slate-500 mb-1">Reason</p>
              <p className="text-sm text-slate-700 dark:text-slate-300">{selectedApt.reason || '—'}</p>
              {selectedApt.notes && <>
                <p className="text-xs font-medium text-slate-500 mt-2 mb-1">Notes</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">{selectedApt.notes}</p>
              </>}
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              {selectedApt.status === 'Scheduled' && <Btn className="w-full" onClick={() => updateStatus(selectedApt.id, 'Confirmed')}>Confirm Appointment</Btn>}
              {selectedApt.status === 'Confirmed' && <Btn className="w-full" onClick={() => updateStatus(selectedApt.id, 'Checked-in')}>Check In Patient</Btn>}
              {selectedApt.status === 'Checked-in' && <Btn className="w-full" onClick={() => updateStatus(selectedApt.id, 'In Consultation')}>Start Consultation</Btn>}
              {selectedApt.status === 'In Consultation' && <Btn className="w-full" variant="success" onClick={() => updateStatus(selectedApt.id, 'Completed')}>Complete Consultation</Btn>}
              {!['Completed', 'Cancelled', 'No Show'].includes(selectedApt.status) && (
                <Btn variant="secondary" className="w-full" onClick={() => updateStatus(selectedApt.id, 'No Show')}>Mark No Show</Btn>
              )}
            </div>
          </div>
        </Drawer>
      )}
    </div>
  );
}
