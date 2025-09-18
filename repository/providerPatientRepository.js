const { where } = require("sequelize");
const logger = require("../config/loggerApi.js");
const { db, sequelize } = require("../models/index.js");

const providerPatientModel = db.providerPatientDetailedViews;

const createProviderPatient = async (providerPatientInfo) => {
  try {
    const authDetails = await providerPatientModel.create(providerPatientInfo);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in providerPatientRepository - createProviderPatient",
      error
    );
  }
};

const bulkCreateProviderPatient = async (providerPatientInfo) => {
  try {
    const authDetails = await providerPatientModel.bulkCreate(
      providerPatientInfo
    );
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in providerPatientRepository - bulkCreateProviderPatient",
      error
    );
  }
};

const getAllProviderPatient = async () => {
  try {
    const authDetails = await providerPatientModel.findAll();
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in providerPatientRepository - getAllProviderPatient",
      error
    );
  }
};

const getProviderPatientById = async (id) => {
  try {
    const authDetails = await providerPatientModel.findByPk(id);
    return authDetails;
  } catch (error) {
    logger.error(
      "Error occured in providerPatientRepository - getProviderPatientById",
      error
    );
  }
};

const getDashboardCount = async () => {
  try {
    const row = await sequelize.query(
      `
    SELECT
      COUNT(*) AS totalRecords,
      ROUND(COALESCE(SUM(total_fee), 0), 2) AS totalCharges,
      ROUND(COALESCE(SUM(payment), 0), 2)  AS totalPayments,
      ROUND(COALESCE(SUM(pat_balance), 0), 2) AS patientBalance,
      ROUND(COALESCE(SUM(ins_balance), 0), 2) AS insuranceBalance
    FROM provider_patient_detailed_views;
    `,
      { type: sequelize.QueryTypes.SELECT }
    );
    return row;
  } catch (error) {
    logger.error(
      "Error occured in providerPatientRepository - getDashboardCount",
      error
    );
  }
};

const getProviderPatientByAnna = async () => {
  try {
    const authDetails = await providerPatientModel.findAll({
      where:{responsible_provider:"Sirota, Anna"}})
    return authDetails;
}
catch (error) {
    logger.error(
      "Error occured in providerPatientRepository - getProviderPatientByAnna",
      error
    );
  }
};

const getProviderPatientSummaryByAnna = async () => {
try {
    const row = await sequelize.query(
      `
    SELECT
      COUNT(*) AS totalRecords,
      ROUND(COALESCE(SUM(total_fee), 0), 2) AS totalCharges,
      ROUND(COALESCE(SUM(payment), 0), 2)  AS totalPayments,
      ROUND(COALESCE(SUM(pat_balance), 0), 2) AS patientBalance,
      ROUND(COALESCE(SUM(ins_balance), 0), 2) AS insuranceBalance
    FROM provider_patient_detailed_views WHERE responsible_provider = 'Sirota, Anna';
    `,
      { type: sequelize.QueryTypes.SELECT }
    );
    return row;
  } catch (error) {
    logger.error(
      "Error occured in providerPatientRepository - getDashboardCount",
      error
    );
  }
};

module.exports = {
  createProviderPatient,
  bulkCreateProviderPatient,
  getAllProviderPatient,
  getProviderPatientById,
  getDashboardCount,
  getProviderPatientByAnna,
  getProviderPatientSummaryByAnna,
};
