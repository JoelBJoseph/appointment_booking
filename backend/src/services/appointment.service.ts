import { prisma } from "../db/prisma"
import { Appointment } from "../../../lib/types"

export class AppointmentService {
  async getAll(search?: string, status?: string, department?: string): Promise<Appointment[]> {
    const where: any = {}

    if (search) {
      where.patientName = { contains: search }
    }

    if (status && status !== "All") {
      where.status = status
    }

    if (department && department !== "All") {
      where.department = department
    }

    const appointments = await prisma.appointment.findMany({
      where,
      orderBy: [
        { appointmentDate: "asc" },
        { appointmentTime: "asc" }
      ]
    })

    return appointments as unknown as Appointment[]
  }

  async getById(id: string): Promise<Appointment | null> {
    const appointment = await prisma.appointment.findUnique({
      where: { id }
    })
    return appointment as unknown as Appointment | null
  }

  async create(data: any): Promise<Appointment> {
    console.log('Creating appointment with data:', data);
    // Business Rule: Do not allow appointments for past dates
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const appointmentDate = new Date(data.appointmentDate)
    
    if (appointmentDate < today) {
      console.error('Past date error:', data.appointmentDate);
      throw new Error("Cannot schedule appointments for past dates")
    }

    // Business Rule: Prevent duplicate appointments for the same doctor at the same date and time
    const existing = await prisma.appointment.findFirst({
      where: {
        doctorName: data.doctorName,
        appointmentDate: data.appointmentDate,
        appointmentTime: data.appointmentTime,
        status: {
          not: "Cancelled"
        }
      }
    })

    if (existing) {
      console.error('Duplicate appointment error for:', data.doctorName, data.appointmentDate, data.appointmentTime);
      throw new Error("This doctor already has an appointment at the selected date and time")
    }

    const created = await prisma.appointment.create({
      data: {
        ...data,
        status: "Scheduled"
      }
    })

    console.log('Appointment created successfully:', created);
    return created as unknown as Appointment
  }

  async updateStatus(id: string, status: string): Promise<Appointment> {
    const updated = await prisma.appointment.update({
      where: { id },
      data: { status }
    })
    return updated as unknown as Appointment
  }
}
