import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../context';
import { KPICard, PageHeader, TableWrapper, Th, Td, MonoId, Badge, Avatar, Btn, Modal, Input, Select, SearchInput } from '../components/UI';
import { BedDouble, Activity, TrendingUp, Clock } from 'lucide-react';
import type { Admission } from '../types';

const WARDS = ['General Ward', 'ICU', 'Private Ward', 'Semi Private Ward', 'Emergency Ward', 'Maternity Ward'];

function AdmitModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, dispatch, toast } = useApp();
  const [form, setForm] = useState({ patient: '', doctor: '', ward: '', room: '', bed: '', diagnosis: '' });

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    const id = `ADM-2026-${String(Math.floor(Math.random() * 900) + 100).padStart(5, '0')}`;
    const adm: Admission = { id, patientId: '', patient: form.patient, doctor: form.doctor, ward: form.ward, room: form.room, bed: form.bed, admissionDate: '03 Sep 2026', status: 'Active', diagnosis: form.diagnosis, days: 0 };
    dispatch({ type: 'ADD_ADMISSION', admission: adm });
    toast('Patient admitted successfully');
    onClose();
    setForm({ patient: '', doctor: '', ward: '', room: '', bed: '', diagnosis: '' });
  }

  const doctors = state.doctors.map(d => d.name);
  return (
    <Modal open={open} onClose={onClose} title="Admit Patient" size="lg"
      footer={<><Btn variant="secondary" onClick={onClose}>Cancel</Btn><Btn onClick={() => submit()}>Admit Patient</Btn></>}>
      <form onSubmit={submit} className="grid grid-cols-2 gap-4">
        <Input label="Patient Name" value={form.patient} onChange={v => setForm(f => ({ ...f, patient: v }))} placeholder="Full name" required className="col-span-2" />
        <Select label="Admitting Doctor" value={form.doctor} onChange={v => setForm(f => ({ ...f, doctor: v }))} options={doctors} required />
        <Select label="Ward" value={form.ward} onChange={v => setForm(f => ({ ...f, ward: v }))} options={WARDS} required />
        <Input label="Room" value={form.room} onChange={v => setForm(f => ({ ...f, room: v }))} placeholder="e.g. Room 201" required />
        <Input label="Bed" value={form.bed} onChange={v => setForm(f => ({ ...f, bed: v }))} placeholder="e.g. Bed 01" required />
        <Input label="Diagnosis" value={form.diagnosis} onChange={v => setForm(f => ({ ...f, diagnosis: v }))} placeholder="Admission diagnosis" required className="col-span-2" />
      </form>
    </Modal>
  );
}

export default function IPD() {
  const { state, dispatch, toast } = useApp();
  const [search, setSearch] = useState('');
  const [showAdmit, setShowAdmit] = useState(false);

  const active = state.admissions.filter(a => a.status === 'Active');
  const discharged = state.admissions.filter(a => a.status === 'Discharged');

  const filtered = state.admissions.filter(a =>
    !search || a.patient.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase())
  );

  function discharge(id: string) {
    dispatch({ type: 'UPDATE_ADMISSION', id, data: { status: 'Discharged' } });
    toast('Patient discharged successfully');
  }

  return (
    <div>
      <PageHeader title="IPD — Inpatient Department" subtitle="Manage hospital admissions and inpatients."
        actions={<Btn icon={<Plus size={14} />} onClick={() => setShowAdmit(true)}>New Admission</Btn>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KPICard title="Active Admissions" value={String(active.length)} sub="Currently admitted" icon={<BedDouble size={18} />} color="sky" />
        <KPICard title="Today's Admissions" value="24" sub="Admitted today" icon={<TrendingUp size={18} />} color="violet" />
        <KPICard title="Today's Discharges" value="18" sub="Discharged today" icon={<Activity size={18} />} color="emerald" />
        <KPICard title="Average Stay" value="4.2 Days" sub="This month" icon={<Clock size={18} />} color="amber" />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search patient, admission ID..." />
        <span className="text-xs text-slate-400 ml-auto">{filtered.length} admissions</span>
      </div>

      <TableWrapper>
        <thead>
          <tr>
            <Th>Admission ID</Th>
            <Th>Patient</Th>
            <Th>Doctor</Th>
            <Th>Ward / Room</Th>
            <Th>Bed</Th>
            <Th>Admitted</Th>
            <Th>Days</Th>
            <Th>Diagnosis</Th>
            <Th>Status</Th>
            <Th>Actions</Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(a => (
            <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
              <Td><MonoId id={a.id} /></Td>
              <Td>
                <div className="flex items-center gap-2">
                  <Avatar name={a.patient} size="sm" />
                  <span className="font-medium text-sm text-slate-800 dark:text-slate-200">{a.patient}</span>
                </div>
              </Td>
              <Td><span className="text-xs text-slate-600 dark:text-slate-400">{a.doctor}</span></Td>
              <Td><span className="text-sm text-slate-700 dark:text-slate-300">{a.ward}</span></Td>
              <Td><span className="text-xs font-mono-data text-slate-600 dark:text-slate-400">{a.bed}</span></Td>
              <Td><span className="text-xs text-slate-500">{a.admissionDate}</span></Td>
              <Td><span className="text-sm font-medium text-slate-700 dark:text-slate-300">{a.days}d</span></Td>
              <Td><span className="text-xs text-slate-500 line-clamp-1 max-w-[140px]">{a.diagnosis}</span></Td>
              <Td>
                <Badge
                  label={a.status}
                  variant={a.status === 'Active' ? 'blue' : a.status === 'Discharged' ? 'green' : 'gray'}
                  dot
                />
              </Td>
              <Td>
                <div className="flex gap-1">
                  {a.status === 'Active' && (
                    <button onClick={() => discharge(a.id)}
                      className="px-2 py-1 text-xs bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-md hover:bg-emerald-100 transition">
                      Discharge
                    </button>
                  )}
                  <button className="px-2 py-1 text-xs border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition">View</button>
                </div>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrapper>

      <AdmitModal open={showAdmit} onClose={() => setShowAdmit(false)} />
    </div>
  );
}
