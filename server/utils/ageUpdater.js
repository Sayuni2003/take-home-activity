const cron = require("node-cron");
const patientService = require("../services/patientService");

function startAgeUpdateCron() {
  cron.schedule("0 0 1 1 *", () => {
    console.log("[CRON] Running yearly automatic age update...");
    patientService.updateAllPatientAges();
  });

  console.log("[CRON] Yearly age auto-update job scheduled (Jan 1st, 00:00).");
}

module.exports = startAgeUpdateCron;
