import { Elysia, t } from "elysia"
import { AppointmentService } from "../services/appointment.service"
import { CreateAppointmentSchema, UpdateStatusSchema } from "../validation/appointment"

const appointmentService = new AppointmentService()

export const appointmentRoutes = new Elysia({ prefix: "/appointments" })
  .get("/", ({ query }) => {
    return appointmentService.getAll(
      query.search,
      query.status,
      query.department
    )
  }, {
    query: t.Object({
      search: t.Optional(t.String()),
      status: t.Optional(t.String()),
      department: t.Optional(t.String())
    })
  })
  .get("/:id", async ({ params, error }) => {
    const appointment = await appointmentService.getById(params.id)
    if (!appointment) return error(404, { message: "Appointment not found" })
    return appointment
  })
  .post("/", async ({ body, error }) => {
    try {
      return await appointmentService.create(body)
    } catch (e: any) {
      return error(400, { message: e.message })
    }
  }, {
    body: CreateAppointmentSchema
  })
  .patch("/:id", async ({ params, body, error }) => {
    try {
      return await appointmentService.updateStatus(params.id, body.status)
    } catch (e: any) {
      return error(400, { message: e.message })
    }
  }, {
    body: UpdateStatusSchema
  })
