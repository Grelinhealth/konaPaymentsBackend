const logger = require("../config/loggerApi.js");
const {extractData } = require("./uploadFileController.js");
const jwtDecodeService = require("../services/jwtDecodeService.js");
const paymentsByInsuranceService = require("../services/paymentsByInsuranceService.js");

const uploadFile = async (req, res) => {
  try {
    logger.info("Enter in paymentsByInsuranceController - uploadFile");
    // let token = req.headers["authorization"];
    // if (token && token.startsWith("Bearer ")) {
    //   token = token.slice(7); // removes "Bearer " (including the space)
    // }
    // let decodeValue = await jwtDecodeService.deocdeJwtToken(token);
    let decodeValue = {
      userId: 1,
      username: "admin",
    }
    const file = req.file;
    if (!file) return res.status(400).json({ message: "No file uploaded" });
    const extract = await extractData(req, res);
    const result = await paymentsByInsuranceService.uploadFile(extract, decodeValue, res);
    if (result) {
      return res.status(200).json({
        message: "items processed successfully",
        extractedText: result,
      });
    } else {
      return res.status(400).json({
        message: "items not processed successfully",
      });
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    logger.error("Error  paymentsByInsuranceController - uploadFile:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllPaymentsByInsurance = async (req, res) => {
  try {
    logger.info("Enter in paymentsByInsuranceController - getAllPaymentsByInsurance");
    const paymentsByInsuranceList = await paymentsByInsuranceService.getAllPaymentsByInsurance();
    if (paymentsByInsuranceList) {
      return res.status(200).json({
        message: "Items retrieved successfully",
        paymentsByInsuranceList,
      });
    } else {
      return res.status(400).json({
        message: "Items not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in paymentsByInsuranceController - getAllPaymentsByInsurance", error);
    logger.error("Error  paymentsByInsuranceController - getAllPaymentsByInsurance:", error);
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getPaymentsByInsuranceById = async (req, res) => {
  try {
    logger.info("Enter in paymentsByInsuranceController - getPaymentsByInsuranceById");
    const paymentsByInsuranceList = await paymentsByInsuranceService.getPaymentsByInsuranceById(req.params.id);
    if (paymentsByInsuranceList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        paymentsByInsuranceList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in paymentsByInsuranceController - getPaymentsByInsuranceById", error);
    logger.error("Error  paymentsByInsuranceController - getPaymentsByInsuranceById:", error);
    res.status(500).json({ message: "Failed to get item by id" });
  }
};




module.exports = {
  uploadFile,
  getAllPaymentsByInsurance,
  getPaymentsByInsuranceById,
};
