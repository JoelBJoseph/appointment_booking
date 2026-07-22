"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { DEPARTMENTS, DOCTORS } from '@/lib/types';
import { toast, Toaster } from 'sonner';

const appointmentSchema = z.object({
  patientName: z.string().min(1, 'Patient name is required'),
  phoneNumber: z.string().length(10, 'Phone number must be 10 digits'),
  doctorName: z.string().min(1, 'Doctor is required'),
  department: z.string().min(1, 'Department is required'),
  appointmentDate: z.string().min(1, 'Appointment date is required'),
  appointmentTime: z.string().min(1, 'Appointment time is required'),
  notes: z.string().optional(),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export default function CreateAppointmentPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const today = new Date().toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patientName: '',
      phoneNumber: '',
      doctorName: '',
      department: '',
      appointmentDate: today,
      appointmentTime: '',
      notes: '',
    },
  });

  const selectedDepartment = watch('department');

  // Filter doctors based on selected department
  const filteredDoctors = selectedDepartment 
    ? DOCTORS.filter(d => d.department === selectedDepartment)
    : DOCTORS;

  const onSubmit = async (data: AppointmentFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create appointment');
      }

      toast.success('Appointment created successfully!');
      setTimeout(() => {
        router.push('/appointments');
        router.refresh();
      }, 1000);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Something went wrong';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-2xl">
      <Toaster position="top-center" />
      <div className="mb-6">
        <Link href="/appointments" className="text-blue-600 flex items-center gap-1 text-sm hover:underline mb-2">
          <ChevronLeft size={16} />
          Back to Appointments
        </Link>
        <h1 className="text-2xl font-bold tracking-tight">Create Appointment</h1>
        <p className="text-gray">Fill in the details to schedule a new appointment.</p>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm text-gray-600 font-medium">Patient Name</label>
              <Input 
                placeholder="Full Name" 
                {...register('patientName')}
                className={errors.patientName ? 'border-red' : ''}
              />
              {errors.patientName && <p className="text-xs text-red">{errors.patientName.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-600 font-medium">Phone Number</label>
              <Input 
                placeholder="10 digit number" 
                {...register('phoneNumber')}
                className={errors.phoneNumber ? 'border-red' : ''}
              />
              {errors.phoneNumber && <p className="text-xs text-red">{errors.phoneNumber.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-600 font-medium">Department</label>
              <Select 
                {...register('department')}
                onChange={(e) => {
                  register('department').onChange(e);
                  setValue('doctorName', ''); // Reset doctor when dept changes
                }}
                className={errors.department ? 'border-red' : ''}
              >
                <option value="">Select Department</option>
                {DEPARTMENTS.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </Select>
              {errors.department && <p className="text-xs text-red">{errors.department.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-600 font-medium">Doctor/Technician</label>
              <Select 
                {...register('doctorName')}
                className={errors.doctorName ? 'border-red' : ''}
                disabled={!selectedDepartment}
              >
                <option value="">Select Doctor</option>
                {filteredDoctors.map(doc => (
                  <option key={doc.name} value={doc.name}>{doc.name}</option>
                ))}
              </Select>
              {errors.doctorName && <p className="text-xs text-red">{errors.doctorName.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-600 font-medium">Appointment Date</label>
              <Input 
                type="date" 
                min={today}
                {...register('appointmentDate')}
                className={errors.appointmentDate ? 'border-red' : ''}
              />
              {errors.appointmentDate && <p className="text-xs text-red">{errors.appointmentDate.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm text-gray-600 font-medium">Appointment Time</label>
              <Input 
                type="time" 
                {...register('appointmentTime')}
                className={errors.appointmentTime ? 'border-red' : ''}
              />
              {errors.appointmentTime && <p className="text-xs text-red">{errors.appointmentTime.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-600 font-medium">Notes (Optional)</label>
            <textarea 
              className="flex min-h-25 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Any additional information..."
              {...register('notes')}
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button 
              type="submit" 
              className="flex-1"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : 'Confirm Appointment'}
            </Button>
            <Link href="/appointments" className="flex-1">
              <Button type="button" variant="outline" className="w-full">Cancel</Button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
