import React, { useState } from 'react';
import { Plus, Eye, Edit2, MoreHorizontal, Trash2, Download, Filter } from 'lucide-react';
import { useApp } from '../context';
import {
  PageHeader, TableWrapper, Th, Td, MonoId, PatientStatusBadge, Badge,
  Modal, Btn, Input, Select, SearchInput, ConfirmModal, Avatar, EmptyState
} from '../components/UI';
import type { Patient } from '../types';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const STATUS_FILTERS = ['All', 'Active', 'Admitted', 'Discharged', 'Critical'];

function RegisterModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { dispatch, toast } = useApp();
  const [form, setForm] = useState({ name: '', age: '', gender: 'Male', phone: '', bloodGroup: 'O+', email: '', address: '', doctor: 'Dr. Rahul Sharma' });
  const doctors = ['Dr. Rahul Sharma', 'Dr. Priya Mehta', 'Dr. Amit Verma', 'Dr. Sanjay Gupta', 'Dr. Neha Singh', 'Dr. Kiran Rao'];

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    const id = `p${Date.now()}`;
    const uhid = `MED-2026-${String(Math.floor(Math.random() * 900) + 100)}${Math.floor(Math.random() * 9000) + 1000}`;
    const patient: Patient = {
      id, uhid, name: form.name, age: parseInt(form.age), gender: form.gender as 'Male' | 'Female',
      phone: form.phone, bloodGroup: form.bloodGroup, doctor: form.doctor,
      lastVisit: 'Today', status: 'Active', address: form.address, email: form.email,
      diagnosis: '', allergies: [],
      vitals: { bp: '--', pulse: 0, temp: '--', spo2: 0, weight: '--', height: '--' }, balance: 0,
    };
    dispatch({ type: 'ADD_PATIENT', patient });
    toast('Patient registered successfully');
    onClose();
    setForm({ name: '', age: '', gender: 'Male', phone: '', bloodGroup: 'O+', email: '', address: '', doctor: 'Dr. Rahul Sharma' });
  }

  return (
    <Modal open={open} onClose={onClose} title="Register New Patient" size="lg"
      footer={<><Btn variant="secondary" onClick={onClose}>Cancel</Btn><Btn onClick={() => handleSubmit()}>Register Patient</Btn></>}>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <Input label="Full Name" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} placeholder="Patient full name" required className="col-span-2" />
        <Input label="Age" value={form.age} onChange={v => setForm(f => ({ ...f, age: v }))} placeholder="Years" type="number" required />
        <Select label="Gender" value={form.gender} onChange={v => setForm(f => ({ ...f, gender: v }))} options={['Male', 'Female']} required />
        <Input label="Phone Number" value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} placeholder="10-digit mobile" required />
        <Select label="Blood Group" value={form.bloodGroup} onChange={v => setForm(f => ({ ...f, bloodGroup: v }))} options={BLOOD_GROUPS} required />
        <Input label="Email" value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} placeholder="Email address" type="email" className="col-span-2" />
        <Input label="Address" value={form.address} onChange={v => setForm(f => ({ ...f, address: v }))} placeholder="Full address" className="col-span-2" />
        <Select label="Assigned Doctor" value={form.doctor} onChange={v => setForm(f => ({ ...f, doctor: v }))} options={doctors} required className="col-span-2" />
      </form>
    </Modal>
  );
}

