import express from "express"
import appointmentController from "../controllers/appointmentsController.js"

const router = express.Router()

router.route("/")
.get(appointmentController.getAppointments)
.post(appointmentController.postAppointments)

router.route("/:id")
.put(appointmentController.putAppointments)
.delete(appointmentController.deleteAppointments)
.get(appointmentController.getAppointmentById)

export default router;