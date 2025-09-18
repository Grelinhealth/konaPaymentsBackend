const logger = require("../config/loggerApi.js");
const {extractData } = require("../controllers/uploadFileController.js");
const jwtDecodeService = require("../services/jwtDecodeService.js");
const insuranceVsPatientService = require("../services/insuranceVsPatientService.js");

const uploadFile = async (req, res) => {
  try {
    logger.info("Enter in insuranceVsPatientController - uploadFile");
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
    const result = await insuranceVsPatientService.uploadFile(extract, decodeValue, res);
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
    logger.error("Error  insuranceVsPatientController - uploadFile:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllInsuranceVsPatient = async (req, res) => {
  try {
    logger.info("Enter in insuranceVsPatientController - getAllInsuranceVsPatient");
    const insuranceVsPatientList = await insuranceVsPatientService.getAllInsuranceVsPatient();
    if (insuranceVsPatientList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        insuranceVsPatientList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in insuranceVsPatientController - getAllInsuranceVsPatient", error);
    logger.error("Error  insuranceVsPatientController - getAllInsuranceVsPatient:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getInsuranceVsPatientById = async (req, res) => {
  try {
    logger.info("Enter in insuranceVsPatientController - getInsuranceVsPatientById");
    const insuranceVsPatientList = await insuranceVsPatientService.getInsuranceVsPatientById(req.params.id);
    if (insuranceVsPatientList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        insuranceVsPatientList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in insuranceVsPatientController - getInsuranceVsPatientById", error);
    logger.error("Error  insuranceVsPatientController - getInsuranceVsPatientById:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getDashboardCount = async (req, res) => {
  try {
    logger.info("Enter in insuranceVsPatientController - getDashboardCount");
    const insuranceVsPatientList = await insuranceVsPatientService.dashboardCount();
    if (insuranceVsPatientList) {
      return res.status(200).json({
        message: "Claims retrieved successfully",
        insuranceVsPatientList,
      });
    } else {
      return res.status(400).json({
        message: "Claims not retrieved successfully",
      });
    }
  } catch (error) {
    console.error("Error occures in insuranceVsPatientController - getDashboardCount", error);
    logger.error("Error  insuranceVsPatientController - getDashboardCount:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};



module.exports = {
  uploadFile,
  getAllInsuranceVsPatient,
  getInsuranceVsPatientById,
  getDashboardCount
};
