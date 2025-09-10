module.exports = (sequelize, DataTypes) => {
    const PharmacyBilling = sequelize.define("pharmacy_billing", {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        patientId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        prescriptionId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        totalAmount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        paymentStatus: {
            type: DataTypes.STRING,
            defaultValue: "Pending",
        },
        billingDate: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        userId:{
            type: DataTypes.BIGINT,
            allowNull: false,  
        },
        hospitalId:{
            type: DataTypes.BIGINT,
            allowNull: false,  
        }
    }, {
        timestamps: true,
    });

    return PharmacyBilling;
};
