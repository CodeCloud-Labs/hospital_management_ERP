import React, { useState } from 'react';
import { Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { useApp } from '../context';
import { KPICard, PageHeader, TableWrapper, Th, Td, StockBadge, SearchInput, Btn, Card } from '../components/UI';
import { Pill, Receipt, AlertTriangle, TrendingUp } from 'lucide-react';

interface CartItem { medicineId: string; name: string; price: number; qty: number; unit: string; }

function POSView() {
  const { state, dispatch, toast } = useApp();
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [success, setSuccess] = useState(false);

  const filteredMeds = search
    ? state.medicines.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) && m.stock > 0)
    : state.medicines.filter(m => m.stock > 0).slice(0, 12);

  function addToCart(m: typeof state.medicines[0]) {
    setCart(c => {
      const ex = c.find(x => x.medicineId === m.id);
      if (ex) return c.map(x => x.medicineId === m.id ? { ...x, qty: x.qty + 1 } : x);
      return [...c, { medicineId: m.id, name: m.name, price: m.price, qty: 1, unit: m.unit }];
    });
  }

  function updateQty(id: string, delta: number) {
    setCart(c => c.map(x => x.medicineId === id ? { ...x, qty: Math.max(0, x.qty + delta) } : x).filter(x => x.qty > 0));
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  function completeSale() {
    cart.forEach(item => dispatch({ type: 'UPDATE_MEDICINE_STOCK', id: item.medicineId, qty: item.qty }));
    setSuccess(true);
    setTimeout(() => { setCart([]); setSuccess(false); toast('Sale completed successfully'); }, 1500);
  }

  if (success) return (
    <div className="flex flex-col items-center justify-center h-64">
      <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950 rounded-full flex items-center justify-center mb-3">
        <svg className="text-emerald-500" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <p className="font-display font-bold text-emerald-600 text-xl">Payment Successful!</p>
      <p className="text-sm text-slate-400 mt-1">Total: ₹{total.toFixed(2)}</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* Medicine search */}
      <div className="lg:col-span-2">
        <div className="mb-4">
          <SearchInput value={search} onChange={setSearch} placeholder="Search medicine by name..." />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filteredMeds.map(m => (
            <button key={m.id} onClick={() => addToCart(m)}
              className="text-left p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-sky-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight mb-1">{m.name}</p>
              <p className="text-[10px] text-slate-400 mb-1.5">{m.category} · {m.unit}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-sky-600">₹{m.price}</span>
                <span className="text-[10px] text-slate-400">Stock: {m.stock}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div>
        <Card padding={false} className="overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <ShoppingCart size={16} className="text-sky-600" />
            <span className="font-display font-semibold text-slate-800 dark:text-slate-200">Cart</span>
            {cart.length > 0 && <span className="ml-auto text-xs bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-400 px-2 py-0.5 rounded-full">{cart.length} items</span>}
          </div>

          <div className="min-h-48 max-h-72 overflow-y-auto">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-36 text-slate-400">
                <ShoppingCart size={24} className="mb-2 opacity-40" />
                <p className="text-sm">Click medicines to add</p>
              </div>
            ) : (
              <div className="p-3 space-y-2">
                {cart.map(item => (
                  <div key={item.medicineId} className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">{item.name}</p>
                      <p className="text-[10px] text-slate-400">₹{item.price} × {item.qty}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => updateQty(item.medicineId, -1)} className="w-5 h-5 rounded flex items-center justify-center bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 hover:bg-slate-100 transition"><Minus size={10} /></button>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 w-5 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.medicineId, 1)} className="w-5 h-5 rounded flex items-center justify-center bg-sky-600 text-white hover:bg-sky-700 transition"><Plus size={10} /></button>
                    </div>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 w-14 text-right">₹{(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-slate-500">Subtotal</span><span className="text-slate-700 dark:text-slate-300">₹{subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-slate-500">Tax (5%)</span><span className="text-slate-700 dark:text-slate-300">₹{tax.toFixed(2)}</span></div>
              <div className="flex justify-between text-base font-bold border-t border-slate-100 dark:border-slate-800 pt-2">
                <span className="text-slate-800 dark:text-slate-200">Total</span>
                <span className="text-sky-600">₹{total.toFixed(2)}</span>
              </div>
              <Btn className="w-full mt-1" onClick={completeSale}>Complete Sale</Btn>
              <button onClick={() => setCart([])} className="w-full text-xs text-slate-400 hover:text-red-500 transition flex items-center justify-center gap-1"><Trash2 size={11} /> Clear Cart</button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default function Pharmacy() {
  const { state } = useApp();
  const [tab, setTab] = useState<'inventory' | 'pos'>('inventory');
  const [search, setSearch] = useState('');

  const lowStock = state.medicines.filter(m => m.status === 'Low Stock').length;
  const expiring = state.medicines.filter(m => m.status === 'Expiring Soon').length;
  const totalSales = 86420;

  const filtered = state.medicines.filter(m =>
    !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Pharmacy" subtitle="Medicine inventory, prescriptions, and pharmacy POS."
        actions={
          <div className="flex gap-1 border border-slate-200 dark:border-slate-700 rounded-lg p-0.5">
            <button onClick={() => setTab('inventory')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${tab === 'inventory' ? 'bg-sky-600 text-white' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>Inventory</button>
            <button onClick={() => setTab('pos')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${tab === 'pos' ? 'bg-sky-600 text-white' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>POS Billing</button>
          </div>
        }
      />

      {tab === 'pos' ? <POSView /> : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <KPICard title="Today's Sales" value={`₹${totalSales.toLocaleString()}`} sub="Revenue" icon={<TrendingUp size={18} />} color="emerald" trend={{ value: '12.5%', up: true }} />
            <KPICard title="Total Medicines" value={String(state.medicines.length)} sub="In formulary" icon={<Pill size={18} />} color="sky" />
            <KPICard title="Low Stock" value={String(lowStock)} sub="Need reorder" icon={<AlertTriangle size={18} />} color="amber" />
            <KPICard title="Expiring Soon" value={String(expiring)} sub="Within 30 days" icon={<Receipt size={18} />} color="rose" />
          </div>

          <div className="flex items-center gap-3 mb-4">
            <SearchInput value={search} onChange={setSearch} placeholder="Search medicine, category..." />
          </div>

          <TableWrapper>
            <thead>
              <tr>
                <Th>Medicine</Th>
                <Th>Category</Th>
                <Th>Batch</Th>
                <Th>Expiry</Th>
                <Th>Stock</Th>
                <Th>Unit</Th>
                <Th>Price</Th>
                <Th>Manufacturer</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <Td><span className="font-medium text-sm text-slate-800 dark:text-slate-200">{m.name}</span></Td>
                  <Td><span className="text-xs text-slate-500">{m.category}</span></Td>
                  <Td><span className="font-mono-data text-xs text-slate-500">{m.batch}</span></Td>
                  <Td>
                    <span className={`text-xs ${m.status === 'Expiring Soon' ? 'text-orange-600 font-semibold' : 'text-slate-500'}`}>{m.expiry}</span>
                  </Td>
                  <Td>
                    <span className={`text-sm font-semibold ${m.stock === 0 ? 'text-red-600' : m.stock < 50 ? 'text-amber-600' : 'text-slate-800 dark:text-slate-200'}`}>
                      {m.stock}
                    </span>
                  </Td>
                  <Td><span className="text-xs text-slate-400">{m.unit}</span></Td>
                  <Td><span className="text-sm font-medium text-slate-700 dark:text-slate-300">₹{m.price}</span></Td>
                  <Td><span className="text-xs text-slate-400">{m.manufacturer}</span></Td>
                  <Td><StockBadge status={m.status} /></Td>
                </tr>
              ))}
            </tbody>
          </TableWrapper>
        </>
      )}
    </div>
  );
}
