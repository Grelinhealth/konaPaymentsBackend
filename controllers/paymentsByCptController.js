const logger = require("../config/loggerApi.js");
const {extractData } = require("./uploadFileController.js");
const jwtDecodeService = require("../services/jwtDecodeService.js");
const paymentsByCptService = require("../services/paymentsByCptService.js");

const uploadFile = async (req, res) => {
  try {
    logger.info("Enter in paymentsByCptController - uploadFile");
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
    const result = await paymentsByCptService.uploadFile(extract, decodeValue, res);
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
    logger.error("Error  paymentsByCptController - uploadFile:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllPaymentsByCpt = async (req, res) => {
  try {
    logger.info("Enter in paymentsByCptController - getAllPaymentsByCpt");
    const paymentsByCptList = await paymentsByCptService.getAllPaymentsByCpt();
    if (paymentsByCptList) {
      return res.status(200).json({
        message: "Items retrieved successfully",
        paymentsByCptList,
      });
    } else {
      return res.status(400).json({
        message: "Items not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in paymentsByCptController - getAllPaymentsByCpt", error);
    logger.error("Error  paymentsByCptController - getAllPaymentsByCpt:", error);
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getPaymentsByCptById = async (req, res) => {
  try {
    logger.info("Enter in paymentsByCptController - getPaymentsByCptById");
    const paymentsByCptList = await paymentsByCptService.getPaymentsByCptById(req.params.id);
    if (paymentsByCptList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        paymentsByCptList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in paymentsByCptController - getPaymentsByCptById", error);
    logger.error("Error  paymentsByCptController - getPaymentsByCptById:", error);
    res.status(500).json({ message: "Failed to get item by id" });
  }
};




module.exports = {
  uploadFile,
  getAllPaymentsByCpt,
  getPaymentsByCptById,
};
