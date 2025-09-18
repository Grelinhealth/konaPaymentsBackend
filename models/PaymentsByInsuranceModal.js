// models/Payments_by_insurance.js
module.exports = (sequelize, DataTypes) => {
  const PaymentsByInsurance = sequelize.define(
    "Payments_by_insurance",
    {
      id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      payer_name: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      responsible_provider: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      insurance_month: {
        type: DataTypes.STRING(200), // e.g., "Jan 2025" or "January"
        allowNull: false,
      },
      quarter: {
        type: DataTypes.STRING(200), // e.g., "2025Q1"
        allowNull: false,
      },
      insurance_year: {
        type: DataTypes.SMALLINT,
        allowNull: false,
      },
      payment: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.0,
      },
      ytd_payment: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0.0,
      },
      created_by: {
        type: DataTypes.STRING(150),
        allowNull: false,
        defaultValue: "Admin",
      },
      modified_by: {
        type: DataTypes.STRING(150),
        allowNull: false,
        defaultValue: "Admin",
      },
    },
    {
      tableName: "Payments_by_insurance", // keep exact casing from DDL
      freezeTableName: true,
      timestamps: true,
      createdAt: "created_date",
      updatedAt: "modified_date",
    }
  );

  return PaymentsByInsurance;
};
