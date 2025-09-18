const express = require("express");
const { authJwt } = require("../../middleware");
const router = express.Router();
const uploadFileController = require("../../controllers/uploadFileController");
const paymentsByProviderController = require("../../controllers/paymentsByProviderController");

router.post(
  "/upload",
  uploadFileController.upload.single("file"),
  paymentsByProviderController.uploadFile
);

router.get("/fetchAll", paymentsByProviderController.getAllPaymentsByProvider);
router.get("/fethById/:id", paymentsByProviderController.getPaymentsByProviderById);



module.exports = router;
