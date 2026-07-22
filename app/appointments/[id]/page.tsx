"use client";

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Appointment } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Calendar, Clock, User, Phone, Building2, Stethoscope, FileText, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { toast, Toaster } from 'sonner';

export default function AppointmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const response = await fetch(`/api/appointments/${id}`);
        if (!response.ok) throw new Error('Appointment not found');
        const data = await response.json();
        setAppointment(data);
      } catch {
        toast.error('Could not load appointment details');
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  const updateStatus = async (newStatus: 'Completed' | 'Cancelled') => {
    setUpdating(true);
    try {
      const response = await fetch(`/api/appointments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error('Failed to update status');
      
      const updated = await response.json();
      setAppointment(updated);
      toast.success(`Appointment marked as ${newStatus.toLowerCase()}`);
      router.refresh();
    } catch {
      toast.error('Failed to update appointment status');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="container mx-auto py-12 px-4 text-center">
        <h2 className="text-2xl font-bold">Appointment Not Found</h2>
        <p className="text-gray-500 mt-2">The appointment you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/appointments" className="mt-6 inline-block">
          <Button>Back to Appointments</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-3xl">
      <Toaster position="top-center" />
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link href="/appointments" className="text-blue-600 flex items-center gap-1 text-sm hover:underline mb-2">
            <ChevronLeft size={16} />
            Back to Appointments
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Appointment Details</h1>
          <p className="text-gray-500 font-mono text-sm uppercase">ID: #{appointment.id}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
          appointment.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
          appointment.status === 'Completed' ? 'bg-green-100 text-green-800' :
          'bg-red-100 text-red-800'
        }`}>
          {appointment.status}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg text-blue-600 font-semibold mb-4 flex items-center gap-2 border-b pb-2">
              <User size={18} className="text-blue-600" />
              Patient Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Patient Name</p>
                <p className="font-medium text-gray-900">{appointment.patientName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1">
                  <Phone size={12} /> Phone Number
                </p>
                <p className="font-medium text-gray-900">{appointment.phoneNumber}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg text-blue-600 font-semibold mb-4 flex items-center gap-2 border-b pb-2">
              <Calendar size={18} className="text-blue-600" />
              Appointment Schedule
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Date</p>
                  <p className="font-medium">{appointment.appointmentDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Time</p>
                  <p className="font-medium">{appointment.appointmentTime}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg text-blue-600 font-semibold mb-4 flex items-center gap-2 border-b pb-2">
              <FileText size={18} className="text-blue-600" />
              Additional Notes
            </h3>
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {appointment.notes || 'No additional notes provided for this appointment.'}
            </p>
            <div className="mt-6 pt-4 border-t text-xs text-gray-400">
              Created on: {new Date(appointment.createdAt).toLocaleString()}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg text-blue-600 font-semibold mb-4 border-b pb-2">Care Team</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1">
                  <Stethoscope size={12} /> Doctor/Technician
                </p>
                <p className="font-medium text-gray-800">{appointment.doctorName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider flex items-center gap-1">
                  <Building2 size={12} /> Department
                </p>
                <p className="font-medium text-gray-800">{appointment.department}</p>
              </div>
            </div>
          </div>

          {appointment.status === 'Scheduled' && (
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-4 space-y-3">
              <h4 className="text-sm font-semibold uppercase text-gray-500 tracking-wider">Actions</h4>
              <Button 
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700"
                onClick={() => updateStatus('Completed')}
                disabled={updating}
              >
                <CheckCircle size={18} />
                Mark Completed
              </Button>
              <Button 
                variant="danger" 
                className="w-full flex items-center justify-center gap-2"
                onClick={() => updateStatus('Cancelled')}
                disabled={updating}
              >
                <XCircle size={18} />
                Cancel Appointment
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
