module.exports = (sequelize, DataTypes) => {

    const bill = sequelize.define("bill", {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },

        patientId: {
            type: DataTypes.BIGINT,
        },
        invoiceNumber: {
            type: DataTypes.STRING,
        },
        billDate: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        services: {
            type: DataTypes.JSON,
            allowNull: false
        },
        taxPercent: DataTypes.DECIMAL,
        taxAmount: DataTypes.DECIMAL,
        discount: DataTypes.DECIMAL,
        finalAmount: DataTypes.DECIMAL,
        paymentStatus: {
            type: DataTypes.ENUM('PENDING', 'PAID', 'FAILED'),
            defaultValue: 'PENDING'
        },

        hospitalId: {
            type: DataTypes.BIGINT,

        }
    });
    return bill;
}