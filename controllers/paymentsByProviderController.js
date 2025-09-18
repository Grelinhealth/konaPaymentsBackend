const logger = require("../config/loggerApi.js");
const {extractData } = require("./uploadFileController.js");
const jwtDecodeService = require("../services/jwtDecodeService.js");
const paymentsByProviderService = require("../services/paymentsByProviderService.js");

const uploadFile = async (req, res) => {
  try {
    logger.info("Enter in paymentsByProviderController - uploadFile");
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
    const result = await paymentsByProviderService.uploadFile(extract, decodeValue, res);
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
    logger.error("Error  paymentsByProviderController - uploadFile:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllPaymentsByProvider = async (req, res) => {
  try {
    logger.info("Enter in paymentsByProviderController - getAllPaymentsByProvider");
    const paymentsByProviderList = await paymentsByProviderService.getAllPaymentsByProvider();
    if (paymentsByProviderList) {
      return res.status(200).json({
        message: "Items retrieved successfully",
        paymentsByProviderList,
      });
    } else {
      return res.status(400).json({
        message: "Items not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in paymentsByProviderController - getAllPaymentsByProvider", error);
    logger.error("Error  paymentsByProviderController - getAllPaymentsByProvider:", error);
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getPaymentsByProviderById = async (req, res) => {
  try {
    logger.info("Enter in paymentsByProviderController - getPaymentsByProviderById");
    const paymentsByProviderList = await paymentsByProviderService.getPaymentsByProviderById(req.params.id);
    if (paymentsByProviderList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        paymentsByProviderList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in paymentsByProviderController - getPaymentsByProviderById", error);
    logger.error("Error  paymentsByProviderController - getPaymentsByProviderById:", error);
    res.status(500).json({ message: "Failed to get item by id" });
  }
};




module.exports = {
  uploadFile,
  getAllPaymentsByProvider,
  getPaymentsByProviderById,
};
