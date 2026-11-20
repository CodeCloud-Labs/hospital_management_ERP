import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { AppState, AppAction, Page, Toast } from './types';
import { patients, doctors, appointments, admissions, beds, labOrders, medicines, invoices, staffMembers, notifications, activityLogs, prescriptions, inventory } from './data';

const initialState: AppState = {
  page: 'login',
  prevPage: 'login',
  role: 'Super Admin',
  isLoggedIn: false,
  theme: 'light',
  sidebarCollapsed: false,
  selectedPatientId: null,
  selectedDoctorId: null,
  selectedAppointmentId: null,
  selectedInvoiceId: null,
  selectedOpdPatientId: null,
  patients,
  doctors,
  appointments,
  admissions,
  beds,
  labOrders,
  medicines,
  invoices,
  staff: staffMembers,
  notifications,
  activityLogs,
  prescriptions,
  inventory,
  toasts: [],
  searchQuery: '',
  searchOpen: false,
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'NAVIGATE':
      return { ...state, prevPage: state.page, page: action.page };
    case 'SET_ROLE':
      return { ...state, role: action.role };
    case 'LOGIN':
      return { ...state, isLoggedIn: true, page: 'dashboard' };
    case 'LOGOUT':
      return { ...state, isLoggedIn: false, page: 'login' };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed };
    case 'SELECT_PATIENT':
      return { ...state, selectedPatientId: action.id };
    case 'SELECT_DOCTOR':
      return { ...state, selectedDoctorId: action.id };
    case 'SELECT_APPOINTMENT':
      return { ...state, selectedAppointmentId: action.id };
    case 'SELECT_INVOICE':
      return { ...state, selectedInvoiceId: action.id };
    case 'SELECT_OPD_PATIENT':
      return { ...state, selectedOpdPatientId: action.id };
    case 'ADD_PATIENT':
      return { ...state, patients: [action.patient, ...state.patients] };
    case 'UPDATE_PATIENT':
      return { ...state, patients: state.patients.map(p => p.id === action.id ? { ...p, ...action.data } : p) };
    case 'DELETE_PATIENT':
      return { ...state, patients: state.patients.filter(p => p.id !== action.id) };
    case 'ADD_APPOINTMENT':
      return { ...state, appointments: [action.appointment, ...state.appointments] };
    case 'UPDATE_APPOINTMENT':
      return { ...state, appointments: state.appointments.map(a => a.id === action.id ? { ...a, ...action.data } : a) };
    case 'ADD_ADMISSION':
      return { ...state, admissions: [action.admission, ...state.admissions] };
    case 'UPDATE_ADMISSION':
      return { ...state, admissions: state.admissions.map(a => a.id === action.id ? { ...a, ...action.data } : a) };
    case 'UPDATE_BED':
      return { ...state, beds: state.beds.map(b => b.id === action.id ? { ...b, ...action.data } : b) };
    case 'UPDATE_LAB_ORDER':
      return { ...state, labOrders: state.labOrders.map(l => l.id === action.id ? { ...l, ...action.data } : l) };
    case 'ADD_INVOICE':
      return { ...state, invoices: [action.invoice, ...state.invoices] };
    case 'UPDATE_INVOICE':
      return { ...state, invoices: state.invoices.map(i => i.id === action.id ? { ...i, ...action.data } : i) };
    case 'UPDATE_MEDICINE_STOCK':
      return { ...state, medicines: state.medicines.map(m => m.id === action.id ? { ...m, stock: Math.max(0, m.stock - action.qty) } : m) };
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.toast] };
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.id) };
    case 'MARK_NOTIFICATION_READ':
      return { ...state, notifications: state.notifications.map(n => n.id === action.id ? { ...n, read: true } : n) };
    case 'MARK_ALL_READ':
      return { ...state, notifications: state.notifications.map(n => ({ ...n, read: true })) };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.q };
    case 'SET_SEARCH_OPEN':
      return { ...state, searchOpen: action.open, searchQuery: action.open ? state.searchQuery : '' };
    default:
      return state;
  }
}

interface ContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  navigate: (page: Page) => void;
  toast: (message: string, type?: Toast['type']) => void;
}

const AppContext = createContext<ContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [state.theme]);

  const navigate = useCallback((page: Page) => dispatch({ type: 'NAVIGATE', page }), []);

  const toast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = Math.random().toString(36).slice(2);
    dispatch({ type: 'ADD_TOAST', toast: { id, message, type } });
    setTimeout(() => dispatch({ type: 'REMOVE_TOAST', id }), 3500);
  }, []);

  return <AppContext.Provider value={{ state, dispatch, navigate, toast }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp outside provider');
  return ctx;
}
