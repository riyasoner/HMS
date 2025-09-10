
module.exports = (sequelize, DataTypes) => {
    const DoctorAvailability = sequelize.define('doctor_availability', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        doctorId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        dayOfWeek: {
            type: DataTypes.ENUM(
                'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
            ),
            allowNull: false,
        },
        startTime: {
            type: DataTypes.TIME,
        },
        endTime: {
            type: DataTypes.TIME,
        },
        breakStart:{
            type: DataTypes.TIME,

        }, 
        breakEnd:{
            type: DataTypes.TIME,

        },
        isAvailable: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
        slotDuration: {
            type: DataTypes.INTEGER,

        },
        userId: {
            type: DataTypes.BIGINT,
        },
        offDays:{
            type: DataTypes.JSON,

        },
        reason:{
            type: DataTypes.STRING,

        },
        type:{
            type: DataTypes.STRING,
            defaultValue:"availability"
        },
        unavailability_Date: {
            type: DataTypes.DATE,
        },
        reason:{
            type: DataTypes.STRING,

        }
    });

    return DoctorAvailability;
};
