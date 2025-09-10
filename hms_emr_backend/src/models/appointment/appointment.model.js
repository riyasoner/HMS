module.exports = (sequelize, DataTypes) => {
    const appointment = sequelize.define('appointment', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        appointmentDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        appointmentStartTime: {
            type: DataTypes.TIME,
            allowNull: false,
        },
        appointmentEndTime: {
            type: DataTypes.TIME,
            allowNull: false,
        },

        purposeOfVisit: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        notes: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        userId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        patientId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        doctorId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        status: {
            type: DataTypes.STRING,
            defaultValue: "upcoming",
        },
        type: {
            type: DataTypes.STRING,
        },
        fhirId: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        hospitalId: {
            type: DataTypes.BIGINT
        },
        appointmentType: {
            type: DataTypes.ENUM(
                "OPD",
                "IPD",
                "Emergency",
                "Follow-up",
                "Telemedicine",
                "Home Visit",
                "Surgery",
                "Vaccination",
                "Health Check-up"
            ),
            defaultValue: "OPD"
        }

    }, {
        timestamps: true
    });

    return appointment;
};
