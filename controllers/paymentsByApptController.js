const logger = require("../config/loggerApi.js");
const {extractData } = require("./uploadFileController.js");
const jwtDecodeService = require("../services/jwtDecodeService.js");
const paymentsByApptService = require("../services/paymentsByApptService.js");

const uploadFile = async (req, res) => {
  try {
    logger.info("Enter in paymentsByApptController - uploadFile");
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
    const result = await paymentsByApptService.uploadFile(extract, decodeValue, res);
    if (result) {
      return res.status(200).json({
        message: "File processed successfully",
        extractedText: result,
      });
    } else {
      return res.status(400).json({
        message: "File not processed successfully",
      });
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    logger.error("Error  paymentsByApptController - uploadFile:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllPaymentsByAppt = async (req, res) => {
  try {
    logger.info("Enter in paymentsByApptController - getAllPaymentsByAppt");
    const paymentsByApptList = await paymentsByApptService.getAllPaymentsByAppt();
    if (paymentsByApptList) {
      return res.status(200).json({
        message: "Items retrieved successfully",
        paymentsByApptList,
      });
    } else {
      return res.status(400).json({
        message: "Items not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in paymentsByApptController - getAllPaymentsByAppt", error);
    logger.error("Error  paymentsByApptController - getAllPaymentsByAppt:", error);
    res.status(500).json({ message: "Failed to get all items" });
  }
};  

const getPaymentsByApptById = async (req, res) => {  
  try {
    logger.info("Enter in paymentsByApptController - getPaymentsByApptById");
    const paymentsByApptList = await paymentsByApptService.getPaymentsByApptById(req.params.id);
    if (paymentsByApptList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        paymentsByApptList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in paymentsByApptController - getPaymentsByApptById", error);
    logger.error("Error  paymentsByApptController - getPaymentsByApptById:", error);
    res.status(500).json({ message: "Failed to get item by id" });
  }
};




module.exports = {
  uploadFile,
  getAllPaymentsByAppt,
  getPaymentsByApptById,
};
