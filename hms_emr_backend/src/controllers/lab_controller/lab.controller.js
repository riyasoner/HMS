const db = require("../../../config/config");
const User = db.user;
const Lab = db.lab;
const Doctor = db.doctor;
const { Op } = require("sequelize");
const {sequelize} = require("../../../config/config")
const bcrypt = require("bcrypt");

exports.createLab = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const {
      labName,
      labId,
      contact,
      email,
      password,
      address,
      labType,
      accreditationName,
      operatingHours,
      staff,
    } = req.body;

    const userId = req.user.id;

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ status: false, message: "User not found" });
    }

    const hospitalId = user.hospitalId;

    if (!hospitalId) {
      return res.status(400).json({ status: false, message: "Hospital ID not associated with user" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let accreditationCertificate = null;
    if (req.file) {
      accreditationCertificate = `accreditationCertificate/${req.file.filename}`;
    }

    const newUser = await User.create(
      {
        email,
        password: hashedPassword,
        phoneNo: contact,
        userType: "lab",
        hospitalId,
      },
      { transaction }
    );

    const newLab = await Lab.create(
      {
        id: newUser.id,
        labName,
        labId,
        contact,
        email,
        password,
        address,
        labType,
        accreditationName,
        accreditationCertificate,
        operatingHours,
        staff,
        hospitalId,
        userId,
      },
      { transaction }
    );

    await transaction.commit();

    return res.status(201).json({
      status: true,
      message: "Lab created successfully!",
      data: newLab,
    });

  } catch (error) {
    console.error("Error creating lab:", error);

    await transaction.rollback();

    return res.status(500).json({ status: false, message: "Server error" });
  }
};

exports.getAllLabs = async (req, res) => {
  try {
    const userId = req.user.id;
    const userType = req.user.userType;

    let hospitalId = null;

    if (userType === "doctor") {
      const doctor = await Doctor.findOne({ where: { doctorId: userId } });
      if (doctor) {
        hospitalId = doctor.hospitalId;
      } else {
        return res.status(404).json({
          status: false,
          message: "Doctor not associated with any hospital.",
        });
      }
    } else if (userType === "admin") {
      const admin = await User.findByPk(userId);
      if (admin) {
        hospitalId = admin.hospitalId;
      } else {
        return res.status(404).json({
          status: false,
          message: "Admin not associated with any hospital.",
        });
      }
    }

    const filters = hospitalId ? { hospitalId } : {};

    // ✅ Fetch all data if page & limit are not provided
    let labs, count;

    if (req.query.page && req.query.limit) {
      const { page = 1, limit = 10 } = req.query;
      const offset = (page - 1) * limit;

      const result = await Lab.findAndCountAll({
        where: filters,
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [["createdAt", "DESC"]],
      });

      labs = result.rows;
      count = result.count;

      return res.status(200).json({
        status: true,
        data: labs,
        pagination: {
          total: count,
          currentPage: parseInt(page),
          totalPages: Math.ceil(count / limit),
          limit: parseInt(limit),
        },
      });

    } else {
      // ✅ Return all labs if no pagination params
      labs = await Lab.findAll({
        where: filters,
        order: [["createdAt", "DESC"]],
      });

      return res.status(200).json({
        status: true,
        data: labs,
        pagination: {
          total: labs.length,
          currentPage: 1,
          totalPages: 1,
          limit: labs.length,  // Show all records
        },
      });
    }

  } catch (error) {
    console.error("Error fetching labs:", error);
    return res.status(500).json({ status: false, message: "Server error" });
  }
};

exports.getLabById = async (req, res) => {
  try {
    const { id } = req.params;

    const lab = await Lab.findByPk(id);

    if (!lab) {
      return res.status(404).json({ success: false, message: "Lab not found" });
    }

    return res.status(200).json({ status: true, data: lab });
  } catch (error) {
    console.error("Error fetching lab by ID:", error);
    return res.status(500).json({ status: false, message: "Server error" });
  }
};


exports.updateLab = async (req, res) => {
  try {
    const { id } = req.params;

    const lab = await Lab.findByPk(id);

    if (!lab) {
      return res.status(404).json({
        status: false,
        message: "Lab not found"
      });
    }

    // ✅ Extract form data
    const updatedLab = {
      labName: req.body.labName,
      labId: req.body.labId,
      contact: req.body.contact,
      email: req.body.email,
      password: req.body.password,
      address: req.body.address,
      labType: req.body.labType,
      accreditationName: req.body.accreditationName,
      operatingHours: req.body.operatingHours,
      staff: req.body.staff,
    };

    // ✅ Handle file upload
    if (req.file) {
      updatedLab.accreditationCertificate = `uploads/${req.file.filename}`; // Store file path
    }

    // ✅ Update lab details
    await lab.update(updatedLab);

    return res.status(200).json({
      status: true,
      message: "Lab updated successfully!",
      data: lab
    });

  } catch (error) {
    console.error("Error updating lab:", error);
    return res.status(500).json({
      status: false,
      message: "Server error"
    });
  }
};

// ➡️ Delete lab
exports.deleteLab = async (req, res) => {
  try {
    const { id } = req.params;

    const lab = await Lab.findByPk(id);

    if (!lab) {
      return res.status(404).json({ status: false, message: "Lab not found" });
    }

    await lab.destroy();

    return res.status(200).json({ status: true, message: "Lab deleted successfully" });
  } catch (error) {
    console.error("Error deleting lab:", error);
    return res.status(500).json({ status: false, message: "Server error" });
  }
};
