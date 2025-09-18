// models/insurance_vs_patient.js
module.exports = (sequelize, DataTypes) => {
  const InsuranceVsPatient = sequelize.define(
    "insurance_vs_patient",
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
      payer_type: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      payer_name: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      provider: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      patient_first_name: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      patient_last_name: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      month: {
        type: DataTypes.STRING(200), // e.g., "Jan 2025" or "January"
        allowNull: false,
      },
      quarter: {
        type: DataTypes.STRING(200), // e.g., "2025Q1"
        allowNull: false,
      },
      year: {
        type: DataTypes.SMALLINT, // matches SMALLINT in MySQL DDL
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
      tableName: "insurance_vs_patient",
      freezeTableName: true,
      timestamps: true,
      createdAt: "created_date",
      updatedAt: "modified_date",
    }
  );

  return InsuranceVsPatient;
};
