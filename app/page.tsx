import Link from "next/link";
import { Calendar, Users, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 z-0 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-4xl flex-col items-center justify-center py-20 px-6 sm:px-16 text-center">
        <div className="bg-blue-600 p-4 rounded-2xl mb-8">
          <Calendar size={48} className="text-white" />
        </div>
        
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-zinc-50 mb-4 sm:text-6xl">
          Appointment Booking System
        </h1>
        
        <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400 mb-10">
          Streamline your clinic operations with our easy-to-use appointment management module. 
          Manage patients, doctors, and schedules all in one place.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row w-full justify-center">
          <Link href="/appointments">
            <Button className="h-12 px-8 text-lg w-full sm:w-auto flex items-center gap-2">
              <Users size={20} />
              View Appointments
            </Button>
          </Link>
          <Link href="/appointments/create">
            <Button variant="outline" className="h-12 px-8 text-lg w-full sm:w-auto flex items-center gap-2">
              <PlusCircle size={20} />
              Schedule Appointment
            </Button>
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3 w-full">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-2">Real-time Search</h3>
            <p className="text-sm text-gray-500">Quickly find patients with our debounced search and filtering.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-2">Responsive Design</h3>
            <p className="text-sm text-gray-500">Optimized for both desktop and mobile viewports.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-2">Smart Validation</h3>
            <p className="text-sm text-gray-500">Prevent duplicate bookings and invalid entries automatically.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
