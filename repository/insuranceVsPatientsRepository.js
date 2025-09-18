const logger = require("../config/loggerApi.js");
const { db, sequelize } = require("../models/index.js");

const insuranceVsPatientModel = db.insuranceVsPatient;

const createInsuranceVsPatient = async (insuranceVsPatientInfo) => {
  try {
    const authDetails = await insuranceVsPatientModel.create(
      insuranceVsPatientInfo
    );
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in insuranceVsPatientRepository - createInsuranceVsPatient",
      error
    );
  }
};

const bulkCreateInsuranceVsPatient = async (insuranceVsPatientInfo) => {
  try {
    const authDetails = await insuranceVsPatientModel.bulkCreate(
      insuranceVsPatientInfo
    );
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in insuranceVsPatientRepository - bulkCreateInsuranceVsPatient",
      error
    );
  }
};

const getAllInsuranceVsPatient = async () => {
  try {
    const authDetails = await insuranceVsPatientModel.findAll();
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in insuranceVsPatientRepository - getAllInsuranceVsPatient",
      error
    );
  }
};

const getInsuranceVsPatientById = async (id) => {
  try {
    const authDetails = await insuranceVsPatientModel.findByPk(id);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in insuranceVsPatientRepository - getInsuranceVsPatientById",
      error
    );
  }
};

const getDashboardCount = async () => {
  try {
    const result = await sequelize.query(
      `
      SELECT
        COUNT(*) AS totalRecords,
        SUM(CASE WHEN payer_type = 'Insurance' THEN 1 ELSE 0 END) AS insuranceRecords,
        SUM(CASE WHEN payer_type = 'Patient'   THEN 1 ELSE 0 END) AS patientRecords,

        ROUND(COALESCE(SUM(payment), 0), 2) AS totalPayments,
        ROUND(COALESCE(SUM(CASE WHEN payer_type = 'Insurance' THEN payment END), 0), 2) AS insurancePayments,
        ROUND(COALESCE(SUM(CASE WHEN payer_type = 'Patient'   THEN payment END), 0), 2) AS patientPayments
      FROM insurance_vs_patient;
      `,
      { type: sequelize.QueryTypes.SELECT }
    );

    return result;
  } catch (error) {
    logger.error(
      "Error occured in elligibilityRepository - getDashboardCount",
      error
    );
  }
};

module.exports = {
  createInsuranceVsPatient,
  bulkCreateInsuranceVsPatient,
  getAllInsuranceVsPatient,
  getInsuranceVsPatientById,
  getDashboardCount
};
