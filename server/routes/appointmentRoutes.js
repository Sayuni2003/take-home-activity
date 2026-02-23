const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointmentController");

router.post("/", appointmentController.createAppointment);
router.get("/", appointmentController.getAllAppointments);
router.get(
  "/check-availability",
  appointmentController.checkDoctorAvailability,
);
router.get("/:id", appointmentController.getAppointmentById);
router.patch("/:id/cancel", appointmentController.cancelAppointment);
router.delete("/:id", appointmentController.deleteAppointment);

module.exports = router;
