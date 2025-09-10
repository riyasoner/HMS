module.exports = (sequelize, DataTypes) => {
    const Test = sequelize.define('test', {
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
        testName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        testType: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        testDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        results: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        resultDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        emrStatus: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        status: {
            type: DataTypes.STRING,
            defaultValue: 'Pending',
        },
        comments: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        action: {
            type: DataTypes.STRING,
            defaultValue: 'view',
        },
        labId: {
            type: DataTypes.BIGINT,

        },
        amount:{
            type: DataTypes.DECIMAL(10, 2),

        },
        resultDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        resultDescription: {
            type: DataTypes.STRING(300),  // Allows up to 300 characters
        },
        resultFile: {
            type: DataTypes.STRING,

        },
        parameters: {
            type: DataTypes.JSON,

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


    return Test;
};
