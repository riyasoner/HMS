const db = require("../../../config/config");
const ComplianceChecklist = db.complianceChecklist;
const { Op } = require("sequelize");

// Utility for error responses
const handleError = (res, message, error) => {
  console.error(message, error);
  res.status(500).json({ status: false, message, error: error.message });
};

// Create a new compliance checklist task
exports.createChecklist = async (req, res) => {
  try {
    const {
      taskName,
      description,
      category,
      dueDate,
      assignedTo,
      status,
      completedDate,
      priority,
      remarks,
      complianceCost
    } = req.body;

    const hospitalId = req.user?.hospitalId;

    if (!hospitalId) {
      return res.status(400).json({
        status: false,
        message: "Hospital ID is required.",
      });
    }

    const checklist = await ComplianceChecklist.create({
      taskName,
      description,
      category,
      dueDate,
      assignedTo,
      status,
      completedDate,
      priority,
      remarks,
      hospitalId, // Make sure your model has this field
      complianceCost
    });

    return res.status(201).json({
      status: true,
      message: "Checklist created successfully.",
      data: checklist,
    });
  } catch (error) {
    return handleError(res, "Failed to create checklist.", error);
  }
};

// Get all active compliance checklist tasks

exports.getAllChecklists = async (req, res) => {
  try {
    const hospitalId = req.user?.hospitalId;

    if (!hospitalId) {
      return res.status(400).json({
        status: false,
        message: "Hospital ID is missing from the request.",
      });
    }

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    // Filters
    const { dueDate, status } = req.query;
    const whereClause = { hospitalId };

    if (dueDate) {
      whereClause.dueDate = dueDate;
    }

    if (status) {
      whereClause.status = {
        [Op.like]: status, // For PostgreSQL (case-insensitive match). Use [Op.eq] for other DBs.
      };
    }

    const { count, rows: checklists } = await ComplianceChecklist.findAndCountAll({
      where: whereClause,
      order: [["dueDate", "ASC"]],
      limit,
      offset,
    });

    return res.status(200).json({
      status: true,
      message: "Checklist fetched successfully.",
      data: checklists,
      pagination: {
        totalItems: count,
        currentPage: page,
        totalPages: Math.ceil(count / limit),
        pageSize: limit,
      },
    });
  } catch (error) {
    return handleError(res, "Failed to fetch checklist.", error);
  }
};

// Get a specific checklist task by ID
exports.getChecklistById = async (req, res) => {
  try {
    const checklist = await ComplianceChecklist.findOne({
      where: { id: req.params.id },
    });

    if (!checklist) {
      return res.status(404).json({
        status: false,
        message: "Checklist not found or has been deleted.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Checklist fetched successfully.",
      data: checklist,
    });
  } catch (error) {
    return handleError(res, "Failed to fetch checklist by ID.", error);
  }
};

// Update a checklist task
exports.updateChecklist = async (req, res) => {
  try {
    const [rowsUpdated] = await ComplianceChecklist.update(req.body, {
      where: { id: req.params.id },
    });

    if (rowsUpdated === 0) {
      return res.status(404).json({
        status: false,
        message: "Checklist not found or already inactive.",
      });
    }

    const updatedChecklist = await ComplianceChecklist.findByPk(req.params.id);

    return res.status(200).json({
      status: true,
      message: "Checklist updated successfully.",
      data: updatedChecklist,
    });
  } catch (error) {
    return handleError(res, "Failed to update checklist.", error);
  }
};

// Soft delete a checklist task (mark as inactive)
exports.deleteChecklist = async (req, res) => {
  try {
    const [rowsUpdated] = await ComplianceChecklist.update(
      { isActive: false },
      { where: { id: req.params.id } }
    );

    if (rowsUpdated === 0) {
      return res.status(404).json({
        status: false,
        message: "Checklist not found or already deleted.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Checklist deleted successfully.",
    });
  } catch (error) {
    return handleError(res, "Failed to delete checklist.", error);
  }
};
