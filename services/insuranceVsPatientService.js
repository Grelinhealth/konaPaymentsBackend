const logger = require("../config/loggerApi.js");
const mappers = require("../mappers.js");
const insuranceVsPatientRepository = require("../repository/insuranceVsPatientsRepository.js");

const uploadFile = async (arr, decoded, res) => {
  try {
    logger.info("Enter into claimsService - uploadFile");
    let records = await mappers.mapClaimDetails(arr, decoded);
    let result = await insuranceVsPatientRepository.bulkCreateAuthDetails(
      records
    );
    if (result) {
      checkAuth(result[0].file_id);
      return "";
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllInsuranceVsPatient = async () => {
  try {
    logger.info(
      "Enter in insuranceVsPatientService - getAllInsuranceVsPatient"
    );
    const insuranceVsPatientList =
      await insuranceVsPatientRepository.getAllInsuranceVsPatient();
    return insuranceVsPatientList;
  } catch (error) {
    console.error(
      "Error in insuranceVsPatientService - getAllInsuranceVsPatient:",
      error.message
    );
  }
};

const getInsuranceVsPatientById = async (id) => {
  try {
    logger.info(
      "Enter in insuranceVsPatientService - getInsuranceVsPatientById"
    );
    const insuranceVsPatientList =
      await insuranceVsPatientRepository.getInsuranceVsPatientById(id);
    return insuranceVsPatientList;
  } catch (error) {
    console.error(
      "Error in insuranceVsPatientService - getInsuranceVsPatientById:",
      error.message
    );
  }
};

const dashboardCount = async () => {
  try {
    logger.info(
      "Enter in insuranceVsPatientService - getDashboardCount"
    );
    const insuranceVsPatientList =
      await insuranceVsPatientRepository.getDashboardCount();
    return insuranceVsPatientList;
  } catch (error) {
    console.error(
      "Error in insuranceVsPatientService - getDashboardCount:",
      error.message
    );
  }
};

module.exports = {
  uploadFile,
  getAllInsuranceVsPatient,
  getInsuranceVsPatientById,
  dashboardCount
};
