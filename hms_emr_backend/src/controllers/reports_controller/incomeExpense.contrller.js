const db = require('../../../config/config');
const { Op, Sequelize } = require('sequelize');

exports.getIncomeExpenseSummary = async (req, res) => {
    try {
        const hospitalId = req.user.hospitalId;

        if (!hospitalId) {
            return res.status(400).json({ status: false, message: "hospitalId is required" });
        }

        const currentYear = new Date().getFullYear();

        // 🟢 Income: bill
        const billIncome = await db.bill.findAll({
            attributes: [
                [Sequelize.fn('DATE_FORMAT', Sequelize.col('billDate'), '%Y-%m'), 'month'],
                [Sequelize.fn('SUM', Sequelize.col('finalAmount')), 'amount']
            ],
            where: {
                hospitalId,
                paymentStatus: 'PAID',
                billDate: {
                    [Op.between]: [`${currentYear}-01-01`, `${currentYear}-12-31`]
                }
            },
            group: ['month'],
            raw: true
        });

        // 🟢 Income: pharmacy
        const pharmacyIncome = await db.pharmacy_billing.findAll({
            attributes: [
                [Sequelize.fn('DATE_FORMAT', Sequelize.col('billingDate'), '%Y-%m'), 'month'],
                [Sequelize.fn('SUM', Sequelize.col('totalAmount')), 'amount']
            ],
            where: {
                hospitalId,
                paymentStatus: { [Op.like]: '%paid%' },
                billingDate: {
                    [Op.between]: [`${currentYear}-01-01`, `${currentYear}-12-31`]
                }
            },
            group: ['month'],
            raw: true
        });

        // 🟢 Income: test
        const testIncome = await db.test.findAll({
            attributes: [
                [Sequelize.fn('DATE_FORMAT', Sequelize.col('testDate'), '%Y-%m'), 'month'],
                [Sequelize.fn('SUM', Sequelize.col('amount')), 'amount']
            ],
            where: {
                hospitalId,
                testDate: {
                    [Op.between]: [`${currentYear}-01-01`, `${currentYear}-12-31`]
                }
            },
            group: ['month'],
            raw: true
        });

        // 🔴 Expenses: payroll
        const payrollExpense = await db.payroll.findAll({
            attributes: [
                [Sequelize.fn('DATE_FORMAT', Sequelize.col('payDate'), '%Y-%m'), 'month'],
                [Sequelize.fn('SUM', Sequelize.col('finalSalary')), 'amount']
            ],
            where: {
                hospitalId,
                status: { [Op.in]: ['Processed', 'Paid'] },
                payDate: {
                    [Op.between]: [`${currentYear}-01-01`, `${currentYear}-12-31`]
                }
            },
            group: ['month'],
            raw: true
        });

        // 🔴 Expenses: maintenance (assumes `maintenanceCost` exists)
        const maintenanceExpense = await db.maintenanceSchedule.findAll({
            attributes: [
                [Sequelize.fn('DATE_FORMAT', Sequelize.col('scheduledDate'), '%Y-%m'), 'month'],
                [Sequelize.fn('SUM', Sequelize.col('maintenanceCost')), 'amount']
            ],
            where: {
                hospitalId,
                status: 'Completed',
                scheduledDate: {
                    [Op.between]: [`${currentYear}-01-01`, `${currentYear}-12-31`]
                }
            },
            group: ['month'],
            raw: true
        });

        // 🔴 Expenses: order
        const orderExpense = await db.order.findAll({
            attributes: [
                [Sequelize.fn('DATE_FORMAT', Sequelize.col('order_date'), '%Y-%m'), 'month'],
                [Sequelize.fn('SUM', Sequelize.col('total_price')), 'amount']
            ],
            where: {
                hospitalId,
                order_date: {
                    [Op.between]: [`${currentYear}-01-01`, `${currentYear}-12-31`]
                }
            },
            group: ['month'],
            raw: true
        });

        // 🔴 Expenses: compliance (assumes `complianceCost` exists)
        const complianceExpense = await db.complianceChecklist.findAll({
            attributes: [
                [Sequelize.fn('DATE_FORMAT', Sequelize.col('completedDate'), '%Y-%m'), 'month'],
                [Sequelize.fn('SUM', Sequelize.col('complianceCost')), 'amount']
            ],
            where: {
                hospitalId,
                status: 'Completed',
                completedDate: {
                    [Op.between]: [`${currentYear}-01-01`, `${currentYear}-12-31`]
                }
            },
            group: ['month'],
            raw: true
        });

        // 📊 Merge all data month-wise
        const allMonths = {};

        const mergeData = (arr, type) => {
            arr.forEach(item => {
                const { month, amount } = item;
                if (!allMonths[month]) {
                    allMonths[month] = { income: 0, expense: 0 };
                }
                allMonths[month][type] += parseFloat(amount || 0);
            });
        };

        mergeData(billIncome, 'income');
        mergeData(pharmacyIncome, 'income');
        mergeData(testIncome, 'income');
        mergeData(payrollExpense, 'expense');
        mergeData(maintenanceExpense, 'expense');
        mergeData(orderExpense, 'expense');
        mergeData(complianceExpense, 'expense');

        const result = Object.entries(allMonths).map(([month, values]) => ({
            month,
            income: values.income,
            expense: values.expense,
            profit: values.income - values.expense
        }));

        return res.status(200).json({
            status: true,
            message: "Monthly income and expense summary",
            data: result
        });

    } catch (error) {
        console.error("Error in getMonthlyIncomeExpenseSummary:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.getRevenueTrends = async (req, res) => {
    try {
        const hospitalId = req.user?.hospitalId;

        if (!hospitalId) {
            return res.status(400).json({ status: false, message: "hospitalId is required" });
        }

        const currentYear = new Date().getFullYear();

        const dateRange = {
            [Op.between]: [`${currentYear}-01-01`, `${currentYear}-12-31`]
        };

        const getMonthlySums = async (model, column, dateField, filters = {}) => {
            return await model.findAll({
                attributes: [
                    [Sequelize.fn('DATE_FORMAT', Sequelize.col(dateField), '%Y-%m'), 'month'],
                    [Sequelize.fn('SUM', Sequelize.col(column)), 'amount']
                ],
                where: {
                    ...filters,
                    hospitalId,
                    [dateField]: dateRange
                },
                group: ['month'],
                raw: true
            });
        };

        const billIncome = await getMonthlySums(db.bill, 'finalAmount', 'billDate', { paymentStatus: 'PAID' });
        const pharmacyIncome = await getMonthlySums(db.pharmacy_billing, 'totalAmount', 'billingDate', { paymentStatus: { [Op.like]: '%paid%' } });
        const testIncome = await getMonthlySums(db.test, 'amount', 'testDate'); // update if amount is nested
        const payrollExpense = await getMonthlySums(db.payroll, 'finalSalary', 'payDate', { status: { [Op.in]: ['Processed', 'Paid'] } });
        const maintenanceExpense = await getMonthlySums(db.maintenanceSchedule, 'maintenanceCost', 'scheduledDate', { status: 'Completed' });
        const orderExpense = await getMonthlySums(db.order, 'total_price', 'order_date');
        const complianceExpense = await getMonthlySums(db.complianceChecklist, 'complianceCost', 'completedDate', { status: 'Completed' });

        const allMonths = {};

        const mergeData = (arr, type) => {
            arr.forEach(({ month, amount }) => {
                if (!allMonths[month]) {
                    allMonths[month] = { income: 0, expense: 0 };
                }
                allMonths[month][type] += parseFloat(amount || 0);
            });
        };

        mergeData(billIncome, 'income');
        mergeData(pharmacyIncome, 'income');
        mergeData(testIncome, 'income');

        mergeData(payrollExpense, 'expense');
        mergeData(maintenanceExpense, 'expense');
        mergeData(orderExpense, 'expense');
        mergeData(complianceExpense, 'expense');

        const trends = Object.entries(allMonths).map(([month, values]) => ({
            month,
            income: values.income,
            expense: values.expense,
            profit: values.income - values.expense
        }));

        return res.status(200).json({
            status: true,
            message: "Monthly Revenue Trends",
            data: trends
        });

    } catch (error) {
        console.error("Error in getRevenueTrends:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            error: error.message
        });
    }
};
