export type Page =
  | 'login' | 'dashboard' | 'patients' | 'patient-profile'
  | 'appointments' | 'doctors' | 'doctor-profile'
  | 'opd' | 'consultation' | 'ipd' | 'beds'
  | 'emergency' | 'laboratory' | 'pharmacy' | 'pharmacy-pos'
  | 'billing' | 'invoice' | 'nursing' | 'prescriptions'
  | 'inventory' | 'staff' | 'reports' | 'notifications'
  | 'users-roles' | 'activity-log' | 'settings';

export type Role = 'Super Admin' | 'Hospital Admin' | 'Doctor' | 'Receptionist' | 'Nurse' | 'Lab Technician' | 'Pharmacist' | 'Accountant' | 'HR Manager';

export interface Patient {
  id: string;
  uhid: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  phone: string;
  bloodGroup: string;
  doctor: string;
  lastVisit: string;
  status: 'Active' | 'Admitted' | 'Discharged' | 'Critical';
  address: string;
  email: string;
  diagnosis: string;
  allergies: string[];
  vitals: { bp: string; pulse: number; temp: string; spo2: number; weight: string; height: string; };
  balance: number;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  department: string;
  status: 'Available' | 'In Consultation' | 'On Leave' | 'Off Duty';
  phone: string;
  email: string;
  experience: number;
  qualification: string;
  schedule: string;
  patients: number;
  rating: number;
  opd: string;
  photo?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patient: string;
  doctor: string;
  department: string;
  date: string;
  time: string;
  type: 'OPD' | 'Follow-up' | 'Emergency' | 'Teleconsult';
  status: 'Scheduled' | 'Confirmed' | 'Checked-in' | 'In Consultation' | 'Completed' | 'Cancelled' | 'No Show';
  reason: string;
  notes: string;
  tokenNo: number;
}

export interface Admission {
  id: string;
  patientId: string;
  patient: string;
  doctor: string;
  ward: string;
  room: string;
  bed: string;
  admissionDate: string;
  status: 'Active' | 'Discharged' | 'Transferred';
  diagnosis: string;
  days: number;
}

export interface Bed {
  id: string;
  ward: string;
  room: string;
  bedNo: string;
  status: 'Available' | 'Occupied' | 'Reserved' | 'Cleaning' | 'Maintenance';
  patient?: string;
  patientId?: string;
  doctor?: string;
  since?: string;
}

export interface LabOrder {
  id: string;
  patientId: string;
  patient: string;
  doctor: string;
  tests: string[];
  ordered: string;
  status: 'Ordered' | 'Sample Collected' | 'Processing' | 'Result Ready' | 'Report Released';
  priority: 'Routine' | 'Urgent' | 'STAT';
  result?: string;
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  batch: string;
  expiry: string;
  stock: number;
  price: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Expiring Soon';
  unit: string;
  manufacturer: string;
}

export interface Invoice {
  id: string;
  patientId: string;
  patient: string;
  services: Array<{ name: string; qty: number; rate: number; tax: number; }>;
  amount: number;
  paid: number;
  balance: number;
  status: 'Paid' | 'Partial' | 'Pending' | 'Refunded';
  date: string;
  method?: string;
}

export interface Staff {
  id: string;
  empId: string;
  name: string;
  department: string;
  designation: string;
  phone: string;
  email: string;
  joiningDate: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  gender: 'Male' | 'Female';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  module: string;
}

export interface ActivityLog {
  id: string;
  time: string;
  user: string;
  role: string;
  action: string;
  module: string;
  description: string;
  status: 'Success' | 'Failed' | 'Warning';
}

export interface Prescription {
  id: string;
  patientId: string;
  patient: string;
  doctor: string;
  date: string;
  medicines: Array<{ name: string; dosage: string; frequency: string; duration: string; route: string; instructions: string; }>;
  diagnosis: string;
  notes: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  quantity: number;
  reorderLevel: number;
  costPrice: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  lastUpdated: string;
  supplier: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface AppState {
  page: Page;
  prevPage: Page;
  role: Role;
  isLoggedIn: boolean;
  theme: 'light' | 'dark';
  sidebarCollapsed: boolean;
  selectedPatientId: string | null;
  selectedDoctorId: string | null;
  selectedAppointmentId: string | null;
  selectedInvoiceId: string | null;
  selectedOpdPatientId: string | null;
  patients: Patient[];
  doctors: Doctor[];
  appointments: Appointment[];
  admissions: Admission[];
  beds: Bed[];
  labOrders: LabOrder[];
  medicines: Medicine[];
  invoices: Invoice[];
  staff: Staff[];
  notifications: Notification[];
  activityLogs: ActivityLog[];
  prescriptions: Prescription[];
  inventory: InventoryItem[];
  toasts: Toast[];
  searchQuery: string;
  searchOpen: boolean;
}

export type AppAction =
  | { type: 'NAVIGATE'; page: Page }
  | { type: 'SET_ROLE'; role: Role }
  | { type: 'LOGIN' }
  | { type: 'LOGOUT' }
  | { type: 'TOGGLE_THEME' }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SELECT_PATIENT'; id: string | null }
  | { type: 'SELECT_DOCTOR'; id: string | null }
  | { type: 'SELECT_APPOINTMENT'; id: string | null }
  | { type: 'SELECT_INVOICE'; id: string | null }
  | { type: 'SELECT_OPD_PATIENT'; id: string | null }
  | { type: 'ADD_PATIENT'; patient: Patient }
  | { type: 'UPDATE_PATIENT'; id: string; data: Partial<Patient> }
  | { type: 'DELETE_PATIENT'; id: string }
  | { type: 'ADD_APPOINTMENT'; appointment: Appointment }
  | { type: 'UPDATE_APPOINTMENT'; id: string; data: Partial<Appointment> }
  | { type: 'ADD_ADMISSION'; admission: Admission }
  | { type: 'UPDATE_ADMISSION'; id: string; data: Partial<Admission> }
  | { type: 'UPDATE_BED'; id: string; data: Partial<Bed> }
  | { type: 'UPDATE_LAB_ORDER'; id: string; data: Partial<LabOrder> }
  | { type: 'ADD_INVOICE'; invoice: Invoice }
  | { type: 'UPDATE_INVOICE'; id: string; data: Partial<Invoice> }
  | { type: 'UPDATE_MEDICINE_STOCK'; id: string; qty: number }
  | { type: 'ADD_TOAST'; toast: Toast }
  | { type: 'REMOVE_TOAST'; id: string }
  | { type: 'MARK_NOTIFICATION_READ'; id: string }
  | { type: 'MARK_ALL_READ' }
  | { type: 'SET_SEARCH'; q: string }
  | { type: 'SET_SEARCH_OPEN'; open: boolean };
