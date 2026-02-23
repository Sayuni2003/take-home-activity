const express = require("express");
const patientRoutes = require("./routes/patientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const startAgeUpdateCron = require("./utils/ageUpdater");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/patients", patientRoutes);
app.use("/api/appointments", appointmentRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Patient Management System API is running.",
    version: "1.0.0",
    endpoints: {
      patients: "/api/patients",
      appointments: "/api/appointments",
    },
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found.`,
  });
});

app.listen(PORT, () => {
  console.log(`\n🏥  Patient Management System`);
  console.log(`   Server running on http://localhost:${PORT}`);
  console.log(`   Patients API  → http://localhost:${PORT}/api/patients`);
  console.log(`   Appointments  → http://localhost:${PORT}/api/appointments\n`);

  startAgeUpdateCron();
});

module.exports = app;
