// controllers/departmentController.js
const db = require('../../../config/config');
const Department  = db.department;
const { Op } = require("sequelize");

// Create Department
const create_department = async (req, res) => {
  try {
    const { name, description } = req.body;
    const hospitalId = req.user.hospitalId;

    if (!name) {
      return res.status(400).json({ status: false, message: "Department name is required." });
    }

    const newDept = await Department.create({ name, description, hospitalId });

    return res.status(201).json({
      status: true,
      message: "Department created successfully.",
      data: newDept
    });

  } catch (error) {
    console.error("Error creating department:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to create department.",
      error: error.message
    });
  }
};

// Get All Departments
const get_all_departments = async (req, res) => {
  try {
    const hospitalId = req.user.hospitalId;
    const { page = 1, size = 10, search = "" } = req.query;

    const limit = parseInt(size);
    const offset = (parseInt(page) - 1) * limit;

    const { count, rows: departments } = await Department.findAndCountAll({
      where: {
        hospitalId,
        name: {
          [Op.like]: `%${search}%`   // Case-insensitive search
        }
      },
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    return res.status(200).json({
      status: true,
      message: "Departments fetched successfully.",
      data: departments,
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: parseInt(page),
        pageSize: limit
      }
    });

  } catch (error) {
    console.error("Error fetching departments:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to fetch departments.",
      error: error.message
    });
  }
};

// Update Department
const update_department = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const hospitalId = req.user.hospitalId;

    const dept = await Department.findOne({ where: { id, hospitalId } });

    if (!dept) {
      return res.status(404).json({ status: false, message: "Department not found." });
    }

    dept.name = name || dept.name;
    dept.description = description || dept.description;

    await dept.save();

    return res.status(200).json({
      status: true,
      message: "Department updated successfully.",
      data: dept
    });

  } catch (error) {
    console.error("Error updating department:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to update department.",
      error: error.message
    });
  }
};

// Delete Department
const delete_department = async (req, res) => {
  try {
    const { id } = req.params;
    const hospitalId = req.user.hospitalId;

    const deleted = await Department.destroy({
      where: { id, hospitalId }
    });

    if (!deleted) {
      return res.status(404).json({ status: false, message: "Department not found or already deleted." });
    }

    return res.status(200).json({
      status: true,
      message: "Department deleted successfully."
    });

  } catch (error) {
    console.error("Error deleting department:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to delete department.",
      error: error.message
    });
  }
};
const get_department_by_id = async (req, res) => {
  try {
    const { id } = req.params;
    const hospitalId = req.user.hospitalId;

    const department = await Department.findOne({
      where: {
        id,
        hospitalId
      }
    });

    if (!department) {
      return res.status(404).json({
        status: false,
        message: "Department not found.",
        data: null
      });
    }

    return res.status(200).json({
      status: true,
      message: "Department fetched successfully.",
      data: department
    });

  } catch (error) {
    console.error("Error fetching department by ID:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to fetch department.",
      error: error.message
    });
  }
};

module.exports = {
  create_department,
  get_all_departments,
  update_department,
  delete_department,
  get_department_by_id
};
