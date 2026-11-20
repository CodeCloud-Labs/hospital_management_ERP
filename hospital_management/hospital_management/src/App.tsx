import React from 'react';
import { AppProvider, useApp } from './context';
import { Shell } from './components/Shell';
import { ToastContainer } from './components/UI';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import PatientProfile from './pages/PatientProfile';
import Appointments from './pages/Appointments';
import Doctors from './pages/Doctors';
import OPD from './pages/OPD';
import Consultation from './pages/Consultation';
import IPD from './pages/IPD';
import Beds from './pages/Beds';
import Emergency from './pages/Emergency';
import Laboratory from './pages/Laboratory';
import Pharmacy from './pages/Pharmacy';
import Billing from './pages/Billing';
import Nursing from './pages/Nursing';
import Prescriptions from './pages/Prescriptions';
import Inventory from './pages/Inventory';
import Staff from './pages/Staff';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import UsersRoles from './pages/UsersRoles';
import ActivityLog from './pages/ActivityLog';
import Settings from './pages/Settings';

function PageRouter() {
  const { state } = useApp();
  const { page } = state;

  const pages: Record<string, React.ReactNode> = {
    dashboard: <Dashboard />,
    patients: <Patients />,
    'patient-profile': <PatientProfile />,
    appointments: <Appointments />,
    doctors: <Doctors />,
    'doctor-profile': <Doctors />,
    opd: <OPD />,
    consultation: <Consultation />,
    ipd: <IPD />,
    beds: <Beds />,
    emergency: <Emergency />,
    laboratory: <Laboratory />,
    pharmacy: <Pharmacy />,
    'pharmacy-pos': <Pharmacy />,
    billing: <Billing />,
    invoice: <Billing />,
    nursing: <Nursing />,
    prescriptions: <Prescriptions />,
    inventory: <Inventory />,
    staff: <Staff />,
    reports: <Reports />,
    notifications: <Notifications />,
    'users-roles': <UsersRoles />,
    'activity-log': <ActivityLog />,
    settings: <Settings />,
  };

  return <>{pages[page] ?? <Dashboard />}</>;
}

function AppInner() {
  const { state, dispatch } = useApp();

  if (!state.isLoggedIn) return <Login />;

  return (
    <Shell>
      <PageRouter />
      <ToastContainer toasts={state.toasts} onRemove={id => dispatch({ type: 'REMOVE_TOAST', id })} />
    </Shell>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
