const logger = require("../config/loggerApi.js");
const { db, sequelize } = require("../models/index.js");

const paymentsByApptModel = db.paymentsByAppointmentType;


const createPaymentsByAppt = async (paymentsByApptInfo) => {
  try {
    const authDetails = await paymentsByApptModel.create(paymentsByApptInfo);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByApptRepository - createPaymentsByAppt",
      error
    );
  }
};

const bulkCreatePaymentsByAppt = async (paymentsByApptInfo) => {
  try {
    const authDetails = await paymentsByApptModel.bulkCreate(paymentsByApptInfo);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByApptRepository - bulkCreatePaymentsByAppt",
      error
    );
  }
};

const getAllPaymentsByAppt = async () => {
  try {
    const authDetails = await paymentsByApptModel.findAll();
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByApptRepository - getAllPaymentsByAppt",
      error
    );
  }
};

const getPaymentsByApptById = async (id) => {
  try {
    const authDetails = await paymentsByApptModel.findByPk(id);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in paymentsByApptRepository - getPaymentsByApptById",
      error
    );
  }
};

module.exports = {
  createPaymentsByAppt,
  bulkCreatePaymentsByAppt,
  getAllPaymentsByAppt,
  getPaymentsByApptById,
};