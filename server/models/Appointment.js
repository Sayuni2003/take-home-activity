const { v4: uuidv4 } = require("uuid");

class Appointment {
  constructor({ patientId, date, time, doctorName }) {
    this.appointmentId = uuidv4();
    this.patientId = patientId;
    this.date = date;
    this.time = time;
    this.doctorName = doctorName;
    this.status = "scheduled";
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }
}

module.exports = Appointment;
