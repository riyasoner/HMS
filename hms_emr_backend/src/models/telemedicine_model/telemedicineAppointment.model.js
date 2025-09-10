module.exports = (sequelize, DataTypes) => {
    const telemedicineAppointment = sequelize.define("telemedicineAppointment", {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true
        },
        doctorId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        appointmentDate: {
            type: DataTypes.DATE,
            allowNull: false
        },
        startTime: {
            type: DataTypes.STRING,
            allowNull: false
        },
        endTime: {
            type: DataTypes.STRING,
            allowNull: false
        },
        consultationType: {
            type: DataTypes.STRING,
            allowNull: false
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false
        },
        reasonForVisit: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        patientId: {
            type: DataTypes.BIGINT,

        },
        hospitalId: {
            type: DataTypes.BIGINT,
            allowNull: true,
            defaultValue:null

        }
    });

    return telemedicineAppointment;
};
