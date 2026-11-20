import React, { useState } from 'react';
import { Plus, Printer, Download, Send, Eye } from 'lucide-react';
import { useApp } from '../context';
import { KPICard, PageHeader, TableWrapper, Th, Td, MonoId, InvoiceStatusBadge, Avatar, Btn, Modal, Drawer, Input, Select, SearchInput } from '../components/UI';
import { Receipt, TrendingUp, AlertCircle, ArrowDownLeft } from 'lucide-react';
import type { Invoice } from '../types';

function InvoicePreview({ invoice, onClose }: { invoice: Invoice; onClose: () => void }) {
  return (
    <Drawer open={!!invoice} onClose={onClose} title="Invoice Preview" width="lg">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 bg-sky-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <div>
                <p className="font-display font-bold text-slate-900 dark:text-slate-100 text-lg">MEDICARE HOSPITAL</p>
                <p className="text-xs text-slate-400">A Unit of Medicare Health Pvt. Ltd.</p>
              </div>
            </div>
            <p className="text-xs text-slate-400">Sector 44, Gurgaon, Haryana - 122003</p>
            <p className="text-xs text-slate-400">Ph: 0124-456-7890 · info@medicare.in</p>
            <p className="text-xs text-slate-400">GSTIN: 06AABCM1234A1Z5</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Invoice No.</p>
            <p className="font-mono-data text-sm font-bold text-sky-600">{invoice.id}</p>
            <p className="text-xs text-slate-400 mt-2">Date</p>
            <p className="text-sm text-slate-700 dark:text-slate-300">{invoice.date}</p>
            <div className="mt-2"><InvoiceStatusBadge status={invoice.status} /></div>
          </div>
        </div>

        {/* Patient */}
        <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
          <p className="text-xs font-semibold text-slate-500 mb-1">Billed To</p>
          <p className="font-semibold text-slate-800 dark:text-slate-200">{invoice.patient}</p>
        </div>

        {/* Line items */}
        <div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="text-left text-xs text-slate-400 pb-2">Service / Item</th>
                <th className="text-right text-xs text-slate-400 pb-2">Qty</th>
                <th className="text-right text-xs text-slate-400 pb-2">Rate (₹)</th>
                <th className="text-right text-xs text-slate-400 pb-2">Tax</th>
                <th className="text-right text-xs text-slate-400 pb-2">Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {invoice.services.map((s, i) => {
                const taxAmt = (s.rate * s.qty) * s.tax / 100;
                const lineTotal = (s.rate * s.qty) + taxAmt;
                return (
                  <tr key={i} className="border-b border-slate-100 dark:border-slate-800">
                    <td className="py-2 text-slate-700 dark:text-slate-300">{s.name}</td>
                    <td className="py-2 text-right text-slate-600 dark:text-slate-400">{s.qty}</td>
                    <td className="py-2 text-right text-slate-600 dark:text-slate-400">{s.rate.toLocaleString()}</td>
                    <td className="py-2 text-right text-slate-400">{s.tax > 0 ? `${s.tax}%` : '—'}</td>
                    <td className="py-2 text-right font-medium text-slate-700 dark:text-slate-300">{lineTotal.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="border-t border-slate-200 dark:border-slate-800 space-y-1.5">
          <div className="flex justify-between text-sm"><span className="text-slate-500">Subtotal</span><span className="text-slate-700 dark:text-slate-300">₹{invoice.amount.toLocaleString()}</span></div>
          <div className="flex justify-between text-base font-bold">
            <span className="text-slate-800 dark:text-slate-200">Grand Total</span>
            <span className="text-sky-600">₹{invoice.amount.toLocaleString()}</span>
          </div>
          {invoice.paid > 0 && <div className="flex justify-between text-sm"><span className="text-emerald-600">Paid</span><span className="text-emerald-600">₹{invoice.paid.toLocaleString()}</span></div>}
          {invoice.balance > 0 && <div className="flex justify-between text-sm"><span className="text-red-600 font-bold">Balance Due</span><span className="text-red-600 font-bold">₹{invoice.balance.toLocaleString()}</span></div>}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <Btn variant="secondary" icon={<Printer size={14} />} onClick={() => window.print()}>Print</Btn>
          <Btn variant="secondary" icon={<Download size={14} />}>Download</Btn>
          <Btn variant="secondary" icon={<Send size={14} />}>Send</Btn>
        </div>
      </div>
    </Drawer>
  );
}

export default function Billing() {
  const { state, dispatch, navigate, toast } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const totalRevenue = state.invoices.reduce((s, i) => s + i.amount, 0);
  const paid = state.invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const pending = state.invoices.filter(i => i.status === 'Pending').reduce((s, i) => s + i.amount, 0);
  const partial = state.invoices.filter(i => i.status === 'Partial').reduce((s, i) => s + i.balance, 0);

  const filtered = state.invoices.filter(inv => {
    const matchSearch = !search || inv.patient.toLowerCase().includes(search.toLowerCase()) || inv.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  function recordPayment(inv: Invoice) {
    const newPaid = inv.amount;
    dispatch({ type: 'UPDATE_INVOICE', id: inv.id, data: { paid: newPaid, balance: 0, status: 'Paid', method: 'Online' } });
    toast(`Payment recorded — Invoice ${inv.id} marked as Paid`);
  }

  function viewInvoice(inv: Invoice) {
    dispatch({ type: 'SELECT_INVOICE', id: inv.id });
    setSelectedInvoice(inv);
  }

  return (
    <div>
      <PageHeader title="Billing & Payments" subtitle="Invoice management, payment tracking, and financial overview."
        actions={<Btn icon={<Plus size={14} />} onClick={() => toast('Creating new invoice...')}>Create Invoice</Btn>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KPICard title="Total Revenue" value={`₹${(totalRevenue / 100000).toFixed(2)}L`} sub="All invoices" icon={<TrendingUp size={18} />} color="emerald" />
        <KPICard title="Collected" value={`₹${(paid / 100000).toFixed(2)}L`} sub="Paid invoices" icon={<Receipt size={18} />} color="sky" />
        <KPICard title="Pending" value={`₹${((pending + partial) / 1000).toFixed(0)}K`} sub="Outstanding" icon={<AlertCircle size={18} />} color="amber" />
        <KPICard title="Refunds" value="₹18K" sub="This month" icon={<ArrowDownLeft size={18} />} color="rose" />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search patient, invoice ID..." />
        <div className="flex gap-1.5 flex-wrap">
          {['All', 'Paid', 'Partial', 'Pending', 'Refunded'].map(s => (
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
            <Th>Invoice</Th>
            <Th>Patient</Th>
            <Th>Amount</Th>
            <Th>Paid</Th>
            <Th>Balance</Th>
            <Th>Status</Th>
            <Th>Date</Th>
            <Th>Actions</Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(inv => (
            <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
              <Td><MonoId id={inv.id} /></Td>
              <Td>
                <div className="flex items-center gap-2">
                  <Avatar name={inv.patient} size="sm" />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{inv.patient}</span>
                </div>
              </Td>
              <Td><span className="font-semibold text-slate-800 dark:text-slate-200">₹{inv.amount.toLocaleString()}</span></Td>
              <Td><span className="text-emerald-600 font-medium">₹{inv.paid.toLocaleString()}</span></Td>
              <Td>
                {inv.balance > 0 ? <span className="text-red-600 font-medium">₹{inv.balance.toLocaleString()}</span> : <span className="text-slate-400">—</span>}
              </Td>
              <Td><InvoiceStatusBadge status={inv.status} /></Td>
              <Td><span className="text-xs text-slate-500">{inv.date}</span></Td>
              <Td>
                <div className="flex gap-1">
                  <button onClick={() => viewInvoice(inv)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition text-slate-500 hover:text-sky-600"><Eye size={14} /></button>
                  {inv.status !== 'Paid' && (
                    <button onClick={() => recordPayment(inv)}
                      className="px-2 py-1 text-xs bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-md hover:bg-emerald-100 transition">
                      Pay
                    </button>
                  )}
                </div>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrapper>

      {selectedInvoice && (
        <InvoicePreview invoice={selectedInvoice} onClose={() => setSelectedInvoice(null)} />
      )}
    </div>
  );
}
