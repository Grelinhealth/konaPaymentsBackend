const express = require("express");
const { authJwt } = require("../../middleware");
const router = express.Router();
const uploadFileController = require("../../controllers/uploadFileController");
const insuranceVsPatientController = require("../../controllers/insuranceVsPatientController");

router.post(
  "/upload",
  uploadFileController.upload.single("file"),
  insuranceVsPatientController.uploadFile
);

router.get("/fetchAll", insuranceVsPatientController.getAllInsuranceVsPatient);
router.get(
  "/fetchById/:id",
  insuranceVsPatientController.getInsuranceVsPatientById
);
router.get("/dashboardCount", insuranceVsPatientController.getDashboardCount);

module.exports = router;
