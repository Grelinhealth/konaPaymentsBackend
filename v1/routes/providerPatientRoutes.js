const express = require("express");
const { authJwt } = require("../../middleware");
const router = express.Router();
const uploadFileController = require("../../controllers/uploadFileController");
const providerPatientController = require("../../controllers/providerPatientController");

router.post(
  "/upload",
  uploadFileController.upload.single("file"),
  providerPatientController.uploadFile
);

router.get("/fetchAll", providerPatientController.getAllProviderPatient);
router.get("/fethById/:id", providerPatientController.getProviderPatientById);
router.get("/dashboardCount", providerPatientController.getDashboardCount);
router.get("/fetchByAnna", providerPatientController.getProviderPatientByAnna);
router.get("/summaryByAnna", providerPatientController.getProviderPatientSummaryByAnna);



module.exports = router;
