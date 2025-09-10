module.exports = (sequelize, DataTypes) => {
  const staff = sequelize.define("staff", {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        is: /^[0-9]{10,15}$/  // basic validation for phone
      }
    },
    email: {
      type: DataTypes.STRING,
      validate: {
        isEmail: true
      }
    },
    gender: {
      type: DataTypes.STRING,
      validate: {
        isIn: [['Male', 'Female', 'Other']]
      }
    },
    dob: {
      type: DataTypes.DATEONLY
    },
    address: {
      type: DataTypes.STRING
    },
    departmentId: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    designation: {
      type: DataTypes.STRING, // e.g., 'Nurse', 'Surgeon'
      allowNull: false
    },
    joiningDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: "Active",
      validate: {
        isIn: [['Active', 'Inactive', 'Terminated']]
      }
    },
    hospitalId: {
      type: DataTypes.BIGINT,
      allowNull: false
    }
  },);

  return staff;
};
