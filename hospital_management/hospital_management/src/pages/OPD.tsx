import React, { useState } from 'react';
import { Clock, Users, CheckCircle, Activity, ArrowRight } from 'lucide-react';
import { useApp } from '../context';
import { KPICard, Badge, Avatar, AppointmentStatusBadge, PageHeader, Card, Btn } from '../components/UI';
import type { Appointment } from '../types';

const PRIORITY_COLORS: Record<string, string> = {
  Critical: 'bg-red-600 text-white',
  Urgent: 'bg-amber-500 text-white',
  Normal: 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-400',
};

function getPriority(a: Appointment) {
  if (['In Consultation', 'Checked-in'].includes(a.status)) return 'Critical';
  if (a.type === 'Emergency') return 'Urgent';
  return 'Normal';
}

export default function OPD() {
  const { state, dispatch, navigate, toast } = useApp();

  const opdApts = state.appointments.filter(a =>
    ['Scheduled', 'Confirmed', 'Checked-in', 'In Consultation', 'Completed'].includes(a.status)
    && a.date === '03 Sep 2026'
  );

  const waiting = opdApts.filter(a => a.status === 'Confirmed' || a.status === 'Scheduled').length;
  const inConsult = opdApts.filter(a => a.status === 'In Consultation').length;
  const completed = opdApts.filter(a => a.status === 'Completed').length;
  const checkedIn = opdApts.filter(a => a.status === 'Checked-in').length;

  function callPatient(id: string, patient: string) {
    dispatch({ type: 'UPDATE_APPOINTMENT', id, data: { status: 'Checked-in' } });
    toast(`Calling patient: ${patient}`);
  }

  function startConsult(id: string) {
    dispatch({ type: 'UPDATE_APPOINTMENT', id, data: { status: 'In Consultation' } });
    toast('Consultation started');
  }

  function complete(id: string) {
    dispatch({ type: 'UPDATE_APPOINTMENT', id, data: { status: 'Completed' } });
    toast('Consultation completed');
  }

  function goToConsultation(aptId: string) {
    dispatch({ type: 'SELECT_APPOINTMENT', id: aptId });
    navigate('consultation');
  }

  return (
    <div>
      <PageHeader title="OPD — Outpatient Department" subtitle="Manage patient queue and consultations for today." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KPICard title="Waiting Patients" value={String(waiting + checkedIn)} sub="In queue" icon={<Users size={18} />} color="amber" />
        <KPICard title="In Consultation" value={String(inConsult)} sub="Currently" icon={<Activity size={18} />} color="violet" />
        <KPICard title="Completed" value={String(completed)} sub="Today" icon={<CheckCircle size={18} />} color="emerald" />
        <KPICard title="Average Wait Time" value="18 min" sub="Today's average" icon={<Clock size={18} />} color="sky" />
      </div>

      {/* Queue by doctor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {['Dr. Rahul Sharma', 'Dr. Priya Mehta', 'Dr. Amit Verma', 'Dr. Sanjay Gupta'].map(doc => {
          const docApts = opdApts.filter(a => a.doctor === doc).sort((a, b) => a.tokenNo - b.tokenNo);
          if (docApts.length === 0) return null;
          return (
            <Card key={doc}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200">{doc}</h3>
                  <p className="text-xs text-slate-400">{docApts[0]?.department} · OPD-{Math.floor(Math.random() * 10) + 1}</p>
                </div>
                <Badge label={`${docApts.length} patients`} variant="blue" />
              </div>
              <div className="space-y-2">
                {docApts.map(a => {
                  const priority = getPriority(a);
                  return (
                    <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${PRIORITY_COLORS[priority]}`}>
                        {a.tokenNo}
                      </div>
                      <Avatar name={a.patient} size="sm" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{a.patient}</p>
                        <p className="text-xs text-slate-400">{a.time} · {a.type}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <AppointmentStatusBadge status={a.status} />
                        {a.status === 'Scheduled' && (
                          <button onClick={() => callPatient(a.id, a.patient)}
                            className="px-2 py-1 text-xs bg-sky-600 text-white rounded-md hover:bg-sky-700 transition">Call</button>
                        )}
                        {a.status === 'Checked-in' && (
                          <button onClick={() => startConsult(a.id)}
                            className="px-2 py-1 text-xs bg-violet-600 text-white rounded-md hover:bg-violet-700 transition">Start</button>
                        )}
                        {a.status === 'In Consultation' && (
                          <div className="flex gap-1">
                            <button onClick={() => goToConsultation(a.id)}
                              className="px-2 py-1 text-xs bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition flex items-center gap-1">
                              Consult <ArrowRight size={11} />
                            </button>
                            <button onClick={() => complete(a.id)}
                              className="px-2 py-1 text-xs bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition">Done</button>
                          </div>
                        )}
                        {a.status === 'Completed' && (
                          <span className="text-xs text-emerald-500">✓</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
