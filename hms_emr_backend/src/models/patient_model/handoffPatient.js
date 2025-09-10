// models/handoff.js

module.exports = (sequelize, DataTypes) => {
    const handoff = sequelize.define('handoff', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },

        fromUserId: {
            type: DataTypes.BIGINT,
        },
        toUserId: {
            type: DataTypes.BIGINT,
        },
        patientId: {
            type: DataTypes.BIGINT,
        },
        notes: {
            type: DataTypes.TEXT,
        },
        status: {
            type: DataTypes.ENUM("pending", "accepted", "rejected"),
            defaultValue: "pending",
        },
        handoffDate: {
            type: DataTypes.DATEONLY,
            defaultValue: DataTypes.NOW,
        },
        handoffTime: {
            type: DataTypes.TIME,
        },
        shiftType: {
            type: DataTypes.ENUM("Morning", "Evening", "Night"),
            allowNull: true
        }
    });

    return handoff;
};
