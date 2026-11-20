import React, { useState } from 'react';
import { Heart, AlertTriangle, Activity, Clock, Plus } from 'lucide-react';
import { useApp } from '../context';
import { KPICard, PageHeader, Card, Badge, Avatar, Modal, Input, Btn } from '../components/UI';

const NURSING_PATIENTS = [
  { id:'np1', name:'Arjun Patel', room:'ICU-1 Bed 03', status:'Critical', vitals:{bp:'145/92',pulse:96,spo2:94,temp:'99.1°F'}, condition:'AMI — Post PCI', doctor:'Dr. Rahul Sharma', tasks:['Hourly ECG monitoring','IV anticoagulation','Oxygen 4L/min'] },
  { id:'np2', name:'Rajesh Kumar', room:'ICU-2 Bed 01', status:'Critical', vitals:{bp:'162/98',pulse:88,spo2:91,temp:'99.8°F'}, condition:'CKD Stage 4', doctor:'Dr. Sanjay Gupta', tasks:['Fluid restriction 500mL/day','Dialysis at 10 AM','Electrolyte monitoring'] },
  { id:'np3', name:'Girish Malhotra', room:'ICU-1 Bed 04', status:'Critical', vitals:{bp:'168/100',pulse:92,spo2:91,temp:'99.6°F'}, condition:'Hemorrhagic Stroke', doctor:'Dr. Sunil Kapoor', tasks:['Neuro checks every hour','Head of bed 30°','BP monitoring every 30 min'] },
  { id:'np4', name:'Mohan Das', room:'Room 204 Bed 02', status:'Stable', vitals:{bp:'148/90',pulse:84,spo2:94,temp:'98.8°F'}, condition:'CHF', doctor:'Dr. Rahul Sharma', tasks:['Daily weight monitoring','Fluid intake/output','Diuretic administration'] },
  { id:'np5', name:'Harish Gupta', room:'Room 301 Bed 01', status:'Stable', vitals:{bp:'100/62',pulse:88,spo2:93,temp:'100.2°F'}, condition:'Liver Cirrhosis', doctor:'Dr. Kiran Rao', tasks:['LFT monitoring','Lactulose administration','Restrict protein diet'] },
  { id:'np6', name:'Geeta Pillai', room:'Room 205 Bed 03', status:'Stable', vitals:{bp:'130/84',pulse:88,spo2:90,temp:'98.4°F'}, condition:'COPD Exacerbation', doctor:'Dr. Prakash Menon', tasks:['Oxygen therapy 2L/min','Nebulization every 6hrs','Chest physiotherapy'] },
];

const TASK_SCHEDULE = [
  { time: '08:00', tasks: ['Morning vitals — All patients', 'Medication round — 12 patients', 'Wound dressing — 3 patients'] },
  { time: '10:00', tasks: ['Dialysis patient transport — Rajesh Kumar', 'Lab sample collection — 4 patients', 'Doctor rounds support'] },
  { time: '12:00', tasks: ['Afternoon medication round', 'Hourly ICU monitoring', 'Patient hygiene — IPD ward'] },
  { time: '14:00', tasks: ['Vitals check — ICU patients', 'IV line check', 'Discharge preparation — 2 patients'] },
];

