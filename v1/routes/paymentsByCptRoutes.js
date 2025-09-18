const express = require("express");
const { authJwt } = require("../../middleware");
const router = express.Router();
const uploadFileController = require("../../controllers/uploadFileController");
const paymentsByCptController = require("../../controllers/paymentsByCptController");

router.post(
  "/upload",
  uploadFileController.upload.single("file"),
  paymentsByCptController.uploadFile
);

router.get("/fetchAll", paymentsByCptController.getAllPaymentsByCpt);
router.get("/fethById/:id", paymentsByCptController.getPaymentsByCptById);



module.exports = router;
