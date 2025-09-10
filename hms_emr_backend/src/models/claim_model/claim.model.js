module.exports = (sequelize, DataTypes) => {
    const Claim = sequelize.define("claim", {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },
        patientId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        claim_number:{
            type: DataTypes.STRING,

        },
        hospitalId: {
            type: DataTypes.BIGINT,
        },
        insuranceProvider: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: true
            }
        },
        claimAmount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0
            }
        },
        status: {
            type: DataTypes.STRING,
            defaultValue: "Pending"
        },
        rejectionReason: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        submissionDate: {
            type: DataTypes.DATE,
            allowNull: true
        },
        approvalDate: {
            type: DataTypes.DATE,
            allowNull: true
        },
        userId: {
            type: DataTypes.BIGINT,
            allowNull: false,

        },
    }, {
        timestamps: true
    });

    return Claim;
};
