const patientService = require("../services/patientService");

const patientController = {
  createPatient: (req, res) => {
    try {
      const patient = patientService.createPatient(req.body);
      return res.status(201).json({
        success: true,
        message: "Patient registered successfully.",
        data: patient,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  getAllPatients: (req, res) => {
    try {
      const patients = patientService.getAllPatients();
      return res.status(200).json({
        success: true,
        count: patients.length,
        data: patients,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  getPatientById: (req, res) => {
    try {
      const patient = patientService.getPatientById(req.params.id);
      return res.status(200).json({
        success: true,
        data: patient,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  updatePatient: (req, res) => {
    try {
      const patient = patientService.updatePatient(req.params.id, req.body);
      return res.status(200).json({
        success: true,
        message: "Patient updated successfully.",
        data: patient,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  deletePatient: (req, res) => {
    try {
      const patient = patientService.deletePatient(req.params.id);
      return res.status(200).json({
        success: true,
        message: "Patient deleted successfully.",
        data: patient,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  changeAddress: (req, res) => {
    try {
      const { newAddress } = req.body;
      const patient = patientService.handleAddressChange(
        req.params.id,
        newAddress,
      );
      return res.status(200).json({
        success: true,
        message: "Address updated successfully.",
        data: patient,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },

  updateAllAges: (req, res) => {
    try {
      const updatedCount = patientService.updateAllPatientAges();
      return res.status(200).json({
        success: true,
        message: `Age recalculated for ${updatedCount} patient(s).`,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal server error.",
      });
    }
  },
};

module.exports = patientController;
