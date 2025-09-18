const logger = require("../config/loggerApi.js");
const { db, sequelize } = require("../models/index.js");

const paymentsByInsuranceModel = db.paymentsByInsurance;


const createPaymentsByInsurance = async (paymentsByInsuranceInfo) => {
  try {
    const authDetails = await paymentsByInsuranceModel.create(paymentsByInsuranceInfo);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByInsuranceRepository - createPaymentsByInsurance",
      error
    );
  }
};

const bulkCreatePaymentsByInsurance = async (paymentsByInsuranceInfo) => {
  try {
    const authDetails = await paymentsByInsuranceModel.bulkCreate(paymentsByInsuranceInfo);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByInsuranceRepository - bulkCreatePaymentsByInsurance",
      error
    );
  }
};

const getAllPaymentsByInsurance = async () => {
  try {
    const authDetails = await paymentsByInsuranceModel.findAll();
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByInsuranceRepository - getAllPaymentsByInsurance",
      error
    );
  }
};

const getPaymentsByInsuranceById = async (id) => {
  try {
    const authDetails = await paymentsByInsuranceModel.findByPk(id);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByInsuranceRepository - getPaymentsByInsuranceById",
      error
    );
  }
};

module.exports = {
  createPaymentsByInsurance,
  bulkCreatePaymentsByInsurance,
  getAllPaymentsByInsurance,
  getPaymentsByInsuranceById,
};