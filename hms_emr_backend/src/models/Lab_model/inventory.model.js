module.exports = (sequelize, DataTypes) => {
    const lab_inventory = sequelize.define('lab_inventory', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        itemName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        itemType: {
            type: DataTypes.ENUM('equipment', 'reagent', 'consumable'),
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        label: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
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
        status: {
            type: DataTypes.ENUM('available', 'in_use', 'maintenance', 'faulty', 'low_stock', 'out_of_stock'),
            defaultValue: 'available',
        },
        labId: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        expiryDate: {
            type: DataTypes.DATE,
        },

    }, {
        timestamps: true
    });

    return lab_inventory;
};
