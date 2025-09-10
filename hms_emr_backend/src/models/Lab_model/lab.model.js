module.exports = (sequelize, DataTypes) => {

  const lab = sequelize.define("lab", {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
    },
    labName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    labId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contact: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    labType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    accreditationName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    accreditationCertificate: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    operatingHours: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    staff: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    hospitalId: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false,
    }
  }, {

  });

  return lab;
};
