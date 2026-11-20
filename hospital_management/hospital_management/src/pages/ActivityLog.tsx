import React, { useState } from 'react';
import { useApp } from '../context';
import { PageHeader, TableWrapper, Th, Td, Avatar, Badge, SearchInput } from '../components/UI';

export default function ActivityLog() {
  const { state } = useApp();
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('All');

  const modules = ['All', ...new Set(state.activityLogs.map(l => l.module))];
  const filtered = state.activityLogs.filter(l => {
    const matchSearch = !search || l.user.toLowerCase().includes(search.toLowerCase()) || l.action.toLowerCase().includes(search.toLowerCase()) || l.description.toLowerCase().includes(search.toLowerCase());
    const matchModule = moduleFilter === 'All' || l.module === moduleFilter;
    return matchSearch && matchModule;
  });

  return (
    <div>
      <PageHeader title="Activity Logs" subtitle="Complete audit trail of all system actions." />
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <SearchInput value={search} onChange={setSearch} placeholder="Search user, action, module..." />
        <div className="flex gap-1.5 flex-wrap">
          {modules.map(m => (
            <button key={m} onClick={() => setModuleFilter(m)}
              className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition ${moduleFilter === m ? 'bg-sky-600 text-white border-sky-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'}`}>
              {m}
            </button>
          ))}
        </div>
      </div>
      <TableWrapper>
        <thead>
          <tr>
            <Th>Time</Th><Th>User</Th><Th>Role</Th><Th>Action</Th><Th>Module</Th><Th>Description</Th><Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(l => (
            <tr key={l.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
              <Td><span className="font-mono-data text-xs text-slate-500">{l.time}</span></Td>
              <Td>
                <div className="flex items-center gap-2">
                  <Avatar name={l.user} size="sm" />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{l.user}</span>
                </div>
              </Td>
              <Td><Badge label={l.role} variant="gray" /></Td>
              <Td><span className="text-sm font-medium text-slate-700 dark:text-slate-300">{l.action}</span></Td>
              <Td><Badge label={l.module} variant="blue" /></Td>
              <Td><span className="text-xs text-slate-500 line-clamp-1 max-w-[240px]">{l.description}</span></Td>
              <Td>
                <Badge
                  label={l.status}
                  variant={l.status === 'Success' ? 'green' : l.status === 'Failed' ? 'red' : 'yellow'}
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
