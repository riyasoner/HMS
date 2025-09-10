module.exports = (sequelize, DataTypes) => {
    const imaging = sequelize.define("imaging", {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      patientId: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      imagingType: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      bodyPart: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      imagingDate: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      hospital: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      location: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      findings: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      diagnosis: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      imagingFile: {
        type: DataTypes.STRING,         
        allowNull: true,
      },
      reportFile: {
        type: DataTypes.STRING,         
        allowNull: true,
      },
      createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    });
  
    return imaging;
  };
  