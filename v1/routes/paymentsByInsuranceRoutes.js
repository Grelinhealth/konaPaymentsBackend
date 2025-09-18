const express = require("express");
const { authJwt } = require("../../middleware");
const router = express.Router();
const uploadFileController = require("../../controllers/uploadFileController");
const paymentsByInsuranceController = require("../../controllers/paymentsByInsuranceController");

router.post(
  "/upload",
  uploadFileController.upload.single("file"),
  paymentsByInsuranceController.uploadFile
);

router.get("/fetchAll", paymentsByInsuranceController.getAllPaymentsByInsurance);
router.get("/fethById/:id", paymentsByInsuranceController.getPaymentsByInsuranceById);



module.exports = router;
