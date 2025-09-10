module.exports = (sequelize, DataTypes) => {
  const bedAssign = sequelize.define('bedAssign', {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    bedNumber: {
      type: DataTypes.BIGINT,
    },
    ward: {
      type: DataTypes.STRING,
    },
    roomNumber: {
      type: DataTypes.STRING, 
    },
    type: {
      type: DataTypes.ENUM('General', 'Semi-Private', 'Private', 'ICU'),
      defaultValue: 'General'
    },
    status: {
      type: DataTypes.ENUM('Available', 'Occupied', 'Cleaning', 'Maintenance', 'Reserved'),
      defaultValue: 'Available'
    },
    patientId: {
      type: DataTypes.BIGINT,
    },
    assignedDate: {
      type: DataTypes.DATE,
    },
    userId: {
      type: DataTypes.BIGINT,

    },
    hospitalId: {
      type: DataTypes.BIGINT,

    }

  });

  return bedAssign;
};
