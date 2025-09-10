module.exports = (sequelize, DataTypes) => {
    const PharmacyInventory = sequelize.define('pharmacy_inventory', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        hospitalId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        medicationName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        batchNumber: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        stockQuantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
        },
        expiryDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: 'Available',
        },
        reorderThreshold: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 5,
        },
        unit: {
            type: DataTypes.STRING,
            allowNull: false,
        },


        userId: {
            type: DataTypes.BIGINT,

        }
    }, {
        timestamps: true
    });

    return PharmacyInventory;
};
