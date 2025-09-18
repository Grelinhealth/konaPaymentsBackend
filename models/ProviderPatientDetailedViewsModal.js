// models/provider_patient_detailed_views.js
module.exports = (sequelize, DataTypes) => {
  const ProviderPatientDetailedViews = sequelize.define(
    "provider_patient_detailed_views",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },

      ticket: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },

      appt_type: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },

      patient_id: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },

      // DATE of service
      dos: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        // expect 'YYYY-MM-DD' (use STR_TO_DATE on import if needed)
      },

      responsible_provider: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },

      resource: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },

      supervising: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },

      cpt_code: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      units: {
        type: DataTypes.SMALLINT,
        allowNull: false,
      },

      total_fee: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.0,
      },

      payer_name: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },

      payer_type: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },

      payment: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.0,
      },

      adjustment: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0.0,
      },

      pat_balance: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0.0,
      },

      ins_balance: {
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
      tableName: "provider_patient_detailed_views",
      freezeTableName: true,
      timestamps: true, // enables automatic writes
      createdAt: "created_date", // map to your column
      updatedAt: "modified_date", // map to your column
      underscored: false,
    }
  );

  return ProviderPatientDetailedViews;
};
