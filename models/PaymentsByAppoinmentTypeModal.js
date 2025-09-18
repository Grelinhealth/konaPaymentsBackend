// models/payments_by_appoinment_type.js
module.exports = (sequelize, DataTypes) => {
  const PaymentsByAppoinmentType = sequelize.define(
    "payments_by_appoinment_type",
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
      },

      responsible_provider: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },

      appt_type: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },

      appt_month: {
        type: DataTypes.STRING(200),
        allowNull: false, // e.g., "Jan 2025" or "January"
      },

      quarter: {
        type: DataTypes.STRING(200), // e.g., "2025Q1"
        allowNull: false,
      },

      appt_year: {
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
      tableName: "payments_by_appoinment_type",
      freezeTableName: true,
      timestamps: true, // have Sequelize write timestamps
      createdAt: "created_date", // map names
      updatedAt: "modified_date",
    }
  );

  return PaymentsByAppoinmentType;
};
