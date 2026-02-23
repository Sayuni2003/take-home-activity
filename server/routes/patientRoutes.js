const express = require("express");
const router = express.Router();
const patientController = require("../controllers/patientController");

router.post("/", patientController.createPatient);
router.get("/", patientController.getAllPatients);
router.post("/update-ages", patientController.updateAllAges);
router.get("/:id", patientController.getPatientById);
router.put("/:id", patientController.updatePatient);
router.delete("/:id", patientController.deletePatient);
router.patch("/:id/address", patientController.changeAddress);

module.exports = router;