export default function Nursing() {
  const { toast } = useApp();
  const [vitalsModal, setVitalsModal] = useState<typeof NURSING_PATIENTS[0] | null>(null);
  const [vitals, setVitals] = useState({ bp: '', pulse: '', temp: '', spo2: '', resp: '', pain: '' });

  const critical = NURSING_PATIENTS.filter(p => p.status === 'Critical').length;
  const total = NURSING_PATIENTS.length;

  function saveVitals() {
    toast('Vitals saved successfully');
    setVitalsModal(null);
  }

  return (
    <div>
      <PageHeader title="Nursing Station" subtitle="Assigned patients, task management, and clinical monitoring." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KPICard title="Assigned Patients" value={String(total)} sub="This shift" icon={<Heart size={18} />} color="rose" />
        <KPICard title="Critical Patients" value={String(critical)} sub="Immediate attention" icon={<AlertTriangle size={18} />} color="rose" />
        <KPICard title="Vitals Pending" value="8" sub="Not yet recorded" icon={<Activity size={18} />} color="amber" />
        <KPICard title="Medication Due" value="12" sub="Next 2 hours" icon={<Clock size={18} />} color="violet" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Patient cards */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="font-display font-semibold text-slate-800 dark:text-slate-200">Assigned Patients</h2>
          {NURSING_PATIENTS.map(p => (
            <Card key={p.id}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Avatar name={p.name} size="md" />
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{p.name}</p>
                    <p className="text-xs text-slate-400">{p.room} · {p.doctor}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge label={p.status} variant={p.status === 'Critical' ? 'red' : 'green'} dot />
                  <button onClick={() => { setVitalsModal(p); setVitals({ bp: p.vitals.bp, pulse: p.vitals.pulse.toString(), temp: p.vitals.temp, spo2: p.vitals.spo2.toString(), resp: '16', pain: '3' }); }}
                    className="px-2.5 py-1 text-xs bg-sky-50 dark:bg-sky-950 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-400 rounded-md hover:bg-sky-100 dark:hover:bg-sky-900 transition">
                    Update Vitals
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2 mb-3">
                {[
                  { k: 'BP', v: p.vitals.bp, alert: parseInt(p.vitals.bp.split('/')[0]) > 140 },
                  { k: 'Pulse', v: `${p.vitals.pulse}`, alert: p.vitals.pulse > 100 || p.vitals.pulse < 60 },
                  { k: 'SpO₂', v: `${p.vitals.spo2}%`, alert: p.vitals.spo2 < 93 },
                  { k: 'Temp', v: p.vitals.temp, alert: false },
                ].map(v => (
                  <div key={v.k} className={`text-center p-2 rounded-lg ${v.alert ? 'bg-red-50 dark:bg-red-950' : 'bg-slate-50 dark:bg-slate-800'}`}>
                    <p className={`text-sm font-bold ${v.alert ? 'text-red-600 dark:text-red-400' : 'text-slate-800 dark:text-slate-200'}`}>{v.v}</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">{v.k}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1.5">{p.condition} — Tasks</p>
                <div className="space-y-1">
                  {p.tasks.map((t, i) => (
                    <label key={i} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="w-3.5 h-3.5 rounded border-slate-300 text-sky-600 focus:ring-sky-500" onChange={() => toast(`Task completed: ${t.split('—')[0].trim()}`)} />
                      <span className="text-xs text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200 transition">{t}</span>
                    </label>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Task schedule */}
        <div className="space-y-3">
          <h2 className="font-display font-semibold text-slate-800 dark:text-slate-200">Today's Schedule</h2>
          <Card>
            <div className="space-y-4">
              {TASK_SCHEDULE.map(slot => (
                <div key={slot.time} className="relative pl-4 border-l-2 border-sky-200 dark:border-sky-800">
                  <p className="font-mono-data text-xs font-bold text-sky-600 dark:text-sky-400 mb-1.5">{slot.time}</p>
                  <ul className="space-y-0.5">
                    {slot.tasks.map((t, i) => (
                      <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-1.5">
                        <span className="text-slate-300 dark:text-slate-600 mt-0.5">•</span>{t}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Vitals modal */}
      {vitalsModal && (
        <Modal open={!!vitalsModal} onClose={() => setVitalsModal(null)} title={`Update Vitals — ${vitalsModal.name}`}
          footer={<><Btn variant="secondary" onClick={() => setVitalsModal(null)}>Cancel</Btn><Btn onClick={saveVitals}>Save Vitals</Btn></>}>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Blood Pressure (mmHg)" value={vitals.bp} onChange={v => setVitals(x => ({ ...x, bp: v }))} placeholder="120/80" />
            <Input label="Pulse Rate (bpm)" value={vitals.pulse} onChange={v => setVitals(x => ({ ...x, pulse: v }))} placeholder="72" type="number" />
            <Input label="Temperature (°F)" value={vitals.temp} onChange={v => setVitals(x => ({ ...x, temp: v }))} placeholder="98.6°F" />
            <Input label="SpO₂ (%)" value={vitals.spo2} onChange={v => setVitals(x => ({ ...x, spo2: v }))} placeholder="99" type="number" />
            <Input label="Respiration Rate" value={vitals.resp} onChange={v => setVitals(x => ({ ...x, resp: v }))} placeholder="16 /min" />
            <Input label="Pain Score (0-10)" value={vitals.pain} onChange={v => setVitals(x => ({ ...x, pain: v }))} placeholder="0" type="number" />
          </div>
        </Modal>
      )}
    </div>
  );
}
