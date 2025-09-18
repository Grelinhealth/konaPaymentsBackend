const logger = require("../config/loggerApi.js");
const mappers = require("../mappers.js");
const providerPatientRepository = require("../repository/providerPatientRepository.js");

const uploadFile = async (arr, decoded) => {
  try {
    logger.info("Enter into providerPatientService - uploadFile");
    let records = await mappers.mapClaimDetails(arr, decoded);
    let result = await providerPatientRepository.bulkCreateProviderPatient(
      records
    );
    return result;
  } catch (error) {
    console.error("Error extracting text:", error);
    logger.error("Error  providerPatientService - uploadFile:", error);
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getAllProviderPatient = async () => {
  try {
    logger.info("Enter in providerPatientService - getAllProviderPatient");
    const providerPatientList =
      await providerPatientRepository.getAllProviderPatient();
    return providerPatientList;
  } catch (error) {
    logger.error(
      "Error in providerPatientService - getAllProviderPatient:",
      error.message
    );
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getProviderPatientById = async (id) => {
  try {
    logger.info("Enter in providerPatientService - getProviderPatientById");
    const providerPatientList =
      await providerPatientRepository.getProviderPatientById(id);
    return providerPatientList;
  } catch (error) {
    logger.error(
      "Error in providerPatientService - getProviderPatientById:",
      error.message
    );
    res.status(500).json({ message: "Failed to get item by id" });
  }
};

const getDashboardCount = async () => {
  try {
    logger.info("Enter in providerPatientService - getDashboardCount");
    const providerPatientList =
      await providerPatientRepository.getDashboardCount();
    return providerPatientList;
  } catch (error) {
    logger.error(
      "Error in providerPatientService - getDashboardCount:",
      error.message
    );
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getProviderPatientByAnna = async () => {
  try {
    logger.info("Enter in providerPatientService - getProviderPatientByAnna");
    const providerPatientList =
      await providerPatientRepository.getProviderPatientByAnna();
    return providerPatientList;
  } catch (error) {
    logger.error(
      "Error in providerPatientService - getProviderPatientByAnna:",
      error.message
    );
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getProviderPatientSummaryByAnna = async () => {
  try {
    logger.info("Enter in providerPatientService - getProviderPatientSummaryByAnna");
    const providerPatientList =
      await providerPatientRepository.getProviderPatientSummaryByAnna();
    return providerPatientList;
  } catch (error) {
    logger.error(
      "Error in providerPatientService - getProviderPatientSummaryByAnna:",
      error.message
    );
    res.status(500).json({ message: "Failed to get all items" });
  }
};


module.exports = {  
  uploadFile,
  getAllProviderPatient,
  getProviderPatientById,
  getDashboardCount,
  getProviderPatientByAnna,
  getProviderPatientSummaryByAnna
};