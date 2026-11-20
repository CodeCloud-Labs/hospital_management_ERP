import React, { useState } from 'react';
import { useApp } from '../context';
import { PageHeader, BedStatusBadge, Drawer, Btn, Select, Input, Badge } from '../components/UI';
import type { Bed } from '../types';

const WARDS = ['All', 'General Ward', 'ICU', 'Private Ward', 'Emergency Ward'];
const STATUS_COLORS: Record<string, string> = {
  Available: 'bg-emerald-50 border-emerald-300 dark:bg-emerald-950 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900',
  Occupied: 'bg-red-50 border-red-300 dark:bg-red-950 dark:border-red-800',
  Reserved: 'bg-amber-50 border-amber-300 dark:bg-amber-950 dark:border-amber-800',
  Cleaning: 'bg-sky-50 border-sky-300 dark:bg-sky-950 dark:border-sky-800',
  Maintenance: 'bg-slate-100 border-slate-300 dark:bg-slate-800 dark:border-slate-700',
};
const STATUS_DOT: Record<string, string> = {
  Available: 'bg-emerald-500', Occupied: 'bg-red-500', Reserved: 'bg-amber-500', Cleaning: 'bg-sky-500', Maintenance: 'bg-slate-400',
};

function BedCard({ bed, onClick }: { bed: Bed; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`w-full text-left p-3 rounded-xl border-2 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md ${STATUS_COLORS[bed.status]}`}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-display font-bold text-slate-800 dark:text-slate-200 text-sm">{bed.bedNo}</span>
        <div className={`w-2.5 h-2.5 rounded-full ${STATUS_DOT[bed.status]}`} />
      </div>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{bed.status}</p>
      {bed.patient && <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 truncate">{bed.patient}</p>}
      {bed.since && <p className="text-[10px] text-slate-400 mt-0.5">{bed.since}</p>}
    </button>
  );
}

