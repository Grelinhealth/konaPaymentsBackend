const logger = require("../config/loggerApi.js");
const { db, sequelize } = require("../models/index.js");

const paymentsByCptModel = db.paymentsByCpt;


const createPaymentsByCpt = async (paymentsByCptInfo) => {
  try {
    const authDetails = await paymentsByCptModel.create(paymentsByCptInfo);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByCptRepository - createPaymentsByCpt",
      error
    );
  }
};

const bulkCreatePaymentsByCpt = async (paymentsByCptInfo) => {
  try {
    const authDetails = await paymentsByCptModel.bulkCreate(paymentsByCptInfo);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByCptRepository - bulkCreatePaymentsByCpt",
      error
    );
  }
};

const getAllPaymentsByCpt = async () => {
  try {
    const authDetails = await paymentsByCptModel.findAll();
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByCptRepository - getAllPaymentsByCpt",
      error
    );
  }
};

const getPaymentsByCptById = async (id) => {
  try {
    const authDetails = await paymentsByCptModel.findByPk(id);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByCptRepository - getPaymentsByCptById",
      error
    );
  }
};

module.exports = {
  createPaymentsByCpt,
  bulkCreatePaymentsByCpt,
  getAllPaymentsByCpt,
  getPaymentsByCptById,
};