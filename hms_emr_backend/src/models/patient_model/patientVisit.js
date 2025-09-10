module.exports = (sequelize, DataTypes) => {
    const patient_visit = sequelize.define('patient_visit', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },
        patientId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        // doctorId: {
        //     type: DataTypes.BIGINT,
        //     defaultValue:null,
        // },
        appointmentId: {
            type: DataTypes.BIGINT,
            allowNull: true
        },
        prescriptionId: {
            type: DataTypes.BIGINT,
            allowNull: true
        },
        visitDate: {
            type: DataTypes.DATE,
            allowNull: false
        },
        visitType: {
            type: DataTypes.STRING,
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM('ongoing', 'completed', 'cancelled'),
            defaultValue: 'ongoing'
        },
        symptoms: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        diagnosis: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        treatmentPlan: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        testsOrdered: {
            type: DataTypes.JSON,
            allowNull: true
        },
        vitalSigns: {
            type: DataTypes.JSON,
            allowNull: true
        },
        nurseNotes: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        doctorNotes: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        billingAmount: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        paymentStatus: {
            type: DataTypes.ENUM('pending', 'paid'),
            defaultValue: 'pending'
        },
        nextAppointmentId: {
            type: DataTypes.BIGINT,
            allowNull: true
        }
    }, {
        timestamps: true
    });

    return patient_visit;
};
