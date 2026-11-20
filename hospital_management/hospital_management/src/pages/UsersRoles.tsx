import React, { useState } from 'react';
import { Shield, Plus, Check, X } from 'lucide-react';
import { PageHeader, TableWrapper, Th, Td, Avatar, Badge, Btn, Tabs } from '../components/UI';

const USERS = [
  { id:'u1', name:'Admin User', email:'admin@medicare.in', role:'Super Admin', dept:'Administration', status:'Active', lastLogin:'Today 09:12 AM' },
  { id:'u2', name:'Dr. Rahul Sharma', email:'rahul.sharma@medicare.in', role:'Doctor', dept:'Cardiology', status:'Active', lastLogin:'Today 08:45 AM' },
  { id:'u3', name:'Kavya Reddy', email:'kavya.opd@medicare.in', role:'Receptionist', dept:'OPD', status:'Active', lastLogin:'Today 09:00 AM' },
  { id:'u4', name:'Sunita Rao', email:'sunita.pharma@medicare.in', role:'Pharmacist', dept:'Pharmacy', status:'Active', lastLogin:'Today 08:30 AM' },
  { id:'u5', name:'Ajay Sharma', email:'ajay.lab@medicare.in', role:'Lab Technician', dept:'Laboratory', status:'Active', lastLogin:'Today 07:55 AM' },
  { id:'u6', name:'Pooja Mehta', email:'pooja.nurse@medicare.in', role:'Nurse', dept:'Cardiology', status:'Active', lastLogin:'Yesterday 22:30 PM' },
  { id:'u7', name:'Raman Patel', email:'raman.accounts@medicare.in', role:'Accountant', dept:'Accounts', status:'Active', lastLogin:'Today 09:05 AM' },
  { id:'u8', name:'Vikas Gupta', email:'vikas.hr@medicare.in', role:'HR Manager', dept:'HR', status:'Active', lastLogin:'Today 09:10 AM' },
];

const ROLES = [
  { name: 'Super Admin', users: 1, color: 'bg-slate-800 text-white' },
  { name: 'Hospital Admin', users: 2, color: 'bg-sky-600 text-white' },
  { name: 'Doctor', users: 15, color: 'bg-violet-600 text-white' },
  { name: 'Receptionist', users: 4, color: 'bg-teal-600 text-white' },
  { name: 'Nurse', users: 22, color: 'bg-rose-500 text-white' },
  { name: 'Lab Technician', users: 6, color: 'bg-amber-600 text-white' },
  { name: 'Pharmacist', users: 3, color: 'bg-emerald-600 text-white' },
  { name: 'Accountant', users: 2, color: 'bg-indigo-600 text-white' },
  { name: 'HR Manager', users: 1, color: 'bg-orange-600 text-white' },
];

const PERMISSIONS = [
  { module: 'Patients', actions: ['View', 'Create', 'Edit', 'Delete'] },
  { module: 'Appointments', actions: ['View', 'Create', 'Edit', 'Cancel'] },
  { module: 'OPD', actions: ['View', 'Queue', 'Consult', 'Complete'] },
  { module: 'IPD', actions: ['View', 'Admit', 'Transfer', 'Discharge'] },
  { module: 'Laboratory', actions: ['View', 'Order', 'Update', 'Release'] },
  { module: 'Pharmacy', actions: ['View', 'Dispense', 'Stock', 'POS'] },
  { module: 'Billing', actions: ['View', 'Create', 'Payment', 'Refund'] },
  { module: 'Reports', actions: ['View', 'Generate', 'Export', 'Print'] },
  { module: 'Settings', actions: ['View', 'Edit', 'System', 'Users'] },
];

const ROLE_PERMISSIONS: Record<string, boolean[][]> = {
  'Super Admin': PERMISSIONS.map(() => [true, true, true, true]),
  'Hospital Admin': PERMISSIONS.map(() => [true, true, true, false]),
  'Doctor': PERMISSIONS.map((p, i) => i < 4 ? [true, true, true, false] : [true, false, false, false]),
  'Receptionist': [[true, true, true, false], [true, true, true, false], [true, true, false, false], [true, true, false, false], [true, false, false, false], [false, false, false, false], [true, true, true, false], [true, false, false, false], [false, false, false, false]],
  'Nurse': PERMISSIONS.map((p, i) => [true, false, i < 3, false]),
};

export default function UsersRoles() {
  const [tab, setTab] = useState('Users');
  const [selectedRole, setSelectedRole] = useState('Super Admin');

  const perms = ROLE_PERMISSIONS[selectedRole] ?? PERMISSIONS.map(() => [false, false, false, false]);

  return (
    <div>
      <PageHeader title="Users & Roles" subtitle="Manage system users, roles, and permissions."
        actions={<Btn icon={<Plus size={14} />}>Add User</Btn>}
      />
      <Tabs tabs={['Users', 'Roles', 'Permissions']} active={tab} onChange={setTab} />

      {tab === 'Users' && (
        <TableWrapper>
          <thead>
            <tr>
              <Th>Name</Th><Th>Email</Th><Th>Role</Th><Th>Department</Th><Th>Status</Th><Th>Last Login</Th><Th>Actions</Th>
            </tr>
          </thead>
          <tbody>
            {USERS.map(u => (
              <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                <Td>
                  <div className="flex items-center gap-2">
                    <Avatar name={u.name} size="sm" />
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{u.name}</span>
                  </div>
                </Td>
                <Td><span className="text-xs text-slate-500">{u.email}</span></Td>
                <Td><Badge label={u.role} variant="blue" /></Td>
                <Td><span className="text-xs text-slate-500">{u.dept}</span></Td>
                <Td><Badge label={u.status} variant="green" dot /></Td>
                <Td><span className="text-xs text-slate-400">{u.lastLogin}</span></Td>
                <Td>
                  <div className="flex gap-1">
                    <button className="px-2 py-1 text-xs border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-400">Edit</button>
                    <button className="px-2 py-1 text-xs border border-red-200 rounded-md hover:bg-red-50 transition text-red-600">Deactivate</button>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      )}

      {tab === 'Roles' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ROLES.map(r => (
            <div key={r.name} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${r.color}`}>
                  <Shield size={11} /> {r.name}
                </div>
                <span className="text-xs text-slate-400">{r.users} users</span>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 px-2 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-400">Edit</button>
                <button className="flex-1 px-2 py-1.5 text-xs border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-400">Permissions</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Permissions' && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm text-slate-500">Role:</span>
            <div className="flex gap-1.5 flex-wrap">
              {ROLES.slice(0, 5).map(r => (
                <button key={r.name} onClick={() => setSelectedRole(r.name)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition ${selectedRole === r.name ? 'bg-sky-600 text-white border-sky-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'}`}>
                  {r.name}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <Th>Module</Th>
                  {PERMISSIONS[0].actions.map(a => <Th key={a} className="text-center">{a}</Th>)}
                </tr>
              </thead>
              <tbody>
                {PERMISSIONS.map((p, pi) => (
                  <tr key={p.module} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition border-t border-slate-100 dark:border-slate-800">
                    <Td><span className="font-medium text-slate-700 dark:text-slate-300">{p.module}</span></Td>
                    {p.actions.map((a, ai) => (
                      <td key={a} className="px-4 py-3 text-center border-t border-slate-100 dark:border-slate-800">
                        {perms[pi]?.[ai] ? (
                          <Check size={16} className="text-emerald-500 mx-auto" />
                        ) : (
                          <X size={16} className="text-red-400 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
