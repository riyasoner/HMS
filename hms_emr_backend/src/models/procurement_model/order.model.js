module.exports = (sequelize, DataTypes) => {
    const order = sequelize.define('order', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        vendor_name: {
            type: DataTypes.STRING,
        },
        order_date: {
            type: DataTypes.DATE,
        },
        delivery_status: {
            type: DataTypes.ENUM('pending', 'shipped', 'delivered', 'cancelled'),
            allowNull: false,
            defaultValue: 'pending',
        },
        inventory_type: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        inventory_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        unit_price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        total_price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        userId: {
            type: DataTypes.BIGINT,

        },
        hospitalId: {
            type: DataTypes.BIGINT,

        }


    },);

    return order;
};


