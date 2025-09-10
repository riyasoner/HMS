module.exports = (sequelize, DataTypes) => {
    const complianceChecklist = sequelize.define("complianceChecklist", {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },

        taskName: {
            type: DataTypes.STRING,
        },
        description: {
            type: DataTypes.TEXT,
        },
        category: {
            type: DataTypes.STRING,
        },
        dueDate: {
            type: DataTypes.DATEONLY,
        },
        assignedTo: {
            type: DataTypes.STRING,
        },
        status: {
            type: DataTypes.ENUM("Pending", "In Progress", "Completed"),
            defaultValue: "Pending",
        },
        completedDate: {
            type: DataTypes.DATEONLY,
        },
        priority: {
            type: DataTypes.ENUM("Low", "Medium", "High"),
            defaultValue: "Medium",
        },
        remarks: {
            type: DataTypes.TEXT,
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
        hospitalId: {
            type: DataTypes.BIGINT,

        },
        complianceCost: {
            type: DataTypes.DECIMAL(12, 2),

        }
    });

    return complianceChecklist;
};
