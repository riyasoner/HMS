const db = require("../../../config/config");
const InvoiceHistory = db.invoice_history;
const Patient = db.patient;
const Hospital = db.hospital;
const Doctor = db.doctor;
const User = db.user;
// Get all invoice history with optional filtering
const { Op } = require("sequelize");

const get_all_invoice_history = async (req, res) => {
  try {
    const {
      patientId,
      doctorId,
      page = 1,
      size = 10,
      search = ""
    } = req.query;

    const userId = req.user?.id;
    const hospitalId = req.user?.hospitalId;

    const limit = parseInt(size);
    const offset = (parseInt(page) - 1) * limit;

    // Where clause with optional filters
    const whereCondition = {
      ...(userId && { userId }),
      ...(hospitalId && { hospitalId }),
      ...(patientId && { patientId }),
      ...(doctorId && { doctorId }),
    };

    // Search condition
    if (search) {
      whereCondition[Op.or] = [
        { invoiceId: { [Op.like]: `%${search}%` } },
        // Related models will be filtered through include -> where
      ];
    }

    const { count, rows: invoices } = await InvoiceHistory.findAndCountAll({
      where: whereCondition,
      include: [
        {
          model: Patient,
          attributes: ["id", "fullName"],
          where: search
            ? { fullName: { [Op.like]: `%${search}%` } }
            : undefined
        },
        {
          model: Hospital,
          attributes: ["id", "name"]
        },
        {
          model: Doctor,
          attributes: ["id", "fullName"],
          where: search
            ? { fullName: { [Op.like]: `%${search}%` } }
            : undefined
        },
        {
          model: User,
          attributes: ["id", "firstName"],
          where: search
            ? { firstName: { [Op.like]: `%${search}%` } }
            : undefined
        }
      ],
      limit,
      offset,
      order: [["dateIssued", "DESC"]],
      distinct: true
    });

    return res.status(200).json({
      status: true,
      message: "Invoice history retrieved successfully.",
      data: invoices,
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: parseInt(page),
        pageSize: limit
      }
    });
  } catch (error) {
    console.error("Error fetching invoice history:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching invoice history.",
      error: error.message
    });
  }
};

// Create a new invoice entry
const add_invoice_history = async (req, res) => {
    try {
        const { invoiceId, patientId, doctorId, dateIssued, amount, status } = req.body;
       const userId = req.user.id;
       const hospitalId = req.user.hospitalId
        const newInvoice = await InvoiceHistory.create({
            invoiceId,
            patientId,
            hospitalId,
            doctorId,
            userId,
            dateIssued,
            amount,
            status
        });

        return res.status(201).json({
            status: true,
            message: "Invoice history created successfully.",
            data: newInvoice
        });
    } catch (error) {
        console.error("Error creating invoice history:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while creating invoice history.",
            error: error.message
        });
    }
};

// Update an existing invoice entry
const update_invoice_history = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;

        const invoice = await InvoiceHistory.findByPk(id);
        if (!invoice) {
            return res.status(404).json({
                status: false,
                message: "Invoice history not found."
            });
        }

        await invoice.update(updatedData);

        return res.status(200).json({
            status: true,
            message: "Invoice history updated successfully.",
            data: invoice
        });
    } catch (error) {
        console.error("Error updating invoice history:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while updating invoice history.",
            error: error.message
        });
    }
};

// Delete an invoice entry
const delete_invoice_history = async (req, res) => {
    try {
        const { id } = req.params;

        const invoice = await InvoiceHistory.findByPk(id);
        if (!invoice) {
            return res.status(404).json({
                status: false,
                message: "Invoice history not found."
            });
        }

        await invoice.destroy();

        return res.status(200).json({
            status: true,
            message: "Invoice history deleted successfully."
        });
    } catch (error) {
        console.error("Error deleting invoice history:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while deleting invoice history.",
            error: error.message
        });
    }
};
const get_invoice_history_by_id = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await InvoiceHistory.findOne({
      where: { id },
      include: [
        {
          model: Patient,
          attributes: ["id", "fullName", "dob"]
        },
        {
          model: Hospital,
          attributes: ["id", "name"]
        },
        {
          model: Doctor,
          attributes: ["id", "fullName"]
        },
        {
          model: User,
          attributes: ["id", "firstName", "lastName"]
        }
      ]
    });

    if (!invoice) {
      return res.status(404).json({
        status: false,
        message: "Invoice history not found.",
        data: null
      });
    }

    return res.status(200).json({
      status: true,
      message: "Invoice history retrieved successfully.",
      data: invoice
    });
  } catch (error) {
    console.error("Error fetching invoice history by ID:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while retrieving invoice history.",
      error: error.message
    });
  }
};

module.exports = {
    get_all_invoice_history,
    add_invoice_history,
    update_invoice_history,
    delete_invoice_history,
    get_invoice_history_by_id
};
