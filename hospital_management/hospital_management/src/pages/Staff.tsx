import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../context';
import { PageHeader, TableWrapper, Th, Td, Badge, Avatar, Btn, SearchInput } from '../components/UI';

export default function Staff() {
  const { state } = useApp();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');

  const depts = ['All', ...new Set(state.staff.map(s => s.department))];
  const filtered = state.staff.filter(s => {
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.empId.toLowerCase().includes(search.toLowerCase()) || s.designation.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'All' || s.department === deptFilter;
    return matchSearch && matchDept;
  });

  return (
    <div>
      <PageHeader title="Staff Management" subtitle="Manage hospital staff, designations, and departments."
        actions={<Btn icon={<Plus size={14} />}>Add Staff Member</Btn>}
      />
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search staff, designation..." />
        <div className="flex gap-1.5 flex-wrap">
          {depts.slice(0, 7).map(d => (
            <button key={d} onClick={() => setDeptFilter(d)}
              className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition ${deptFilter === d ? 'bg-sky-600 text-white border-sky-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'}`}>
              {d}
            </button>
          ))}
        </div>
      </div>
      <TableWrapper>
        <thead>
          <tr>
            <Th>Employee ID</Th>
            <Th>Name</Th>
            <Th>Department</Th>
            <Th>Designation</Th>
            <Th>Phone</Th>
            <Th>Joining Date</Th>
            <Th>Status</Th>
            <Th>Actions</Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(s => (
            <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
              <Td><span className="font-mono-data text-xs text-sky-600 dark:text-sky-400">{s.empId}</span></Td>
              <Td>
                <div className="flex items-center gap-2">
                  <Avatar name={s.name} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{s.name}</p>
                    <p className="text-xs text-slate-400">{s.email}</p>
                  </div>
                </div>
              </Td>
              <Td><span className="text-xs text-slate-600 dark:text-slate-400">{s.department}</span></Td>
              <Td><span className="text-xs text-slate-600 dark:text-slate-400">{s.designation}</span></Td>
              <Td><span className="font-mono-data text-xs text-slate-500">{s.phone}</span></Td>
              <Td><span className="text-xs text-slate-500">{s.joiningDate}</span></Td>
              <Td>
                <Badge
                  label={s.status}
                  variant={s.status === 'Active' ? 'green' : s.status === 'On Leave' ? 'yellow' : 'gray'}
                  dot
                />
              </Td>
              <Td>
                <div className="flex gap-1">
                  <button className="px-2 py-1 text-xs border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-400">View</button>
                  <button className="px-2 py-1 text-xs border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-400">Edit</button>
                </div>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrapper>
    </div>
  );
}
