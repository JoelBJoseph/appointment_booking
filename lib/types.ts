export type AppointmentStatus = 'Scheduled' | 'Completed' | 'Cancelled';

export interface Appointment {
  id: string;
  patientName: string;
  phoneNumber: string;
  doctorName: string;
  department: string;
  appointmentDate: string; // ISO format
  appointmentTime: string; // HH:mm format
  status: AppointmentStatus;
  notes?: string;
  createdAt: string; // ISO format
}

export interface CreateAppointmentInput {
  patientName: string;
  phoneNumber: string;
  doctorName: string;
  department: string;
  appointmentDate: string;
  appointmentTime: string;
  notes?: string;
}

export const DEPARTMENTS = [
  'General Medicine',
  'Pediatrics',
  'Cardiology',
  'Dermatology',
  'Orthopedics',
  'Neurology'
];

export const DOCTORS = [
  { name: 'Dr. Smith', department: 'General Medicine' },
  { name: 'Dr. Johnson', department: 'Pediatrics' },
  { name: 'Dr. Williams', department: 'Cardiology' },
  { name: 'Dr. Brown', department: 'Dermatology' },
  { name: 'Dr. Jones', department: 'Orthopedics' },
  { name: 'Dr. Garcia', department: 'Neurology' },
];
