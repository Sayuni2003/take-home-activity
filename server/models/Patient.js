const { v4: uuidv4 } = require("uuid");

class Patient {
  constructor({ name, nic, dateOfBirth, address, caseHistory = [] }) {
    this.patientId = uuidv4();
    this.name = name;
    this.nic = nic;
    this.dateOfBirth = dateOfBirth;
    this.age = Patient.calculateAge(dateOfBirth);
    this.address = address;
    this.caseHistory = caseHistory;
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  static calculateAge(dateOfBirth) {
    const dob = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age;
  }
}

module.exports = Patient;
