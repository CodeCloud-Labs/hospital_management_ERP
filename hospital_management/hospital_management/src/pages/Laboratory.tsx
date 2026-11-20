import React, { useState } from 'react';
import { FlaskConical, Clock, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';
import { useApp } from '../context';
import { KPICard, PageHeader, TableWrapper, Th, Td, MonoId, LabStatusBadge, PriorityBadge, Avatar, Btn, Drawer } from '../components/UI';
import type { LabOrder } from '../types';

const WORKFLOW = ['Ordered', 'Sample Collected', 'Processing', 'Result Ready', 'Report Released'];

export default function Laboratory() {
  const { state, dispatch, toast } = useApp();
  const [selected, setSelected] = useState<LabOrder | null>(null);
  const [filter, setFilter] = useState('All');
  const [result, setResult] = useState('');

  const pending = state.labOrders.filter(l => ['Ordered', 'Sample Collected'].includes(l.status)).length;
  const collected = state.labOrders.filter(l => l.status === 'Sample Collected').length;
  const processing = state.labOrders.filter(l => l.status === 'Processing').length;
  const ready = state.labOrders.filter(l => ['Result Ready', 'Report Released'].includes(l.status)).length;

  const STATUS_FILTERS = ['All', 'Ordered', 'Sample Collected', 'Processing', 'Result Ready', 'Report Released'];
  const filtered = filter === 'All' ? state.labOrders : state.labOrders.filter(l => l.status === filter);

  function advanceStatus(order: LabOrder) {
    const idx = WORKFLOW.indexOf(order.status);
    if (idx >= WORKFLOW.length - 1) return;
    const next = WORKFLOW[idx + 1] as LabOrder['status'];
    const data: Partial<LabOrder> = { status: next };
    if (next === 'Report Released' && result) data.result = result;
    dispatch({ type: 'UPDATE_LAB_ORDER', id: order.id, data });
    toast(`Status updated to: ${next}`);
    setSelected(null);
    setResult('');
  }

  return (
    <div>
      <PageHeader title="Laboratory" subtitle="Lab order management and result reporting." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KPICard title="Pending Orders" value={String(pending)} sub="To be processed" icon={<Clock size={18} />} color="amber" />
        <KPICard title="Samples Collected" value={String(collected)} sub="At lab" icon={<FlaskConical size={18} />} color="sky" />
        <KPICard title="Processing" value={String(processing)} sub="In progress" icon={<TrendingUp size={18} />} color="violet" />
        <KPICard title="Reports Ready" value={String(ready)} sub="Completed" icon={<CheckCircle size={18} />} color="emerald" />
      </div>

      {/* Workflow visual */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 mb-5">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Lab Workflow</p>
        <div className="flex items-center gap-1 overflow-x-auto">
          {WORKFLOW.map((step, i) => {
            const count = state.labOrders.filter(l => l.status === step).length;
            return (
              <React.Fragment key={step}>
                <div className={`flex flex-col items-center shrink-0 px-3 py-2 rounded-lg cursor-pointer transition ${filter === step ? 'bg-sky-50 dark:bg-sky-950' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                  onClick={() => setFilter(filter === step ? 'All' : step)}>
                  <span className={`text-lg font-bold ${count > 0 ? 'text-sky-600' : 'text-slate-300 dark:text-slate-600'}`}>{count}</span>
                  <span className="text-xs text-slate-500 whitespace-nowrap">{step}</span>
                </div>
                {i < WORKFLOW.length - 1 && <ArrowRight size={14} className="text-slate-300 dark:text-slate-700 shrink-0" />}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Status filter tabs */}
      <div className="flex gap-1.5 flex-wrap mb-4">
        {STATUS_FILTERS.map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition ${filter === s ? 'bg-sky-600 text-white border-sky-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'}`}>
            {s}
          </button>
        ))}
      </div>

      <TableWrapper>
        <thead>
          <tr>
            <Th>Lab ID</Th>
            <Th>Patient</Th>
            <Th>Doctor</Th>
            <Th>Tests</Th>
            <Th>Ordered</Th>
            <Th>Priority</Th>
            <Th>Status</Th>
            <Th>Actions</Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(l => (
            <tr key={l.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
              <Td><MonoId id={l.id} /></Td>
              <Td>
                <div className="flex items-center gap-2">
                  <Avatar name={l.patient} size="sm" />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{l.patient}</span>
                </div>
              </Td>
              <Td><span className="text-xs text-slate-500">{l.doctor}</span></Td>
              <Td>
                <div className="flex flex-wrap gap-1">
                  {l.tests.slice(0, 2).map(t => <span key={t} className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-1.5 py-0.5 rounded">{t}</span>)}
                  {l.tests.length > 2 && <span className="text-xs text-slate-400">+{l.tests.length - 2}</span>}
                </div>
              </Td>
              <Td><span className="text-xs text-slate-500">{l.ordered}</span></Td>
              <Td><PriorityBadge priority={l.priority} /></Td>
              <Td><LabStatusBadge status={l.status} /></Td>
              <Td>
                <button onClick={() => { setSelected(l); setResult(l.result ?? ''); }}
                  className="px-2 py-1 text-xs border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-400">
                  {l.status === 'Report Released' ? 'View Report' : 'Update'}
                </button>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrapper>

      {selected && (
        <Drawer open={!!selected} onClose={() => setSelected(null)} title="Lab Order Details">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <MonoId id={selected.id} />
              <div className="flex gap-2"><PriorityBadge priority={selected.priority} /><LabStatusBadge status={selected.status} /></div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
              <p className="text-xs font-semibold text-slate-500 mb-2">Patient</p>
              <p className="font-semibold text-slate-800 dark:text-slate-200">{selected.patient}</p>
              <p className="text-xs text-slate-400">Ordered by: {selected.doctor}</p>
              <p className="text-xs text-slate-400">{selected.ordered}</p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 mb-2">Tests Ordered</p>
              <div className="space-y-1">
                {selected.tests.map(t => (
                  <div key={t} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <div className="w-1.5 h-1.5 bg-sky-500 rounded-full" />{t}
                  </div>
                ))}
              </div>
            </div>

            {/* Workflow progress */}
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-3">Workflow Progress</p>
              <div className="space-y-2">
                {WORKFLOW.map((step, i) => {
                  const currentIdx = WORKFLOW.indexOf(selected.status);
                  const done = i <= currentIdx;
                  return (
                    <div key={step} className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs ${done ? 'bg-sky-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                        {done ? '✓' : i + 1}
                      </div>
                      <span className={`text-xs ${done ? 'text-slate-700 dark:text-slate-300 font-medium' : 'text-slate-400'}`}>{step}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {selected.result && (
              <div className="bg-sky-50 dark:bg-sky-950 border border-sky-200 dark:border-sky-800 rounded-xl p-3">
                <p className="text-xs font-semibold text-sky-700 dark:text-sky-400 mb-1">Result</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">{selected.result}</p>
              </div>
            )}

            {selected.status !== 'Report Released' && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                {(selected.status === 'Processing' || selected.status === 'Result Ready') && (
                  <div className="mb-3">
                    <label className="text-xs font-medium text-slate-500 block mb-1">Result/Findings</label>
                    <textarea value={result} onChange={e => setResult(e.target.value)} rows={3} placeholder="Enter test results..."
                      className="w-full border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 p-2 focus:outline-none focus:ring-2 focus:ring-sky-500" />
                  </div>
                )}
                <Btn className="w-full" onClick={() => advanceStatus(selected)}>
                  Advance to: {WORKFLOW[WORKFLOW.indexOf(selected.status) + 1]}
                </Btn>
              </div>
            )}
          </div>
        </Drawer>
      )}
    </div>
  );
}