export default function Patients() {
  const { state, dispatch, navigate, toast } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showRegister, setShowRegister] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  const filtered = state.patients.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.uhid.toLowerCase().includes(search.toLowerCase()) || p.doctor.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function viewProfile(id: string) {
    dispatch({ type: 'SELECT_PATIENT', id });
    navigate('patient-profile');
  }

  return (
    <div>
      <PageHeader title="Patients" subtitle="Manage patient registrations, records and hospital visits."
        actions={
          <>
            <Btn variant="secondary" icon={<Download size={14} />}>Export</Btn>
            <Btn icon={<Plus size={14} />} onClick={() => setShowRegister(true)}>Register Patient</Btn>
          </>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <SearchInput value={search} onChange={v => { setSearch(v); setPage(1); }} placeholder="Search patients, UHID, doctor..." />
        <div className="flex gap-1.5 flex-wrap">
          {STATUS_FILTERS.map(s => (
            <button key={s} onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition ${statusFilter === s ? 'bg-sky-600 text-white border-sky-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'}`}>
              {s}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 ml-auto text-xs text-slate-400">
          <span>{filtered.length} patients</span>
        </div>
      </div>

      <TableWrapper>
        <thead>
          <tr>
            <Th>UHID</Th>
            <Th>Patient</Th>
            <Th>Age / Gender</Th>
            <Th>Phone</Th>
            <Th>Blood</Th>
            <Th>Doctor</Th>
            <Th>Last Visit</Th>
            <Th>Status</Th>
            <Th>Actions</Th>
          </tr>
        </thead>
        <tbody>
          {paged.length === 0 ? (
            <tr><td colSpan={9}><EmptyState title="No patients found" message="Try changing your search or filters." /></td></tr>
          ) : paged.map(p => (
            <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer" onClick={() => viewProfile(p.id)}>
              <Td><MonoId id={p.uhid} /></Td>
              <Td>
                <div className="flex items-center gap-2">
                  <Avatar name={p.name} size="sm" />
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-200 text-sm">{p.name}</p>
                    <p className="text-xs text-slate-400">{p.email}</p>
                  </div>
                </div>
              </Td>
              <Td><span className="text-slate-600 dark:text-slate-400">{p.age} yr · {p.gender}</span></Td>
              <Td><span className="font-mono-data text-xs">{p.phone}</span></Td>
              <Td><Badge label={p.bloodGroup} variant="blue" /></Td>
              <Td><span className="text-xs text-slate-600 dark:text-slate-400">{p.doctor}</span></Td>
              <Td><span className="text-xs text-slate-500">{p.lastVisit}</span></Td>
              <Td><PatientStatusBadge status={p.status} /></Td>
              <Td>
                <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                  <button onClick={() => viewProfile(p.id)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition text-slate-500 hover:text-sky-600"><Eye size={14} /></button>
                  <button onClick={() => { setOpenMenu(openMenu === p.id ? null : p.id); }}
                    className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition text-slate-500">
                    <MoreHorizontal size={14} />
                  </button>
                  {openMenu === p.id && (
                    <div className="absolute z-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg p-1 w-36">
                      <button className="w-full text-left text-xs px-2.5 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded text-slate-600 dark:text-slate-400">Edit Patient</button>
                      <button className="w-full text-left text-xs px-2.5 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded text-slate-600 dark:text-slate-400" onClick={() => { navigate('appointments'); setOpenMenu(null); }}>Book Appointment</button>
                      <button className="w-full text-left text-xs px-2.5 py-1.5 hover:bg-red-50 dark:hover:bg-red-950 rounded text-red-600"
                        onClick={() => { setDeletingId(p.id); setOpenMenu(null); }}>Delete</button>
                    </div>
                  )}
                </div>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrapper>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-xs text-slate-400">Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}</p>
          <div className="flex gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="px-2.5 py-1 text-xs border border-slate-200 dark:border-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition">Prev</button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pg = i + 1;
              return (
                <button key={pg} onClick={() => setPage(pg)}
                  className={`px-2.5 py-1 text-xs rounded-lg transition ${pg === page ? 'bg-sky-600 text-white' : 'border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>{pg}</button>
              );
            })}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="px-2.5 py-1 text-xs border border-slate-200 dark:border-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition">Next</button>
          </div>
        </div>
      )}

      <RegisterModal open={showRegister} onClose={() => setShowRegister(false)} />
      <ConfirmModal open={!!deletingId} onClose={() => setDeletingId(null)}
        onConfirm={() => { dispatch({ type: 'DELETE_PATIENT', id: deletingId! }); toast('Patient deleted', 'error'); }}
        title="Delete Patient" message="Are you sure you want to delete this patient? This action cannot be undone." />
    </div>
  );
}
