module.exports = (sequelize, DataTypes) => {
    const InvoiceHistory = sequelize.define("invoice_history", {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },
        invoiceId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        patientId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        hospitalId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        doctorId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        userId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        dateIssued: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        amount: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        timestamps: true
    });

    return InvoiceHistory;
};
