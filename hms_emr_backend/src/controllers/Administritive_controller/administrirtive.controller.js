const db = require('../../../config/config');
const Staff = db.staff;
const Department = db.department;
const Hospital = db.hospital;
const { Op } = require("sequelize");

// Add Staff
const add_staff = async (req, res) => {
  try {
    const {
      fullName, phone, email, gender, dob,
      address, departmentId, designation, joiningDate
    } = req.body;

    const hospitalId = req.user.hospitalId; // Take from logged-in user

    const newStaff = await Staff.create({
      fullName,
      phone,
      email,
      gender,
      dob,
      address,
      departmentId,
      designation,
      joiningDate,
      hospitalId
    });

    return res.status(201).json({
      status: true,
      message: "Staff added successfully.",
      data: newStaff
    });

  } catch (error) {
    console.error("Error adding staff:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to add staff.",
      error: error.message
    });
  }
};

// Get All Staff (with search & pagination)

const get_all_staff = async (req, res) => {
  try {
    const { page = 1, size = 10, search = "" } = req.query;
    const limit = parseInt(size) || 10;
    const offset = (parseInt(page) - 1) * limit;

    const hospitalId = req.user.hospitalId;

    const whereCondition = {
      hospitalId,
      fullName: { [Op.like]: `%${search}%` }
    };

    const { count, rows } = await Staff.findAndCountAll({
      where: whereCondition,
      include: [
        {
          model: Department,
          as: "department",
          attributes: ["id", "name"]
        }
      ],
      limit,
      offset,
      order: [["createdAt", "DESC"]]
    });

    return res.status(200).json({
      status: true,
      message: "Staff list fetched successfully.",
      data: rows,
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: parseInt(page),
        pageSize: limit
      }
    });

  } catch (error) {
    console.error("Error fetching staff list:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to fetch staff.",
      error: error.message
    });
  }
};

// Get Staff by ID
const get_staff_by_id = async (req, res) => {
  try {
    const { id } = req.params;

    const staff = await Staff.findOne({
      where: { id },
      include: [
        { model: Department, as: "department", attributes: ["id", "name"] },
      ]
    });

    if (!staff) {
      return res.status(404).json({
        status: false,
        message: "Staff not found."
      });
    }

    return res.status(200).json({
      status: true,
      message: "Staff details fetched successfully.",
      data: staff
    });

  } catch (error) {
    console.error("Error fetching staff by ID:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to fetch staff.",
      error: error.message
    });
  }
};

// Update Staff
const update_staff = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Staff.update(req.body, {
      where: { id }
    });

    if (updated[0] === 0) {
      return res.status(404).json({
        status: false,
        message: "Staff not found or no changes made."
      });
    }

    const updatedStaff = await Staff.findByPk(id);

    return res.status(200).json({
      status: true,
      message: "Staff updated successfully.",
      data: updatedStaff
    });

  } catch (error) {
    console.error("Error updating staff:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to update staff.",
      error: error.message
    });
  }
};

// Delete Staff
const delete_staff = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Staff.destroy({
      where: { id }
    });

    if (!deleted) {
      return res.status(404).json({
        status: false,
        message: "Staff not found."
      });
    }

    return res.status(200).json({
      status: true,
      message: "Staff deleted successfully."
    });

  } catch (error) {
    console.error("Error deleting staff:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to delete staff.",
      error: error.message
    });
  }
};

module.exports = {
  add_staff,
  get_all_staff,
  get_staff_by_id,
  update_staff,
  delete_staff
};
