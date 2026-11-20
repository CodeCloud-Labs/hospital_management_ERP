import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../context';
import { KPICard, PageHeader, TableWrapper, Th, Td, Badge, Btn, SearchInput } from '../components/UI';
import { Package, AlertTriangle, DollarSign, ShoppingCart } from 'lucide-react';

export default function Inventory() {
  const { state } = useApp();
  const [search, setSearch] = useState('');

  const lowStock = state.inventory.filter(i => i.status === 'Low Stock').length;
  const outOfStock = state.inventory.filter(i => i.status === 'Out of Stock').length;
  const totalValue = state.inventory.reduce((s, i) => s + i.quantity * i.costPrice, 0);

  const filtered = state.inventory.filter(i =>
    !search || i.name.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Inventory" subtitle="Medical supplies, equipment, and stock management."
        actions={<><Btn variant="secondary" onClick={() => {}}>Purchase Order</Btn><Btn icon={<Plus size={14} />}>Add Item</Btn></>}
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <KPICard title="Total Items" value={String(state.inventory.length)} sub="In inventory" icon={<Package size={18} />} color="sky" />
        <KPICard title="Stock Value" value={`₹${(totalValue / 100000).toFixed(1)}L`} sub="Total value" icon={<DollarSign size={18} />} color="emerald" />
        <KPICard title="Low Stock" value={String(lowStock)} sub="Need reorder" icon={<AlertTriangle size={18} />} color="amber" />
        <KPICard title="Purchase Orders" value="14" sub="Active POs" icon={<ShoppingCart size={18} />} color="violet" />
      </div>
      <div className="flex items-center gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search items, category..." />
      </div>
      <TableWrapper>
        <thead>
          <tr>
            <Th>Item Name</Th><Th>Category</Th><Th>Unit</Th><Th>Quantity</Th><Th>Reorder Level</Th><Th>Cost Price</Th><Th>Supplier</Th><Th>Last Updated</Th><Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(item => (
            <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
              <Td><span className="text-sm font-medium text-slate-800 dark:text-slate-200">{item.name}</span></Td>
              <Td><span className="text-xs text-slate-500">{item.category}</span></Td>
              <Td><span className="text-xs text-slate-400">{item.unit}</span></Td>
              <Td>
                <span className={`text-sm font-semibold ${item.quantity === 0 ? 'text-red-600' : item.quantity <= item.reorderLevel ? 'text-amber-600' : 'text-slate-800 dark:text-slate-200'}`}>
                  {item.quantity}
                </span>
              </Td>
              <Td><span className="text-xs text-slate-500">{item.reorderLevel}</span></Td>
              <Td><span className="text-sm font-medium text-slate-700 dark:text-slate-300">₹{item.costPrice.toLocaleString()}</span></Td>
              <Td><span className="text-xs text-slate-400">{item.supplier}</span></Td>
              <Td><span className="text-xs text-slate-400">{item.lastUpdated}</span></Td>
              <Td>
                <Badge
                  label={item.status}
                  variant={item.status === 'In Stock' ? 'green' : item.status === 'Low Stock' ? 'yellow' : 'red'}
                  dot
                />
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrapper>
    </div>
  );
}
