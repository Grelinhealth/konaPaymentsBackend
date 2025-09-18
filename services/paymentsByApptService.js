const logger = require("../config/loggerApi.js");
const mappers = require("../mappers.js");
const paymentsByApptRepository = require("../repository/paymentsByApptRepository.js");

const uploadFile = async (arr, decoded, res) => {
  try {
    logger.info("Enter into claimsService - uploadFile");
    let records = await mappers.mapClaimDetails(arr, decoded);
    let result = await paymentsByApptRepository.bulkCreateAuthDetails(records);
    return result;
  } catch (error) {
    console.error("Error extracting text:", error);
    logger.error("Error  paymentsByApptService - uploadFile:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllPaymentsByAppt = async () => {
  try {
    logger.info("Enter in paymentsByApptService - getAllPaymentsByAppt");
    const paymentsByApptList =
      await paymentsByApptRepository.getAllPaymentsByAppt();
    return paymentsByApptList;
  } catch (error) {
    logger.error(
      "Error in paymentsByApptService - getAllPaymentsByAppt:",
      error.message
    );
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getPaymentsByApptById = async (id) => {
  try {
    logger.info("Enter in paymentsByApptService - getPaymentsByApptById");
    const paymentsByApptList =
      await paymentsByApptRepository.getPaymentsByApptById(id);
    return paymentsByApptList;
  } catch (error) {
    logger.error(
      "Error in paymentsByApptService - getPaymentsByApptById:",
      error.message
    );
    res.status(500).json({ message: "Failed to get item by id" });
  }
};

module.exports = {
  uploadFile,
  getAllPaymentsByAppt,
  getPaymentsByApptById,
};
