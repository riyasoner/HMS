module.exports = (sequelize, DataTypes) => {
  const attendance = sequelize.define("attendance", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true
    },
    staffId: {
      type: DataTypes.BIGINT,
    },
    date: {
      type: DataTypes.DATEONLY,
    },
    status: {
      type: DataTypes.ENUM("PRESENT", "ABSENT", "HALF_DAY", "LEAVE", "ON_DUTY"),
    },
    inTime: {
      type: DataTypes.TIME,
    },
    outTime: {
      type: DataTypes.TIME,
    },
    remarks: {
      type: DataTypes.STRING,
    },
    hospitalId: {
      type: DataTypes.BIGINT,
    }
  });

  return attendance;
};
