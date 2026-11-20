import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Save, Printer } from 'lucide-react';
import { useApp } from '../context';
import { Card, Btn, Input, Textarea, Select, Badge, PageHeader } from '../components/UI';

interface Med { name: string; dosage: string; frequency: string; duration: string; route: string; instructions: string; }

const FREQUENCIES = ['Once daily', 'Twice daily', 'Thrice daily', 'Four times daily', 'Every 6 hours', 'Every 8 hours', 'Once weekly', 'As needed'];
const ROUTES = ['Oral', 'IV', 'IM', 'Subcutaneous', 'Topical', 'Inhalation', 'Sublingual'];

export default function Consultation() {
  const { state, navigate, dispatch, toast } = useApp();
  const apt = state.appointments.find(a => a.id === state.selectedAppointmentId)
    ?? state.appointments.find(a => a.status === 'In Consultation')
    ?? state.appointments[2];
  const patient = state.patients.find(p => p.id === apt?.patientId) ?? state.patients[0];

  const [vitals, setVitals] = useState({ bp: patient?.vitals.bp ?? '', pulse: patient?.vitals.pulse?.toString() ?? '', temp: patient?.vitals.temp ?? '', spo2: patient?.vitals.spo2?.toString() ?? '', weight: patient?.vitals.weight ?? '', height: patient?.vitals.height ?? '' });
  const [complaint, setComplaint] = useState(patient?.diagnosis ?? '');
  const [history, setHistory] = useState('Patient has no significant past medical history other than noted.');
  const [allergies, setAllergies] = useState(patient?.allergies.join(', ') ?? '');
  const [examination, setExamination] = useState('General examination: conscious, oriented, afebrile\nCVS: S1S2 heard, no murmurs\nChest: Clear');
  const [diagnosis, setDiagnosis] = useState(patient?.diagnosis ?? '');
  const [treatment, setTreatment] = useState('Lifestyle modification advised. Dietary control. Regular follow-up.');
  const [followup, setFollowup] = useState('2 weeks');
  const [notes, setNotes] = useState('');
  const [meds, setMeds] = useState<Med[]>([{ name: '', dosage: '', frequency: 'Twice daily', duration: '7 days', route: 'Oral', instructions: '' }]);
  const [saved, setSaved] = useState(false);

  function addMed() { setMeds(m => [...m, { name: '', dosage: '', frequency: 'Twice daily', duration: '7 days', route: 'Oral', instructions: '' }]); }
  function removeMed(i: number) { setMeds(m => m.filter((_, j) => j !== i)); }
  function updateMed(i: number, k: keyof Med, v: string) { setMeds(m => m.map((med, j) => j === i ? { ...med, [k]: v } : med)); }

  function saveConsultation() {
    if (patient && meds.filter(m => m.name).length > 0) {
      const id = `RX-2026-0${Math.floor(3800 + Math.random() * 200)}`;
      dispatch({
        type: 'ADD_TOAST', toast: { id: 'rx', message: 'Consultation saved & prescription created', type: 'success' }
      });
    }
    if (apt) dispatch({ type: 'UPDATE_APPOINTMENT', id: apt.id, data: { status: 'Completed' } });
    setSaved(true);
    toast('Consultation saved successfully');
    setTimeout(() => { navigate('opd'); }, 1000);
  }

  if (!apt || !patient) return <div className="text-slate-400 p-8 text-center">No active consultation found.</div>;

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <button onClick={() => navigate('opd')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition"><ArrowLeft size={14} /> Back to OPD</button>
        <span className="text-slate-300 dark:text-slate-600">/</span>
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Consultation — {patient.name}</span>
        <Badge label={`Token #${apt.tokenNo}`} variant="blue" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Patient sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <div className="text-center mb-3">
              <div className="w-12 h-12 bg-sky-100 dark:bg-sky-950 rounded-full flex items-center justify-center text-sky-700 dark:text-sky-400 text-lg font-bold mx-auto mb-2">{patient.name.split(' ').map(n => n[0]).join('')}</div>
              <p className="font-semibold text-slate-800 dark:text-slate-200">{patient.name}</p>
              <p className="text-xs text-slate-400">{patient.age}y · {patient.gender} · {patient.bloodGroup}</p>
            </div>
            <div className="space-y-1.5 text-xs">
              {[['UHID', patient.uhid], ['Doctor', apt.doctor], ['Time', apt.time], ['Type', apt.type]].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-slate-400">{k}</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300 text-right">{v}</span>
                </div>
              ))}
            </div>
          </Card>
          {patient.allergies.length > 0 && (
            <Card>
              <p className="text-xs font-bold text-red-600 mb-2">⚠ ALLERGIES</p>
              {patient.allergies.map(a => <p key={a} className="text-xs text-red-600 bg-red-50 dark:bg-red-950 px-2 py-1 rounded mb-1">{a}</p>)}
            </Card>
          )}
        </div>

        {/* Main consultation form */}
        <div className="lg:col-span-3 space-y-4">
          {/* Vitals */}
          <Card>
            <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200 mb-3">Vitals</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <Input label="Blood Pressure (mmHg)" value={vitals.bp} onChange={v => setVitals(x => ({ ...x, bp: v }))} placeholder="120/80" />
              <Input label="Pulse Rate (bpm)" value={vitals.pulse} onChange={v => setVitals(x => ({ ...x, pulse: v }))} placeholder="72" type="number" />
              <Input label="Temperature (°F)" value={vitals.temp} onChange={v => setVitals(x => ({ ...x, temp: v }))} placeholder="98.6°F" />
              <Input label="SpO₂ (%)" value={vitals.spo2} onChange={v => setVitals(x => ({ ...x, spo2: v }))} placeholder="99" type="number" />
              <Input label="Weight (kg)" value={vitals.weight} onChange={v => setVitals(x => ({ ...x, weight: v }))} placeholder="65 kg" />
              <Input label="Height (cm)" value={vitals.height} onChange={v => setVitals(x => ({ ...x, height: v }))} placeholder="165 cm" />
            </div>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card><Textarea label="Chief Complaint" value={complaint} onChange={setComplaint} placeholder="Patient's main complaint..." rows={3} /></Card>
            <Card><Textarea label="Medical History" value={history} onChange={setHistory} placeholder="Relevant medical history..." rows={3} /></Card>
            <Card><Textarea label="Allergies" value={allergies} onChange={setAllergies} placeholder="Known allergies..." rows={2} /></Card>
            <Card><Textarea label="Examination Findings" value={examination} onChange={setExamination} placeholder="Clinical examination findings..." rows={3} /></Card>
          </div>

          <Card>
            <Textarea label="Diagnosis" value={diagnosis} onChange={setDiagnosis} placeholder="Clinical diagnosis..." rows={2} />
          </Card>

          <Card>
            <Textarea label="Treatment Plan" value={treatment} onChange={setTreatment} placeholder="Treatment plan and instructions..." rows={2} />
          </Card>

          {/* Prescription */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold text-slate-800 dark:text-slate-200">Prescription</h3>
              <Btn variant="secondary" size="sm" icon={<Plus size={13} />} onClick={addMed}>Add Medicine</Btn>
            </div>
            <div className="space-y-3">
              {meds.map((med, i) => (
                <div key={i} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-2">
                    <Input label="Medicine Name" value={med.name} onChange={v => updateMed(i, 'name', v)} placeholder="Drug name" />
                    <Input label="Dosage" value={med.dosage} onChange={v => updateMed(i, 'dosage', v)} placeholder="e.g. 500mg" />
                    <Select label="Frequency" value={med.frequency} onChange={v => updateMed(i, 'frequency', v)} options={FREQUENCIES} />
                    <Input label="Duration" value={med.duration} onChange={v => updateMed(i, 'duration', v)} placeholder="e.g. 7 days" />
                    <Select label="Route" value={med.route} onChange={v => updateMed(i, 'route', v)} options={ROUTES} />
                    <Input label="Instructions" value={med.instructions} onChange={v => updateMed(i, 'instructions', v)} placeholder="e.g. After meals" />
                  </div>
                  {meds.length > 1 && (
                    <button onClick={() => removeMed(i)} className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1"><Trash2 size={11} /> Remove</button>
                  )}
                </div>
              ))}
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card><Input label="Follow-up" value={followup} onChange={setFollowup} placeholder="e.g. 2 weeks" /></Card>
            <Card><Textarea label="Notes" value={notes} onChange={setNotes} placeholder="Additional notes..." rows={1} /></Card>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Btn variant="secondary" icon={<Printer size={14} />} onClick={() => toast('Opening print preview...')}>Print</Btn>
            <Btn icon={<Save size={14} />} onClick={saveConsultation}>Save Consultation</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}
