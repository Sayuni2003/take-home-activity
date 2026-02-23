const appointmentService = require("../services/appointmentService");

const appointmentController = {
  createAppointment: (req, res) => {
    try {
      const appointment = appointmentService.createAppointment(req.body);
      return res.status(201).json({
        success: true,
        message: "Appointment scheduled successfully.",
        data: appointment,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  getAllAppointments: (req, res) => {
    try {
      const filters = {
        doctorName: req.query.doctorName,
        date: req.query.date,
        patientId: req.query.patientId,
        status: req.query.status,
      };
      const appointments = appointmentService.getAllAppointments(filters);
      return res.status(200).json({
        success: true,
        count: appointments.length,
        data: appointments,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  getAppointmentById: (req, res) => {
    try {
      const appointment = appointmentService.getAppointmentById(req.params.id);
      return res.status(200).json({
        success: true,
        data: appointment,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  checkDoctorAvailability: (req, res) => {
    try {
      const { doctorName, date, time } = req.query;
      const result = appointmentService.checkDoctorAvailability(
        doctorName,
        date,
        time,
      );
      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  cancelAppointment: (req, res) => {
    try {
      const appointment = appointmentService.cancelAppointment(req.params.id);
      return res.status(200).json({
        success: true,
        message: "Appointment cancelled successfully.",
        data: appointment,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  deleteAppointment: (req, res) => {
    try {
      const appointment = appointmentService.deleteAppointment(req.params.id);
      return res.status(200).json({
        success: true,
        message: "Appointment deleted successfully.",
        data: appointment,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },
};

module.exports = appointmentController;
