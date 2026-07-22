import { Appointment } from './types';

// In-memory store for demonstration. 
// In a real app, this would be a database.
export let appointments: Appointment[] = [
  {
    id: '1',
    patientName: 'John Doe',
    phoneNumber: '1234567890',
    doctorName: 'Dr. Smith',
    department: 'General Medicine',
    appointmentDate: '2026-07-10',
    appointmentTime: '10:00',
    status: 'Scheduled',
    notes: 'Regular checkup',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    patientName: 'Jane Roe',
    phoneNumber: '0987654321',
    doctorName: 'Dr. Johnson',
    department: 'Pediatrics',
    appointmentDate: '2025-07-11',
    appointmentTime: '14:30',
    status: 'Scheduled',
    notes: 'Vaccination',
    createdAt: new Date().toISOString(),
  },
];

export const addAppointment = (appointment: Appointment) => {
  appointments = [appointment, ...appointments];
};

export const updateAppointment = (id: string, updates: Partial<Appointment>) => {
  appointments = appointments.map((app) => 
    app.id === id ? { ...app, ...updates } : app
  );
};
