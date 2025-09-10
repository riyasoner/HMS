module.exports = (sequelize, DataTypes) => {
  const bed = sequelize.define('bed', {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    wardNo: {
      type: DataTypes.STRING,
    },
    roomId: {
      type: DataTypes.BIGINT,
    },
    bedNumber: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.ENUM('available', 'occupied', 'maintenance', 'cleaning'),
      defaultValue: 'available'
    },
    userId: {
      type: DataTypes.BIGINT,

    },
    hospitalId: {
      type: DataTypes.BIGINT,

    },
    ratePerDay: {
      type: DataTypes.DECIMAL(10, 2),
    }

  });

  return bed;
};
