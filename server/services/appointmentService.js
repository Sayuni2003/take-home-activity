const db = require("../config/db");
const Appointment = require("../models/Appointment");
const patientService = require("./patientService");

class AppointmentService {
  createAppointment(data) {
    const { patientId, date, time, doctorName } = data;

    // Validate required fields
    if (!patientId || !date || !time || !doctorName) {
      throw {
        status: 400,
        message: "patientId, date, time, and doctorName are required.",
      };
    }

    // Ensure the patient exists
    patientService.getPatientById(patientId); // throws 404 if not found

    // Check if the doctor is available at the requested date/time
    if (!this.isDoctorAvailable(doctorName, date, time)) {
      throw {
        status: 409,
        message: `${doctorName} is not available on ${date} at ${time}. Please choose another slot.`,
      };
    }

    const appointment = new Appointment(data);
    db.appointments.push(appointment);
    return appointment;
  }

  getAllAppointments(filters = {}) {
    let results = db.appointments;

    if (filters.doctorName) {
      results = results.filter(
        (a) => a.doctorName.toLowerCase() === filters.doctorName.toLowerCase(),
      );
    }
    if (filters.date) {
      results = results.filter((a) => a.date === filters.date);
    }
    if (filters.patientId) {
      results = results.filter((a) => a.patientId === filters.patientId);
    }
    if (filters.status) {
      results = results.filter((a) => a.status === filters.status);
    }

    return results;
  }

  getAppointmentById(appointmentId) {
    const appointment = db.appointments.find(
      (a) => a.appointmentId === appointmentId,
    );
    if (!appointment) {
      throw {
        status: 404,
        message: `Appointment with ID ${appointmentId} not found.`,
      };
    }
    return appointment;
  }

  isDoctorAvailable(doctorName, date, time) {
    const conflict = db.appointments.find(
      (a) =>
        a.doctorName.toLowerCase() === doctorName.toLowerCase() &&
        a.date === date &&
        a.time === time &&
        a.status === "scheduled",
    );
    return !conflict;
  }

  checkDoctorAvailability(doctorName, date, time) {
    if (!doctorName || !date || !time) {
      throw {
        status: 400,
        message: "doctorName, date, and time query parameters are required.",
      };
    }

    const available = this.isDoctorAvailable(doctorName, date, time);
    return {
      available,
      doctorName,
      date,
      time,
      message: available
        ? `${doctorName} is available on ${date} at ${time}.`
        : `${doctorName} is NOT available on ${date} at ${time}.`,
    };
  }

  cancelAppointment(appointmentId) {
    const appointment = this.getAppointmentById(appointmentId);

    if (appointment.status === "cancelled") {
      throw {
        status: 400,
        message: "This appointment is already cancelled.",
      };
    }

    appointment.status = "cancelled";
    appointment.updatedAt = new Date().toISOString();

    console.log(`[Appointment Cancelled] ID: ${appointmentId}`);
    return appointment;
  }

  deleteAppointment(appointmentId) {
    const index = db.appointments.findIndex(
      (a) => a.appointmentId === appointmentId,
    );
    if (index === -1) {
      throw {
        status: 404,
        message: `Appointment with ID ${appointmentId} not found.`,
      };
    }
    const [deleted] = db.appointments.splice(index, 1);
    return deleted;
  }
}

module.exports = new AppointmentService();
