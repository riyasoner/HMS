module.exports = (sequelize, DataTypes) => {
    const doctor = sequelize.define('doctor', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        fullName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        dob: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        gender: {
            type: DataTypes.ENUM,
            values: ['male', 'female', 'other'],
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phoneNumber: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        address: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        specialization: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        medicalLicenseNo: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        experience: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        workHours: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        hospitalLocation: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        hospitalId: {
            type: DataTypes.BIGINT,

        },
        userId: {
            type: DataTypes.BIGINT,

        },
        doctorId: {
            type: DataTypes.BIGINT,

        },
        doctorProfile: {
            type: DataTypes.STRING,
        },
        createdBy: {
            type: DataTypes.BIGINT,

        },
        fhirId: {
            type: DataTypes.STRING,
            allowNull: true,

        },
        consultationFees: {
            type: DataTypes.DECIMAL(10, 2),

        }
    });

    return doctor;
};
