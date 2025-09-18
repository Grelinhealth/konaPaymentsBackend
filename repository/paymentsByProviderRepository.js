const logger = require("../config/loggerApi.js");
const { db, sequelize } = require("../models/index.js");

const paymentsByProviderModel = db.paymentsByProvider;


const createPaymentsByProvider = async (paymentsByProviderInfo) => {
  try {
    const authDetails = await paymentsByProviderModel.create(paymentsByProviderInfo);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByProviderRepository - createPaymentsByProvider",
      error
    );
  }
};

const bulkCreatePaymentsByProvider = async (paymentsByProviderInfo) => {
  try {
    const authDetails = await paymentsByProviderModel.bulkCreate(paymentsByProviderInfo);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByProviderRepository - bulkCreatePaymentsByProvider",
      error
    );
  }
};

const getAllPaymentsByProvider = async () => {
  try {
    const authDetails = await paymentsByProviderModel.findAll();
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByProviderRepository - getAllPaymentsByProvider",
      error
    );
  }
};

const getPaymentsByProviderById = async (id) => {
  try {
    const authDetails = await paymentsByProviderModel.findByPk(id);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByProviderRepository - getPaymentsByProviderById",
      error
    );
  }
};

module.exports = {
  createPaymentsByProvider,
  bulkCreatePaymentsByProvider,
  getAllPaymentsByProvider,
  getPaymentsByProviderById,
};