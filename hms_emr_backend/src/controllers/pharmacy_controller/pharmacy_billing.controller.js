const db = require("../../../config/config");
const PharmacyBilling = db.pharmacy_billing;
const Patient = db.patient;
const Prescription = db.prescription;
const { Op } = require("sequelize");

// Add a new billing record
const add_billing = async (req, res) => {
    try {
        const { patientId, prescriptionId, totalAmount, paymentStatus, billingDate } = req.body;
        const userId = req.user.id;
        const hospitalId = req.user.hospitalId
        const newBilling = await PharmacyBilling.create({
            patientId,
            prescriptionId,
            totalAmount,
            paymentStatus,
            billingDate,
            userId ,
            hospitalId
            
        });

        return res.status(201).json({
            status: true,
            message: "Billing record added successfully!",
            data: newBilling,
        });
    } catch (error) {
        console.error("Error adding billing record:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while adding the billing record.",
            error:error.message
        });
    }
};

// Get all billing records
const get_all_billing = async (req, res) => {
    try {
        const { patientId, page = 1, size = 10 } = req.query; 
        const limit = parseInt(size);
        const offset = (parseInt(page) - 1) * limit;

        let whereCondition = {};
        if (patientId) {
            whereCondition.patientId = patientId;
        }

        const { count, rows: billingRecords } = await PharmacyBilling.findAndCountAll({
            where: whereCondition,
            include: [
                { model: Patient, attributes: ["id", "fullName"] },
                { model: Prescription, attributes: ["id", "medication"] }
            ],
            limit,
            offset,
        });

        if (count === 0) {
            return res.status(404).json({
                status: false,
                message: "No billing records found.",
                data: [],
            });
        }

        const totalPages = Math.ceil(count / limit);

        return res.status(200).json({
            status: true,
            message: "Billing records retrieved successfully.",
            data: billingRecords,
            pagination: {
                totalItems: count,
                totalPages,
                currentPage: parseInt(page),
                pageSize: limit,
            },
        });
    } catch (error) {
        console.error("Error fetching billing records:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching billing records.",
        });
    }
};
// Get a single billing record by ID
const get_billing_by_id = async (req, res) => {
    try {
        const { id } = req.params;

        const billingRecord = await PharmacyBilling.findOne({
            where: { id },
            include: [
                { model: Patient, attributes: ["id", "fullName"] },
                { model: Prescription, attributes: ["id","medication"] }
            ]
        });

        if (!billingRecord) {
            return res.status(404).json({
                status: false,
                message: "Billing record not found.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Billing record retrieved successfully.",
            data: billingRecord,
        });
    } catch (error) {
        console.error("Error fetching billing record:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching the billing record.",
        });
    }
};

// Update a billing record
const update_billing = async (req, res) => {
    try {
        const { id } = req.params;

        const [updated] = await PharmacyBilling.update(req.body, { where: { id } });

        if (!updated) {
            return res.status(404).json({
                status: false,
                message: "Billing record not found or no changes made.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Billing record updated successfully.",
        });
    } catch (error) {
        console.error("Error updating billing record:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while updating the billing record.",
        });
    }
};

// Delete a billing record
const delete_billing = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await PharmacyBilling.destroy({ where: { id } });

        if (!deleted) {
            return res.status(404).json({
                status: false,
                message: "Billing record not found.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Billing record deleted successfully.",
        });
    } catch (error) {
        console.error("Error deleting billing record:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while deleting the billing record.",
        });
    }
};

const get_billing_by_pharmacist = async (req, res) => {
  try {
    const pharmacistId = req.user.id;

    const { page = 1, size = 10, search = "" } = req.query;
    const limit = parseInt(size);
    const offset = (parseInt(page) - 1) * limit;

    const { count, rows: billingRecords } = await PharmacyBilling.findAndCountAll({
      where: { userId: pharmacistId },
      include: [
        {
          model: Patient,
          attributes: ["id", "fullName"],
          where: search
            ? {
                fullName: {
                  [Op.like]: `%${search}%`, // Use 'like' for case-sensitive search
                },
              }
            : undefined,
        },
        {
          model: Prescription,
          attributes: ["id", "medication"],
        },
      ],
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    if (count === 0) {
      return res.status(404).json({
        status: false,
        message: "No billing records found.",
        data: [],
      });
    }

    return res.status(200).json({
      status: true,
      message: "Billing records retrieved successfully.",
      data: billingRecords,
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: parseInt(page),
        pageSize: limit,
      },
    });
  } catch (error) {
    console.error("Error fetching billing records:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching billing records.",
    });
  }
};


const get_billing_by_admin = async (req, res) => {
  try {
    const hospitalId = req.user.hospitalId;

    if (!hospitalId) {
      return res.status(400).json({
        status: false,
        message: "Hospital ID not found in user data.",
      });
    }

    const { page = 1, size = 10, search = "" } = req.query;
    const limit = parseInt(size);
    const offset = (parseInt(page) - 1) * limit;

    const whereCondition = {
      hospitalId,
    };

    const includeOptions = [
      {
        model: Patient,
        attributes: ["id", "fullName"],
        where: search
          ? {
              fullName: {
                [Op.like]: `%${search}%`, // case-sensitive
              },
            }
          : undefined,
      },
      {
        model: Prescription,
        attributes: ["id", "medication"],
      },
    ];

    const { count, rows: billingRecords } = await PharmacyBilling.findAndCountAll({
      where: whereCondition,
      include: includeOptions,
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    if (count === 0) {
      return res.status(404).json({
        status: false,
        message: "No billing records found for your hospital.",
        data: [],
      });
    }

    return res.status(200).json({
      status: true,
      message: "Billing records retrieved successfully.",
      data: billingRecords,
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: parseInt(page),
        pageSize: limit,
      },
    });
  } catch (error) {
    console.error("Error fetching billing records:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching billing records.",
    });
  }
};


module.exports = {
    add_billing,
    get_all_billing,
    get_billing_by_id,
    update_billing,
    delete_billing,
    get_billing_by_pharmacist,
    get_billing_by_admin
};
