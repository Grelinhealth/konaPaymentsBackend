const logger = require("../config/loggerApi.js");
const mappers = require("../mappers.js");
const paymentsByProviderRepository = require("../repository/paymentsByProviderRepository.js");

const uploadFile = async (arr, decoded) => {
  try {    
    logger.info("Enter into paymentsByProviderService - uploadFile");
    let records = await mappers.mapClaimDetails(arr, decoded);
    let result = await paymentsByProviderRepository.bulkCreatePaymentsByProvider(records);
    return result;
  }catch (error) {
    console.error("Error extracting text:", error);
    logger.error("Error  paymentsByProviderService - uploadFile:", error);
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getAllPaymentsByProvider = async () => {  
  try {    
    logger.info("Enter in paymentsByProviderService - getAllPaymentsByProvider");
    const paymentsByProviderList =
      await paymentsByProviderRepository.getAllPaymentsByProvider();
    return paymentsByProviderList;
  } catch (error) {
    logger.error(
      "Error in paymentsByProviderService - getAllPaymentsByProvider:",
      error.message
    );
    res.status(500).json({ message: "Failed to get all items" });
  }
};

const getPaymentsByProviderById = async (id) => { 
  try {
    logger.info("Enter in paymentsByProviderService - getPaymentsByProviderById");
    const paymentsByProviderList =
      await paymentsByProviderRepository.getPaymentsByProviderById(id);
    return paymentsByProviderList;
  } catch (error) { 
    logger.error(
      "Error in paymentsByProviderService - getPaymentsByProviderById:",
      error.message
    );    
    res.status(500).json({ message: "Failed to get item by id" });
  }
};

module.exports = {  
  uploadFile,  
  getAllPaymentsByProvider,
  getPaymentsByProviderById
};
