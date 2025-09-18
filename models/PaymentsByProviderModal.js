// models/Payments_by_provider.js
module.exports = (sequelize, DataTypes) => {
  const PaymentsByProvider = sequelize.define(
    "Payments_by_provider",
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
      responsible_provider: {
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
      tableName: "Payments_by_provider", // keep exact casing from DDL
      freezeTableName: true,
      timestamps: true,
      createdAt: "created_date",
      updatedAt: "modified_date",
    }
  );

  return PaymentsByProvider;
};
