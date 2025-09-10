module.exports = (sequelize, DataTypes) => {
    const videoSession = sequelize.define('videoSession', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true
        },
        channelName: {
            type: DataTypes.STRING,
            allowNull: false
        },
        token: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        doctorId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        patientId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM("active", "declined", "completed"),
            defaultValue: "active"
        }


    });

    return videoSession;
};
