module.exports = (sequelize,DataTypes) => {
    const payroll = sequelize.define('payroll', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        staffId: {
            type: DataTypes.BIGINT,
        },
        hospitalId: {
            type: DataTypes.BIGINT,
        },
        month: {
            type: DataTypes.INTEGER,
            validate: {
                min: 1,
                max: 12,
            },
        },
        year: {
            type: DataTypes.INTEGER,
            validate: {
                min: 1900,
            },
        },
        basicSalary: {
            type: DataTypes.DECIMAL(12, 2),
        },
        deductions: {
            type: DataTypes.DECIMAL(12, 2),
            defaultValue: 0,
        },
        taxAmount: {
            type: DataTypes.DECIMAL(12, 2),
            defaultValue: 0,
        },
        additions: {
            type: DataTypes.DECIMAL(12, 2),
            defaultValue: 0,
        },
        bonus: {
            type: DataTypes.DECIMAL(12, 2),
            defaultValue: 0,
        },
        overtimePay: {
            type: DataTypes.DECIMAL(12, 2),
            defaultValue: 0,
        },
        netSalary: {
            type: DataTypes.DECIMAL(12, 2),
        },
        finalSalary: {
            type: DataTypes.DECIMAL(12, 2),
        },
        status: {
            type: DataTypes.ENUM('Pending', 'Processed', 'Paid', 'Cancelled'),
            defaultValue: 'Pending',
        },
        payDate: {
            type: DataTypes.DATEONLY,
        },
        paymentMethod: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },
        remarks: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        attendanceDays: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        workingDays: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        currency: {
            type: DataTypes.STRING(10),
            allowNull: true,
            defaultValue: 'INR',
        },
        createdBy: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        processedDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
    },);

    return payroll;
};
