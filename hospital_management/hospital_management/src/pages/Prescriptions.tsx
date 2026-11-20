import React, { useState } from 'react';
import { Plus, Printer, Eye } from 'lucide-react';
import { useApp } from '../context';
import { PageHeader, TableWrapper, Th, Td, MonoId, Avatar, Btn, Drawer, SearchInput } from '../components/UI';

export default function Prescriptions() {
  const { state } = useApp();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof state.prescriptions[0] | null>(null);

  const filtered = state.prescriptions.filter(p =>
    !search || p.patient.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Prescriptions" subtitle="Manage and view patient prescriptions."
        actions={<Btn icon={<Plus size={14} />} onClick={() => {}}>New Prescription</Btn>}
      />
      <div className="flex items-center gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search prescription, patient..." />
      </div>
      <TableWrapper>
        <thead>
          <tr>
            <Th>Rx ID</Th>
            <Th>Patient</Th>
            <Th>Doctor</Th>
            <Th>Diagnosis</Th>
            <Th>Date</Th>
            <Th>Medicines</Th>
            <Th>Actions</Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(p => (
            <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
              <Td><MonoId id={p.id} /></Td>
              <Td>
                <div className="flex items-center gap-2">
                  <Avatar name={p.patient} size="sm" />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{p.patient}</span>
                </div>
              </Td>
              <Td><span className="text-xs text-slate-500">{p.doctor}</span></Td>
              <Td><span className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 max-w-[160px]">{p.diagnosis}</span></Td>
              <Td><span className="text-xs text-slate-500">{p.date}</span></Td>
              <Td><span className="text-sm font-medium text-slate-700 dark:text-slate-300">{p.medicines.length} drugs</span></Td>
              <Td>
                <div className="flex gap-1">
                  <button onClick={() => setSelected(p)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition text-slate-500 hover:text-sky-600"><Eye size={14} /></button>
                  <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition text-slate-500"><Printer size={14} /></button>
                </div>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrapper>

      {selected && (
        <Drawer open={!!selected} onClose={() => setSelected(null)} title="Prescription Details" width="lg">
          <div className="space-y-4">
            {/* Header */}
            <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-4">
              <p className="font-display font-bold text-slate-900 dark:text-slate-100 text-lg">MEDICARE HOSPITAL</p>
              <p className="text-xs text-slate-400">Prescription</p>
              <p className="font-mono-data text-sm text-sky-600 mt-1">{selected.id}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-slate-400 mb-0.5">Patient</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{selected.patient}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-0.5">Doctor</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{selected.doctor}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-0.5">Date</p>
                <p className="text-slate-700 dark:text-slate-300">{selected.date}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-0.5">Diagnosis</p>
                <p className="text-slate-700 dark:text-slate-300">{selected.diagnosis}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Medicines</p>
              <div className="space-y-2">
                {selected.medicines.map((m, i) => (
                  <div key={i} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{m.name}</p>
                      <span className="text-xs bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-400 px-2 py-0.5 rounded-full">{m.route}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1 text-xs text-slate-500">
                      <span>Dose: {m.dosage}</span>
                      <span>Freq: {m.frequency}</span>
                      <span>Dur: {m.duration}</span>
                    </div>
                    {m.instructions && <p className="text-xs text-slate-400 mt-1">Note: {m.instructions}</p>}
                  </div>
                ))}
              </div>
            </div>
            {selected.notes && (
              <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-xl p-3">
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">Doctor's Notes</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">{selected.notes}</p>
              </div>
            )}
            <div className="flex gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <Btn variant="secondary" icon={<Printer size={14} />} className="flex-1" onClick={() => window.print()}>Print</Btn>
            </div>
          </div>
        </Drawer>
      )}
    </div>
  );
}
