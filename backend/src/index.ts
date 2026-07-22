import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { appointmentRoutes } from "./routes/appointment.routes";

const app = new Elysia()
  .use(cors())
  .use(appointmentRoutes)
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
