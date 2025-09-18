const logger = require("../config/loggerApi.js");
const mappers = require("../mappers.js");
const paymentsByCptRepository = require("../repository/paymenysByCptRepository.js");

const uploadFile = async (arr, decoded) => {
  try {
    logger.info("Enter into paymentsByCptService - uploadFile");
    let records = await mappers.mapClaimDetails(arr, decoded);
    let result = await paymentsByCptRepository.bulkCreatePaymentsByCpt(records);
    return result;
  } catch (error) {
    console.error("Error extracting text:", error);
    logger.error("Error  paymentsByCptService - uploadFile:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllPaymentsByCpt = async () => {
  try {
    logger.info("Enter in paymentsByCptService - getAllPaymentsByCpt");
    const paymentsByCptList =
      await paymentsByCptRepository.getAllPaymentsByCpt();
    return paymentsByCptList;
  } catch (error) {
    logger.error(
      "Error in paymentsByCptService - getAllPaymentsByCpt:",
      error.message
    );
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getPaymentsByCptById = async (id) => {
  try {
    logger.info("Enter in paymentsByCptService - getPaymentsByCptById");
    const paymentsByCptList =
      await paymentsByCptRepository.getPaymentsByCptById(id);
    return paymentsByCptList;
  } catch (error) { 
    logger.error(
      "Error in paymentsByCptService - getPaymentsByCptById:",
      error.message
    );    
    res.status(500).json({ message: "Failed to get item by id" });  
  }
};

module.exports = {
  uploadFile,
  getAllPaymentsByCpt,  
  getPaymentsByCptById,
};