const express = require("express");
const { authJwt } = require("../../middleware");
const router = express.Router();
const uploadFileController = require("../../controllers/uploadFileController");
const paymentsByApptController = require("../../controllers/paymentsByApptController");


router.post(
  "/upload",
  uploadFileController.upload.single("file"),
  paymentsByApptController.uploadFile
);

router.get("/fetchAll", paymentsByApptController.getAllPaymentsByAppt);
router.get("/fetchById/:id", paymentsByApptController.getPaymentsByApptById);



module.exports = router;
