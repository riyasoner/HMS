// models/Department.js
module.exports = (sequelize, DataTypes) => {
    const department = sequelize.define('department', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.STRING,
        },
        hospitalId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        }
    });


    return department;
};
