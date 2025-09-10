const db = require('../../../config/config');
const payroll = db.payroll;
exports.createPayroll = async (req, res) => {
    try {
        const {
            staffId,
            month,
            year,
            basicSalary,
            deductions = 0,
            taxAmount = 0,
            additions = 0,
            bonus = 0,
            overtimePay = 0,
            netSalary,
            finalSalary,
            status = 'Pending',
            payDate,
            paymentMethod,
            remarks,
            attendanceDays,
            workingDays,
            currency = 'INR',
            createdBy,
            processedDate,
        } = req.body;

        if (!staffId || !month || !year || !basicSalary) {
            return res.status(400).json({ status: false, message: 'staffId, month, year, and basicSalary are required' });
        }
        const hospitalId = req.user.hospitalId;

        const newPayroll = await payroll.create({
            staffId,
            hospitalId,
            month,
            year,
            basicSalary,
            deductions,
            taxAmount,
            additions,
            bonus,
            overtimePay,
            netSalary,
            finalSalary,
            status,
            payDate,
            paymentMethod,
            remarks,
            attendanceDays,
            workingDays,
            currency,
            createdBy,
            processedDate,
        });

        return res.status(201).json({ status: true, message: 'Payroll created successfully.', data: newPayroll });
    } catch (error) {
        console.error('Error creating payroll:', error);
        return res.status(500).json({ status: false, message: 'Internal server error.', error: error.message });
    }
};

exports.getPayrolls = async (req, res) => {
    try {
        const hospitalId = req.user.hospitalId;

        const { staffId, month, year, status } = req.query;
        const filters = {};
        if (staffId) filters.staffId = staffId;
        if (hospitalId) filters.hospitalId = hospitalId;
        if (month) filters.month = month;
        if (year) filters.year = year;
        if (status) filters.status = status;

        const payrollList = await payroll.findAll({
            where: filters,
            order: [['year', 'DESC'], ['month', 'DESC']],
            include: [
                {
                    model: db.staff,
                    as: 'staff',
                }
            ]
        });

        return res.json({ status: true, count: payrollList.length, data: payrollList });
    } catch (error) {
        console.error('Error fetching payrolls:', error);
        return res.status(500).json({ status: false, message: 'Internal server error.', error: error.message });
    }
};

exports.getPayrollById = async (req, res) => {
    try {
        const { id } = req.params;
        const payrollRecord = await payroll.findByPk(id);

        if (!payrollRecord) {
            return res.status(404).json({ status: false, message: 'Payroll record not found' });
        }

        return res.json({ status: true, data: payrollRecord });
    } catch (error) {
        console.error('Error fetching payroll:', error);
        return res.status(500).json({ status: false, message: 'Internal server error.', error: error.message });
    }
};

exports.updatePayroll = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const [updatedCount] = await payroll.update(updates, { where: { id } });

        if (updatedCount === 0) {
            return res.status(404).json({ status: false, message: 'Payroll record not found or no update performed' });
        }

        const updatedPayroll = await payroll.findByPk(id);
        return res.json({ status: true, message: 'Payroll updated successfully.', data: updatedPayroll });
    } catch (error) {
        console.error('Error updating payroll:', error);
        return res.status(500).json({ status: false, message: 'Internal server error.', error: error.message });
    }
};

exports.deletePayroll = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedCount = await payroll.destroy({ where: { id } });

        if (deletedCount === 0) {
            return res.status(404).json({ status: false, message: 'Payroll record not found' });
        }

        return res.json({ status: true, message: 'Payroll record deleted successfully' });
    } catch (error) {
        console.error('Error deleting payroll:', error);
        return res.status(500).json({ status: false, message: 'Internal server error.', error: error.message });
    }
};
