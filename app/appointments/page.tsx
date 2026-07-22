"use client";

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Appointment } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Search, Plus, Eye, User, Calendar, Clock, Building2 } from 'lucide-react';
import { DEPARTMENTS } from '@/lib/types';

export default function AppointmentListPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('patientName', search);
      if (statusFilter !== 'All') params.append('status', statusFilter);
      if (deptFilter !== 'All') params.append('department', deptFilter);

      const response = await fetch(`/api/appointments?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch appointments');
      const data = await response.json();
      setAppointments(data);
    } catch {
      setError('Could not load appointments. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, deptFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAppointments();
    }, 300); // Debounce search
    return () => clearTimeout(timer);
  }, [fetchAppointments]);

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Appointments</h1>
          <p className="text-gray-500">Manage and view all patient appointments.</p>
        </div>
        <Link href="/appointments/create">
          <Button className="flex items-center gap-2">
            <Plus size={18} />
            Create Appointment
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <Input 
              placeholder="Search by patient name..." 
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full md:w-40"
            >
              <option value="All">All Status</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </Select>
            <Select 
              value={deptFilter} 
              onChange={(e) => setDeptFilter(e.target.value)}
              className="w-full md:w-48"
            >
              <option value="All">All Departments</option>
              {DEPARTMENTS.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </Select>
          </div>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500">
            <div className="animate-spin inline-block w-6 h-6 border-2 border-current border-t-transparent text-blue-600 rounded-full mb-2"></div>
            <p>Loading appointments...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center text-red-500">
            <p>{error}</p>
            <Button variant="outline" className="mt-4" onClick={() => fetchAppointments()}>
              Retry
            </Button>
          </div>
        ) : appointments.length === 0 ? (
          <div className="p-12 text-center">
            <div className="bg-gray-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-400" size={24} />
            </div>
            <h3 className="text-lg font-medium">No appointments found</h3>
            <p className="text-gray-500 mt-1">Try adjusting your filters or search terms.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-700 font-medium border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4">Appointment ID</th>
                  <th className="px-6 py-4">Patient</th>
                  <th className="px-6 py-4">Doctor</th>
                  <th className="px-6 py-4">Date & Time</th>
                  <th className="px-6 py-4">Department</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {appointments.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-gray-500 uppercase">
                      #{app.id}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {app.patientName}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {app.doctorName}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      <div>{app.appointmentDate}</div>
                      <div className="text-xs text-gray-400">{app.appointmentTime}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {app.department}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        app.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                        app.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/appointments/${app.id}`}>
                        <Button variant="ghost" size="sm" className="text-blue-600">
                          <Eye size={16} className="mr-2" />
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {/* Mobile Responsive Card View (Visible on small screens) */}
      <div className="mt-6 md:hidden space-y-4">
        {!loading && appointments.map((app) => (
          <div key={app.id} className="bg-white p-4 rounded-lg shadow border border-gray-200">
            <div className="flex justify-between items-start mb-3">
               <span className="text-xs font-mono text-gray-500">#{app.id}</span>
               <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        app.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                        app.status === 'Completed' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                {app.status}
              </span>
            </div>
            <div className="space-y-2 mb-4">
               <div className="flex items-center gap-2 text-sm font-medium">
                 <User size={14} className="text-gray-400" />
                 {app.patientName}
               </div>
               <div className="flex items-center gap-2 text-sm text-gray-600">
                 <Building2 size={14} className="text-gray-400" />
                 {app.doctorName} ({app.department})
               </div>
               <div className="flex items-center gap-4 text-xs text-gray-500">
                 <div className="flex items-center gap-1">
                   <Calendar size={12} />
                   {app.appointmentDate}
                 </div>
                 <div className="flex items-center gap-1">
                   <Clock size={12} />
                   {app.appointmentTime}
                 </div>
               </div>
            </div>
            <Link href={`/appointments/${app.id}`} className="block">
              <Button variant="outline" className="w-full text-blue-600">View Details</Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
