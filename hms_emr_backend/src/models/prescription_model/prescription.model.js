module.exports = (sequelize, DataTypes) => {
    const Prescription = sequelize.define('prescription', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        patientId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        doctorId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        medication: {
            type: DataTypes.STRING,
            allowNull: false,
        },
            medicationList: {
                type: DataTypes.JSON,
                allowNull: false,
            },
        prescriptionDate: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        notes: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        status: {
            type: DataTypes.STRING,
            defaultValue: 'Active',
        },
        userId: {
            type: DataTypes.BIGINT,
        },
        fhirId: {
            type: DataTypes.STRING,
            allowNull: true,

        },
        hospitalId: {
            type: DataTypes.BIGINT,
        }


    }, {
        timestamps: true
    });

    return Prescription;
};
