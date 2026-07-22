import { t } from "elysia"

export const CreateAppointmentSchema = t.Object({
  patientName: t.String({ minLength: 1, error: "Patient name is required" }),
  phoneNumber: t.String({ 
    pattern: "^[0-9]{10}$", 
    error: "Phone number must be 10 digits" 
  }),
  doctorName: t.String({ minLength: 1, error: "Doctor name is required" }),
  department: t.String({ minLength: 1, error: "Department is required" }),
  appointmentDate: t.String({ minLength: 1, error: "Appointment date is required" }),
  appointmentTime: t.String({ minLength: 1, error: "Appointment time is required" }),
  notes: t.Optional(t.String())
})

export const UpdateStatusSchema = t.Object({
  status: t.Union([t.Literal("Completed"), t.Literal("Cancelled")], {
    error: "Invalid status"
  })
})
