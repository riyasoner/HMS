const db = require("../../../config/config");
const Bill = db.bill;
const { Op } = require("sequelize");
const Patient = db.patient;


// 📌 Create a new bill
exports.createBill = async (req, res) => {
    const hospitalId = req.user.hospitalId;
    try {
        const {
            patientId,
            services,      // [{ serviceName, qty, rate }]
            taxPercent = 0,
            discount = 0
        } = req.body;

        if (!patientId || !services || services.length === 0) {
            return res.status(400).json({ status: "error", message: "Required fields missing" });
        }

        // Calculate totals
        let subtotal = 0;
        const enrichedServices = services.map((item) => {
            const total = item.qty * item.rate;
            subtotal += total;
            return {
                ...item,
                total,
            };
        });

        const taxAmount = (subtotal * taxPercent) / 100;
        const finalAmount = subtotal + taxAmount - discount;

        const invoiceNumber = `INV-${Date.now()}`;

        const newBill = await Bill.create({
            patientId,
            invoiceNumber,
            billDate: new Date(),
            services: enrichedServices,
            taxPercent,
            taxAmount,
            discount,
            finalAmount,
            paymentStatus: "PENDING",
            hospitalId
        });

        res.status(201).json({
            status: true,
            message: "Bill created successfully",
            data: newBill,
        });
    } catch (err) {
        console.error("Error creating bill:", err);
        res.status(500).json({ status: false, message: "Failed to create bill" });
    }
};

// 📌 Get bill by invoice number


exports.getAllBills = async (req, res) => {
    try {
        const { patientId, paymentStatus, fromDate, toDate } = req.query;
        const hospitalId = req.user?.hospitalId;

        if (!hospitalId) {
            return res.status(403).json({
                status: false,
                message: "Unauthorized or hospitalId not provided"
            });
        }

        const whereClause = { hospitalId };

        if (patientId) whereClause.patientId = patientId;
        if (paymentStatus) whereClause.paymentStatus = paymentStatus;

        if (fromDate && toDate) {
            whereClause.billDate = {
                [Op.between]: [new Date(fromDate), new Date(toDate)]
            };
        } else if (fromDate) {
            whereClause.billDate = { [Op.gte]: new Date(fromDate) };
        } else if (toDate) {
            whereClause.billDate = { [Op.lte]: new Date(toDate) };
        }

        const bills = await Bill.findAll({
            where: whereClause,
            order: [["billDate", "DESC"]],
            include: [
                {
                    model: Patient,
                    // attributes: ["id", "firstName", "lastName", "gender", "dob"]
                }
            ]
        });

        res.status(200).json({
            status: true,
            data: bills
        });
    } catch (err) {
        console.error("Error fetching bills:", err);
        res.status(500).json({
            status: false,
            message: "Failed to fetch bills"
        });
    }
};

// 📌 Get all bills (optional)
exports.getBillById = async (req, res) => {
    try {
        const { id } = req.params;

        const bill = await Bill.findOne({ where: { id } });

        if (!bill) {
            return res.status(404).json({
                status: false,
                message: "Bill not found"
            });
        }

        res.status(200).json({
            status: true,
            data: bill
        });
    } catch (err) {
        console.error("Error fetching bill by ID:", err);
        res.status(500).json({
            status: false,
            message: "Failed to fetch bill"
        });
    }
};
exports.deleteBillById = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await Bill.destroy({
            where: { id }
        });

        if (deleted === 0) {
            return res.status(404).json({
                status: false,
                message: "Bill not found or already deleted"
            });
        }

        res.status(200).json({
            status: true,
            message: "Bill deleted successfully"
        });
    } catch (err) {
        console.error("Error deleting bill:", err);
        res.status(500).json({
            status: false,
            message: "Failed to delete bill"
        });
    }
};
exports.updateBillById = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            patientId,
            services,
            taxPercent = 0,
            discount = 0,
            paymentStatus
        } = req.body;

        const bill = await Bill.findOne({ where: { id } });

        if (!bill) {
            return res.status(404).json({
                status: false,
                message: "Bill not found"
            });
        }

        // Recalculate values if services are passed
        let updatedServices = bill.services;
        let taxAmount = bill.taxAmount;
        let finalAmount = bill.finalAmount;

        if (services && services.length > 0) {
            let subtotal = 0;
            updatedServices = services.map(item => {
                const total = item.qty * item.rate;
                subtotal += total;
                return { ...item, total };
            });

            taxAmount = (subtotal * taxPercent) / 100;
            finalAmount = subtotal + taxAmount - discount;
        }

        await bill.update({
            patientId: patientId ?? bill.patientId,
            services: updatedServices,
            taxPercent,
            taxAmount,
            discount,
            finalAmount,
            paymentStatus: paymentStatus ?? bill.paymentStatus
        });

        res.status(200).json({
            status: true,
            message: "Bill updated successfully",
            data: bill
        });
    } catch (err) {
        console.error("Error updating bill:", err);
        res.status(500).json({
            status: false,
            message: "Failed to update bill"
        });
    }
};
