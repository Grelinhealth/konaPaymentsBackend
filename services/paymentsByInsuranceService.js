const logger = require("../config/loggerApi.js");
const mappers = require("../mappers.js");
const paymentsByInsuranceRepository = require("../repository/paymentsByInsuranceRepository.js");

const uploadFile = async (arr, decoded) => {
  try {
    logger.info("Enter into paymentsByInsuranceService - uploadFile");
    let records = await mappers.mapClaimDetails(arr, decoded);
    let result = await paymentsByInsuranceRepository.bulkCreatePaymentsByInsurance(records);    
    return result;
  } catch (error) {
    console.error("Error extracting text:", error);
    logger.error("Error  paymentsByInsuranceService - uploadFile:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllPaymentsByInsurance = async () => {
  try {
    logger.info("Enter in paymentsByInsuranceService - getAllPaymentsByInsurance");
    const paymentsByInsuranceList =
      await paymentsByInsuranceRepository.getAllPaymentsByInsurance();
    return paymentsByInsuranceList;
  } catch (error) {
    logger.error(
      "Error in paymentsByInsuranceService - getAllPaymentsByInsurance:",
      error.message
    );
    res.status(500).json({ message: "Failed to get all items" });
  }
};


const getPaymentsByInsuranceById = async (id) => {
  try {
    logger.info("Enter in paymentsByInsuranceService - getPaymentsByInsuranceById");
    const paymentsByInsuranceList =
      await paymentsByInsuranceRepository.getPaymentsByInsuranceById(id);
    return paymentsByInsuranceList;
  }
  catch (error) {
    logger.error(
      "Error in paymentsByInsuranceService - getPaymentsByInsuranceById:",
      error.message
    );
    res.status(500).json({ message: "Failed to get item by id" });
  }
};

module.exports = {
  uploadFile,  
  getAllPaymentsByInsurance,
  getPaymentsByInsuranceById
};