module.exports = (sequelize, DataTypes) => {
  const claim = sequelize.define('claim', {
    id: {
      type: DataTypes.BIGINT, // or DataTypes.INTEGER if you're using INT
      defaultValue: DataTypes.BIGINT, // remove if using INT
      primaryKey: true,
    },
    patient_id: {
      type: DataTypes.BIGINT,
    },
    doctor_id: {
      type: DataTypes.BIGINT,
    },
    appointmentId: {
      type: DataTypes.BIGINT,
    },
    claim_number: {
      type: DataTypes.STRING(50),
    },
    claim_date: {
      type: DataTypes.DATE,
    },
    diagnosis_code: {
      type: DataTypes.STRING(50),
    },
    treatment_code: {
      type: DataTypes.STRING(50),
    },
    insurance_provider: {
      type: DataTypes.STRING(100),
    },
    policy_number: {
      type: DataTypes.STRING(50),
    },
    amount_claimed: {
      type: DataTypes.DECIMAL(10, 2),
    },
    amount_approved: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0.0,
    },
    amount_paid: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0.0,
    },
    claim_status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected', 'partial'),
      defaultValue: 'pending',
    },
    rejection_reason: {
      type: DataTypes.TEXT,
    },
    submitted_by: {
      type: DataTypes.BIGINT,
    },
    submitted_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    hospitalId: {
      type: DataTypes.BIGINT,

    }
  },);

  return claim;
};
