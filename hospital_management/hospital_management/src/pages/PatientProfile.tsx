import React, { useState } from 'react';
import { ArrowLeft, Phone, Mail, MapPin, Activity, Plus, Calendar, Receipt, BedDouble, FileText } from 'lucide-react';
import { useApp } from '../context';
import { Tabs, Badge, PatientStatusBadge, AppointmentStatusBadge, InvoiceStatusBadge, LabStatusBadge, Avatar, Card, StatRow, Btn, MonoId } from '../components/UI';

export default function PatientProfile() {
  const { state, dispatch, navigate, toast } = useApp();
  const [tab, setTab] = useState('Overview');
  const patient = state.patients.find(p => p.id === state.selectedPatientId);

  if (!patient) return (
    <div className="flex flex-col items-center justify-center h-64">
      <p className="text-slate-500">Patient not found</p>
      <Btn variant="secondary" onClick={() => navigate('patients')} className="mt-3">Back to Patients</Btn>
    </div>
  );

  const patientApts = state.appointments.filter(a => a.patientId === patient.id);
  const patientLabs = state.labOrders.filter(l => l.patientId === patient.id);
  const patientInvoices = state.invoices.filter(i => i.patientId === patient.id);
  const patientRx = state.prescriptions.filter(p => p.patientId === patient.id);
  const patientAdm = state.admissions.filter(a => a.patientId === patient.id);

  const TABS = ['Overview', 'Appointments', 'Medical Records', 'Prescriptions', 'Lab Reports', 'Admissions', 'Billing'];

  return (
    <div>
      {/* Back */}
      <button onClick={() => navigate('patients')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 mb-4 transition">
        <ArrowLeft size={14} /> Back to Patients
      </button>

      {/* Header */}
      <Card className="mb-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-start gap-4">
            <Avatar name={patient.name} size="lg" />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">{patient.name}</h1>
                <PatientStatusBadge status={patient.status} />
              </div>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <MonoId id={patient.uhid} />
                <span className="text-slate-300 dark:text-slate-600">·</span>
                <span className="text-sm text-slate-500">{patient.age} Years · {patient.gender}</span>
                <span className="text-slate-300 dark:text-slate-600">·</span>
                <Badge label={patient.bloodGroup} variant="red" />
              </div>
              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <span className="flex items-center gap-1 text-xs text-slate-500"><Phone size={12} /> {patient.phone}</span>
                <span className="flex items-center gap-1 text-xs text-slate-500"><Mail size={12} /> {patient.email}</span>
                <span className="flex items-center gap-1 text-xs text-slate-500"><MapPin size={12} /> {patient.address}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn variant="secondary" size="sm" icon={<Calendar size={13} />} onClick={() => { navigate('appointments'); toast('Opening appointment booking for ' + patient.name); }}>Book Appointment</Btn>
            <Btn variant="secondary" size="sm" icon={<BedDouble size={13} />} onClick={() => { navigate('ipd'); toast('Opening admission form for ' + patient.name); }}>Admit Patient</Btn>
            <Btn size="sm" icon={<Receipt size={13} />} onClick={() => { navigate('billing'); toast('Creating bill for ' + patient.name); }}>Create Bill</Btn>
          </div>
        </div>
      </Card>

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      {tab === 'Overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-4">
            {/* Vitals */}
            <Card>
              <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-2">
                <Activity size={16} className="text-sky-600" /> Current Vitals
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {[
                  { label: 'Blood Pressure', val: patient.vitals.bp, unit: 'mmHg', alert: patient.vitals.bp.split('/')[0] !== '--' && parseInt(patient.vitals.bp) > 130 },
                  { label: 'Pulse Rate', val: patient.vitals.pulse ? `${patient.vitals.pulse}` : '--', unit: 'bpm', alert: patient.vitals.pulse > 100 || patient.vitals.pulse < 60 },
                  { label: 'Temperature', val: patient.vitals.temp.replace('°F', ''), unit: '°F', alert: false },
                  { label: 'SpO₂', val: patient.vitals.spo2 ? `${patient.vitals.spo2}` : '--', unit: '%', alert: patient.vitals.spo2 < 94 },
                  { label: 'Weight', val: patient.vitals.weight.replace(' kg', ''), unit: 'kg', alert: false },
                  { label: 'Height', val: patient.vitals.height.replace(' cm', ''), unit: 'cm', alert: false },
                ].map(v => (
                  <div key={v.label} className={`text-center p-3 rounded-xl border ${v.alert ? 'bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-900' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'}`}>
                    <p className={`text-lg font-bold ${v.alert ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-slate-100'}`}>{v.val}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{v.unit}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{v.label}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Diagnosis */}
            <Card>
              <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200 mb-3">Current Diagnosis</h3>
              {patient.diagnosis ? (
                <p className="text-sm text-slate-600 dark:text-slate-400">{patient.diagnosis}</p>
              ) : (
                <p className="text-sm text-slate-400">No active diagnosis on record.</p>
              )}
              {patient.allergies.length > 0 && (
                <div className="mt-3">
                  <p className="text-xs font-semibold text-slate-500 mb-1.5">Allergies</p>
                  <div className="flex flex-wrap gap-1.5">
                    {patient.allergies.map(a => (
                      <Badge key={a} label={a} variant="red" />
                    ))}
                  </div>
                </div>
              )}
            </Card>

            {/* Recent appointments */}
            <Card>
              <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200 mb-3">Recent Appointments</h3>
              {patientApts.length === 0 ? (
                <p className="text-sm text-slate-400">No appointments found.</p>
              ) : patientApts.slice(0, 3).map(a => (
                <div key={a.id} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{a.doctor}</p>
                    <p className="text-xs text-slate-400">{a.date} · {a.time} · {a.type}</p>
                  </div>
                  <AppointmentStatusBadge status={a.status} />
                </div>
              ))}
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200 mb-3">Patient Info</h3>
              <StatRow label="UHID" value={patient.uhid} />
              <StatRow label="Age" value={`${patient.age} years`} />
              <StatRow label="Gender" value={patient.gender} />
              <StatRow label="Blood Group" value={patient.bloodGroup} />
              <StatRow label="Phone" value={patient.phone} />
              <StatRow label="Doctor" value={patient.doctor} />
              <StatRow label="Last Visit" value={patient.lastVisit} />
            </Card>

            {patient.balance > 0 && (
              <Card>
                <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200 mb-2">Outstanding Balance</h3>
                <p className="text-2xl font-bold text-red-600">₹{patient.balance.toLocaleString()}</p>
                <Btn size="sm" className="mt-3 w-full" onClick={() => { navigate('billing'); toast('Opening billing for ' + patient.name); }}>
                  Clear Balance
                </Btn>
              </Card>
            )}

            {/* Medical timeline */}
            <Card>
              <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200 mb-3">Medical Timeline</h3>
              <div className="space-y-3">
                {[
                  { date: patient.lastVisit, event: 'OPD Consultation', sub: patient.doctor, dot: 'bg-sky-500' },
                  ...(patientLabs.slice(0, 2).map(l => ({ date: l.ordered.split(' ')[0], event: 'Lab Order', sub: l.tests[0], dot: 'bg-violet-500' }))),
                  ...(patientRx.slice(0, 1).map(r => ({ date: r.date, event: 'Prescription', sub: r.diagnosis, dot: 'bg-emerald-500' }))),
                ].slice(0, 5).map((t, i) => (
                  <div key={i} className="flex gap-2.5">
                    <div className="flex flex-col items-center">
                      <div className={`w-2 h-2 rounded-full mt-1 ${t.dot}`} />
                      {i < 4 && <div className="w-px flex-1 bg-slate-200 dark:bg-slate-800 mt-1" />}
                    </div>
                    <div className="pb-2">
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{t.event}</p>
                      <p className="text-[10px] text-slate-400">{t.sub}</p>
                      <p className="text-[10px] text-slate-400">{t.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === 'Appointments' && (
        <Card>
          {patientApts.length === 0 ? (
            <p className="text-sm text-slate-400">No appointments found for this patient.</p>
          ) : (
            <div className="space-y-0">
              {patientApts.map(a => (
                <div key={a.id} className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <MonoId id={a.id} />
                      <Badge label={a.type} variant="gray" />
                    </div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{a.doctor} · {a.department}</p>
                    <p className="text-xs text-slate-400">{a.date} at {a.time}</p>
                    {a.reason && <p className="text-xs text-slate-500 mt-0.5">Reason: {a.reason}</p>}
                  </div>
                  <AppointmentStatusBadge status={a.status} />
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {tab === 'Lab Reports' && (
        <Card>
          {patientLabs.length === 0 ? (
            <p className="text-sm text-slate-400">No lab orders found for this patient.</p>
          ) : patientLabs.map(l => (
            <div key={l.id} className="py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
              <div className="flex items-center justify-between mb-1">
                <MonoId id={l.id} />
                <div className="flex gap-2"><LabStatusBadge status={l.status} /></div>
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{l.tests.join(', ')}</p>
              <p className="text-xs text-slate-400 mt-0.5">{l.ordered}</p>
              {l.result && <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 bg-slate-50 dark:bg-slate-800 px-2 py-1.5 rounded-lg">{l.result}</p>}
            </div>
          ))}
        </Card>
      )}

      {tab === 'Prescriptions' && (
        <Card>
          {patientRx.length === 0 ? (
            <p className="text-sm text-slate-400">No prescriptions found for this patient.</p>
          ) : patientRx.map(rx => (
            <div key={rx.id} className="mb-4 pb-4 border-b border-slate-100 dark:border-slate-800 last:border-0">
              <div className="flex items-center justify-between mb-2">
                <MonoId id={rx.id} />
                <span className="text-xs text-slate-400">{rx.date}</span>
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{rx.doctor}</p>
              <p className="text-xs text-slate-500 mb-2">Diagnosis: {rx.diagnosis}</p>
              <div className="space-y-1">
                {rx.medicines.map((m, i) => (
                  <div key={i} className="text-xs text-slate-600 dark:text-slate-400 flex gap-2">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{m.name}</span>
                    <span>{m.dosage}</span>
                    <span className="text-slate-400">·</span>
                    <span>{m.frequency}</span>
                    <span className="text-slate-400">·</span>
                    <span>{m.duration}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Card>
      )}

      {tab === 'Billing' && (
        <Card>
          {patientInvoices.length === 0 ? (
            <p className="text-sm text-slate-400">No invoices found for this patient.</p>
          ) : patientInvoices.map(inv => (
            <div key={inv.id} className="py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
              <div className="flex items-center justify-between mb-1">
                <MonoId id={inv.id} />
                <InvoiceStatusBadge status={inv.status} />
              </div>
              <div className="flex items-center gap-4 text-sm mt-1">
                <div><span className="text-slate-400">Total: </span><span className="font-semibold text-slate-800 dark:text-slate-200">₹{inv.amount.toLocaleString()}</span></div>
                <div><span className="text-slate-400">Paid: </span><span className="font-semibold text-emerald-600">₹{inv.paid.toLocaleString()}</span></div>
                {inv.balance > 0 && <div><span className="text-slate-400">Due: </span><span className="font-semibold text-red-600">₹{inv.balance.toLocaleString()}</span></div>}
              </div>
              <p className="text-xs text-slate-400 mt-1">{inv.date}</p>
            </div>
          ))}
        </Card>
      )}

      {tab === 'Admissions' && (
        <Card>
          {patientAdm.length === 0 ? (
            <p className="text-sm text-slate-400">No admissions found for this patient.</p>
          ) : patientAdm.map(a => (
            <div key={a.id} className="py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
              <div className="flex items-center justify-between mb-1">
                <MonoId id={a.id} />
                <Badge label={a.status} variant={a.status === 'Active' ? 'blue' : 'green'} dot />
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{a.ward} · Room {a.room} · {a.bed}</p>
              <p className="text-xs text-slate-400 mt-0.5">{a.doctor} · {a.admissionDate} · {a.days} days</p>
              <p className="text-xs text-slate-500 mt-0.5">Diagnosis: {a.diagnosis}</p>
            </div>
          ))}
        </Card>
      )}

      {(tab === 'Medical Records' || tab === 'Documents' || tab === 'History') && (
        <Card>
          <p className="text-sm text-slate-400 text-center py-8">
            {tab === 'Medical Records' ? 'Medical records and reports will appear here.' : tab === 'Documents' ? 'Uploaded documents will appear here.' : 'Full patient history will appear here.'}
          </p>
        </Card>
      )}
    </div>
  );
}
