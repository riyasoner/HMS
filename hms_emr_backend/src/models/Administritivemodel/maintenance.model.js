module.exports = (sequelize, DataTypes) => {
    const maintenanceSchedule = sequelize.define("maintenanceSchedule", {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        taskName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        assignedTo: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        scheduledDate: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM("Pending", "In Progress", "Completed"),
            defaultValue: "Pending",
        },
        hospitalId: {
            type: DataTypes.BIGINT,

        },
        maintenanceCost: {
            type: DataTypes.FLOAT,
            allowNull: false,
        }

    });

    return maintenanceSchedule;
};
