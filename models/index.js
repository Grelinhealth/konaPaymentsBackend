/**
 * Establishes the connection between our mysql database and sequelize.
 * Synchronises the database with our model by invoking the necessary model.
 * Establishes the Associations among tables.
 */

const dbConfig = require("../config/config.js");
const logger = require("../config/loggerApi.js");

const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  operatorsAliases: 0,
  logging: process.env.NODE_ENV === "production" ? false : console.log,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // Set to true in production with proper CA
    },
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle,
  },
});

sequelize
  .authenticate()
  .then(() => {
    // console.log("connected to database..");
    logger.info("Data base connection sucessfull");
  })
  .catch((err) => {
    // console.log("Error" + err);
    logger.error("Data base connection error:", err);
  });

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.providerPatientDetailedViews =
  require("./ProviderPatientDetailedViewsModal.js")(sequelize, DataTypes);
db.insuranceVsPatient = require("./InsuranceVsPatientModal.js")(
  sequelize,
  DataTypes
);
db.paymentsByAppointmentType = require("./PaymentsByAppoinmentTypeModal.js")(
  sequelize,
  DataTypes
);
db.paymentsByCpt = require("./PaymentsByCptModal.js")(sequelize, DataTypes);
db.paymentsByInsurance = require("./PaymentsByInsuranceModal.js")(
  sequelize,
  DataTypes
);
db.paymentsByProvider = require("./PaymentsByProviderModal.js")(
  sequelize,
  DataTypes
);

db.sequelize
  .sync()
  // .sync({ force: true })
  // .sync({ alter: true })
  .then(() => {
    // console.log("yes re-sync done!");
    logger.info("re-sync done Sucessfully.");
  })
  .catch((err) => {
    logger.error("re-sync:", err);
  });

module.exports = { db, sequelize };
