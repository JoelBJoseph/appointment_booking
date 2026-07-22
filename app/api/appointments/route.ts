import { NextResponse } from 'next/server';
import { appointments, addAppointment } from '@/lib/data';
import { Appointment, CreateAppointmentInput } from '@/lib/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const patientName = searchParams.get('patientName')?.toLowerCase();
  const status = searchParams.get('status');
  const department = searchParams.get('department');

  let filtered = [...appointments];

  if (patientName) {
    filtered = filtered.filter(app => app.patientName.toLowerCase().includes(patientName));
  }

  if (status && status !== 'All') {
    filtered = filtered.filter(app => app.status === status);
  }

  if (department && department !== 'All') {
    filtered = filtered.filter(app => app.department === department);
  }

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  return NextResponse.json(filtered);
}

export async function POST(request: Request) {
  try {
    const body: CreateAppointmentInput = await request.json();

    // Check for duplicate
    const duplicate = appointments.find(app => 
      app.doctorName === body.doctorName && 
      app.appointmentDate === body.appointmentDate && 
      app.appointmentTime === body.appointmentTime &&
      app.status !== 'Cancelled'
    );

    if (duplicate) {
      return NextResponse.json(
        { error: 'Doctor already has an appointment at this time.' },
        { status: 400 }
      );
    }

    const newAppointment: Appointment = {
      ...body,
      id: Math.random().toString(36).substring(2, 9),
      status: 'Scheduled',
      createdAt: new Date().toISOString(),
    };

    addAppointment(newAppointment);

    return NextResponse.json(newAppointment, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