export default function Beds() {
  const { state, dispatch, toast } = useApp();
  const [wardFilter, setWardFilter] = useState('All');
  const [selectedBed, setSelectedBed] = useState<Bed | null>(null);
  const [patientName, setPatientName] = useState('');
  const [doctor, setDoctor] = useState('');

  const beds = wardFilter === 'All' ? state.beds : state.beds.filter(b => b.ward === wardFilter);
  const wards = [...new Set(beds.map(b => b.ward))];

  const stats = {
    total: state.beds.length,
    available: state.beds.filter(b => b.status === 'Available').length,
    occupied: state.beds.filter(b => b.status === 'Occupied').length,
    reserved: state.beds.filter(b => b.status === 'Reserved').length,
  };

  function allocate() {
    if (!selectedBed || !patientName) return;
    dispatch({ type: 'UPDATE_BED', id: selectedBed.id, data: { status: 'Occupied', patient: patientName, doctor, since: '03 Sep 2026' } });
    toast('Bed allocated successfully');
    setSelectedBed(null);
    setPatientName('');
    setDoctor('');
  }

  function discharge(bed: Bed) {
    dispatch({ type: 'UPDATE_BED', id: bed.id, data: { status: 'Cleaning', patient: undefined, patientId: undefined, doctor: undefined, since: undefined } });
    toast('Patient discharged. Bed set to cleaning.');
    setSelectedBed(null);
  }

  function cleaningDone(bed: Bed) {
    dispatch({ type: 'UPDATE_BED', id: bed.id, data: { status: 'Available' } });
    toast('Bed is now available');
    setSelectedBed(null);
  }

  return (
    <div>
      <PageHeader title="Beds & Wards" subtitle="Visual bed management across all hospital wards." />

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {[
          { label: 'Total Beds', val: stats.total, cls: 'text-slate-800 dark:text-slate-200' },
          { label: 'Available', val: stats.available, cls: 'text-emerald-600' },
          { label: 'Occupied', val: stats.occupied, cls: 'text-red-600' },
          { label: 'Reserved', val: stats.reserved, cls: 'text-amber-600' },
        ].map(s => (
          <div key={s.label} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-center">
            <p className={`text-2xl font-display font-bold ${s.cls}`}>{s.val}</p>
            <p className="text-xs text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Ward filter */}
      <div className="flex gap-1.5 flex-wrap mb-5">
        {WARDS.map(w => (
          <button key={w} onClick={() => setWardFilter(w)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition ${wardFilter === w ? 'bg-sky-600 text-white border-sky-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'}`}>
            {w}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-5 flex-wrap">
        {Object.entries(STATUS_DOT).map(([s, c]) => (
          <div key={s} className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${c}`} />
            <span className="text-xs text-slate-500">{s}</span>
          </div>
        ))}
      </div>

      {/* Bed grid by ward and room */}
      <div className="space-y-6">
        {wards.map(ward => {
          const wardBeds = beds.filter(b => b.ward === ward);
          const rooms = [...new Set(wardBeds.map(b => b.room))];
          return (
            <div key={ward}>
              <div className="flex items-center gap-3 mb-3">
                <h2 className="font-display font-bold text-slate-800 dark:text-slate-200">{ward}</h2>
                <span className="text-xs text-slate-400">{wardBeds.filter(b => b.status === 'Occupied').length}/{wardBeds.length} occupied</span>
              </div>
              <div className="space-y-4">
                {rooms.map(room => {
                  const roomBeds = wardBeds.filter(b => b.room === room);
                  return (
                    <div key={room}>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{room}</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
                        {roomBeds.map(bed => (
                          <BedCard key={bed.id} bed={bed} onClick={() => setSelectedBed(bed)} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bed details drawer */}
      {selectedBed && (
        <Drawer open={!!selectedBed} onClose={() => setSelectedBed(null)} title="Bed Details">
          <div className="space-y-4">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 text-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${STATUS_DOT[selectedBed.status]} bg-opacity-20`}>
                <div className={`w-4 h-4 rounded-full ${STATUS_DOT[selectedBed.status]}`} />
              </div>
              <p className="font-display font-bold text-slate-800 dark:text-slate-200 text-lg">{selectedBed.bedNo}</p>
              <p className="text-sm text-slate-500">{selectedBed.room} · {selectedBed.ward}</p>
            </div>
            <BedStatusBadge status={selectedBed.status} />

            {selectedBed.status === 'Occupied' && selectedBed.patient && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500 uppercase">Current Patient</p>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{selectedBed.patient}</p>
                  {selectedBed.doctor && <p className="text-xs text-slate-500 mt-0.5">{selectedBed.doctor}</p>}
                  {selectedBed.since && <p className="text-xs text-slate-400 mt-0.5">Since: {selectedBed.since}</p>}
                </div>
                <Btn variant="danger" className="w-full" onClick={() => discharge(selectedBed)}>Discharge Patient</Btn>
              </div>
            )}

            {selectedBed.status === 'Available' && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-500 uppercase">Allocate Bed</p>
                <Input label="Patient Name" value={patientName} onChange={setPatientName} placeholder="Enter patient name" />
                <Select label="Attending Doctor" value={doctor} onChange={setDoctor} options={state.doctors.map(d => d.name)} />
                <Btn className="w-full" onClick={allocate}>Allocate Bed</Btn>
              </div>
            )}

            {selectedBed.status === 'Cleaning' && (
              <Btn className="w-full" variant="success" onClick={() => cleaningDone(selectedBed)}>Mark as Available</Btn>
            )}

            {selectedBed.status === 'Reserved' && (
              <Btn className="w-full" onClick={() => { dispatch({ type: 'UPDATE_BED', id: selectedBed.id, data: { status: 'Available' } }); toast('Reservation cancelled'); setSelectedBed(null); }}>Cancel Reservation</Btn>
            )}
          </div>
        </Drawer>
      )}
    </div>
  );
}
