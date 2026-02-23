const db = require("../config/db");
const Patient = require("../models/Patient");

class PatientService {
  createPatient(patientData) {
    // Validate required fields
    const { name, nic, dateOfBirth, address } = patientData;
    if (!name || !nic || !dateOfBirth || !address) {
      throw {
        status: 400,
        message: "name, nic, dateOfBirth, and address are required.",
      };
    }

    // Check for duplicate NIC
    const duplicate = db.patients.find((p) => p.nic === nic);
    if (duplicate) {
      throw {
        status: 409,
        message: `A patient with NIC ${nic} already exists.`,
      };
    }

    const patient = new Patient(patientData);
    db.patients.push(patient);
    return patient;
  }

  getAllPatients() {
    return db.patients;
  }

  getPatientById(patientId) {
    const patient = db.patients.find((p) => p.patientId === patientId);
    if (!patient) {
      throw { status: 404, message: `Patient with ID ${patientId} not found.` };
    }
    return patient;
  }

  updatePatient(patientId, updateData) {
    const patient = this.getPatientById(patientId);

    const allowedFields = [
      "name",
      "nic",
      "dateOfBirth",
      "address",
      "caseHistory",
    ];
    for (const key of allowedFields) {
      if (updateData[key] !== undefined) {
        patient[key] = updateData[key];
      }
    }

    // Recalculate age if dateOfBirth was changed
    if (updateData.dateOfBirth) {
      patient.age = Patient.calculateAge(updateData.dateOfBirth);
    }

    patient.updatedAt = new Date().toISOString();
    return patient;
  }

  deletePatient(patientId) {
    const index = db.patients.findIndex((p) => p.patientId === patientId);
    if (index === -1) {
      throw { status: 404, message: `Patient with ID ${patientId} not found.` };
    }
    const [deleted] = db.patients.splice(index, 1);
    return deleted;
  }

  updateAllPatientAges() {
    let updatedCount = 0;
    for (const patient of db.patients) {
      const newAge = Patient.calculateAge(patient.dateOfBirth);
      if (newAge !== patient.age) {
        patient.age = newAge;
        patient.updatedAt = new Date().toISOString();
        updatedCount++;
      }
    }
    console.log(
      `[Age Auto-Update] ${updatedCount} patient(s) age recalculated.`,
    );
    return updatedCount;
  }

  handleAddressChange(patientId, newAddress) {
    if (!newAddress || newAddress.trim().length === 0) {
      throw { status: 400, message: "New address cannot be empty." };
    }

    const patient = this.getPatientById(patientId);
    const oldAddress = patient.address;

    patient.address = newAddress.trim();
    patient.updatedAt = new Date().toISOString();

    console.log(
      `[Address Change] Patient ${patientId}: "${oldAddress}" → "${patient.address}"`,
    );

    return patient;
  }
}

module.exports = new PatientService();
