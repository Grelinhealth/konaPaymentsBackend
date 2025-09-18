const logger = require("../config/loggerApi.js");
const {extractData } = require("./uploadFileController.js");
const jwtDecodeService = require("../services/jwtDecodeService.js");
const providerPatientService = require("../services/providerPatientService.js");


const uploadFile = async (req, res) => {
  try {
    logger.info("Enter in providerPatientController - uploadFile");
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
    const result = await providerPatientService.uploadFile(extract, decodeValue, res);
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
    logger.error("Error  providerPatientController - uploadFile:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllProviderPatient = async (req, res) => {
  try {
    logger.info("Enter in providerPatientController - getAllProviderPatient");
    const providerPatientList = await providerPatientService.getAllProviderPatient();
    if (providerPatientList) {
      return res.status(200).json({
        message: "Items retrieved successfully",
        providerPatientList,
      });
    } else {
      return res.status(400).json({
        message: "Items not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in providerPatientController - getAllProviderPatient", error);
    logger.error("Error  providerPatientController - getAllProviderPatient:", error);
    res.status(500).json({ message: "Failed to get all items" });
  }
};  

const getProviderPatientById = async (req, res) => {
  try {
    logger.info("Enter in providerPatientController - getProviderPatientById");
    const providerPatientList = await providerPatientService.getProviderPatientById(req.params.id);
    if (providerPatientList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        providerPatientList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in providerPatientController - getProviderPatientById", error);
    logger.error("Error  providerPatientController - getProviderPatientById:", error);
    res.status(500).json({ message: "Failed to get item by id" });
  }
};

const getDashboardCount = async (req, res) => {
  try {
    logger.info("Enter in providerPatientController - getDashboardCount");
    const providerPatientList = await providerPatientService.getDashboardCount();
    if (providerPatientList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        providerPatientList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in providerPatientController - getDashboardCount", error);
    logger.error("Error  providerPatientController - getDashboardCount:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getProviderPatientByAnna = async (req, res) => {
  try {
    logger.info("Enter in providerPatientController - getProviderPatientByAnna");
    const providerPatientList = await providerPatientService.getProviderPatientByAnna();
    if (providerPatientList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        providerPatientList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in providerPatientController - getProviderPatientByAnna", error);
    logger.error("Error  providerPatientController - getProviderPatientByAnna:", error);
    res.status(500).json({ message: "Failed to get item by id" });
  }
};

const getProviderPatientSummaryByAnna = async (req, res) => {
  try {
    logger.info("Enter in providerPatientController - getProviderPatientSummaryByAnna");
    const providerPatientList = await providerPatientService.getProviderPatientSummaryByAnna();
    if (providerPatientList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        providerPatientList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in providerPatientController - getProviderPatientSummaryByAnna", error);
    logger.error("Error  providerPatientController - getProviderPatientSummaryByAnna:", error);
    res.status(500).json({ message: "Failed to get item by id" });
  }
};



module.exports = {
  uploadFile,
  getAllProviderPatient,
  getProviderPatientById,
  getDashboardCount,
  getProviderPatientByAnna,
  getProviderPatientSummaryByAnna,

};
