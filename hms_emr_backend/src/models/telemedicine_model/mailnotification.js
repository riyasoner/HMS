module.exports = (sequelize, DataTypes) => {
    const notification = sequelize.define("notification", {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        notificationType: {
            type: DataTypes.STRING(50),
        },
        recipientName: {
            type: DataTypes.STRING,
        },
        recipientEmail: {
            type: DataTypes.STRING,
        },

        message: {
            type: DataTypes.TEXT,
        },
        dateSent: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
        status: {
            type: DataTypes.STRING(20),
            defaultValue: 'sent',
        },
        hospitalId: {
            type: DataTypes.BIGINT,

        }
    });

    return notification;
};
