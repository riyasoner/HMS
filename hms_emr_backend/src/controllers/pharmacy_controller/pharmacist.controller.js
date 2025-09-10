const db = require("../../../config/config");
const user = db.user;
const bcrypt = require("bcrypt");

const createPharmacist = async (req, res) => {
  try {
    // Ensure user is logged in and is an admin
    const loggedInUser = req.user;
    if (!loggedInUser || loggedInUser.userType !== "admin") {
      return res.status(403).json({
        status: false,
        message: "Unauthorized: Only admins can create pharmacists",
      });
    }

    const {
      firstName,
      lastName,
      country,
      city,
      state,
      phoneNo,
      email,
      password,
      gender,
      qualification,
      yearsOfExperience,
    } = req.body;

    // Required fields for pharmacist
    const requiredFields = ["firstName", "lastName", "email", "password"];
    const isEmptyKey = requiredFields.some((key) => !req.body[key]);
    if (isEmptyKey) {
      return res.status(400).json({
        status: false,
        message: "Please do not leave empty fields",
      });
    }

    // Check if email already exists
    const existingUser = await user.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        status: false,
        message: "Email already exists",
      });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create pharmacist linked to admin's hospital
    const newPharmacist = await user.create({
      firstName,
      lastName,
      country,
      city,
      state,
      phoneNo,
      email,
      password: hashedPassword,
      gender,
      userType: "pharmacist",
      hospitalId: loggedInUser.hospitalId, // Assign hospitalId from admin
      qualification,
      yearsOfExperience,
    });

    // Handle profile image if uploaded
    if (req.file) {
      const filePath = `profileImage/${req.file.filename}`;
      newPharmacist.profileImage = filePath;
      await newPharmacist.save();
    }

    return res.status(201).json({
      status: true,
      message: "Pharmacist created successfully!",
      data: newPharmacist,
    });
  } catch (error) {
    console.error("Pharmacist creation error:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const getPharmacists = async (req, res) => {
  try {
    // Check if requester is an admin
    if (req.user?.userType !== "admin") {
      return res.status(403).json({
        status: false,
        message: "Unauthorized access. Only admins can view pharmacists.",
      });
    }

    const adminHospitalId = req.user.hospitalId;

    // Get page and limit from query params, set defaults
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;
    let offset = (page - 1) * limit;

    // Count total pharmacists
    const totalPharmacists = await user.count({
      where: {
        userType: "pharmacist",
        hospitalId: adminHospitalId,
      },
    });

    // Fetch pharmacists with pagination
    const pharmacists = await user.findAll({
      where: {
        userType: "pharmacist",
        hospitalId: adminHospitalId,
      },
      offset: offset,
      limit: limit,
      attributes: {
        exclude: ["password", "refreshToken", "resetToken", "otp"],
      },
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      status: true,
      message: "Pharmacists fetched successfully",
      data: pharmacists,
      pagination: {
        totalItems: totalPharmacists,
        currentPage: page,
        totalPages: Math.ceil(totalPharmacists / limit),
        perPage: limit,
      },
    });
  } catch (error) {
    console.error("Error fetching pharmacists:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const deletePharmacist = async (req, res) => {
  try {
    if (req.user?.userType !== "admin") {
      return res.status(403).json({
        status: false,
        message: "Unauthorized access. Only admins can delete pharmacists.",
      });
    }

    const { id } = req.params;

    const pharmacist = await user.findOne({
      where: {
        id,
        userType: "pharmacist",
        hospitalId: req.user.hospitalId,
      },
    });

    if (!pharmacist) {
      return res.status(404).json({
        status: false,
        message: "Pharmacist not found",
      });
    }

    await pharmacist.destroy();

    return res.status(200).json({
      status: true,
      message: "Pharmacist deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting pharmacist:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const updatePharmacist = async (req, res) => {
  try {
    if (req.user?.userType !== "admin") {
      return res.status(403).json({
        status: false,
        message: "Unauthorized access. Only admins can update pharmacists.",
      });
    }

    const { id } = req.params;
    const {
      firstName,
      lastName,
      country,
      city,
      state,
      phoneNo,
      email,
      gender,
      qualification,
      yearsOfExperience,
    } = req.body;

    const pharmacist = await user.findOne({
      where: {
        id,
        userType: "pharmacist",
        hospitalId: req.user.hospitalId,
      },
    });

    if (!pharmacist) {
      return res.status(404).json({
        status: false,
        message: "Pharmacist not found",
      });
    }

    // Update fields
    pharmacist.firstName = firstName || pharmacist.firstName;
    pharmacist.lastName = lastName || pharmacist.lastName;
    pharmacist.country = country || pharmacist.country;
    pharmacist.city = city || pharmacist.city;
    pharmacist.state = state || pharmacist.state;
    pharmacist.phoneNo = phoneNo || pharmacist.phoneNo;
    pharmacist.email = email || pharmacist.email;
    pharmacist.gender = gender || pharmacist.gender;
    pharmacist.qualification = qualification || pharmacist.qualification;
    pharmacist.yearsOfExperience =
      yearsOfExperience || pharmacist.yearsOfExperience;

    // Handle profile image update
    if (req.file) {
      const filePath = `profileImage/${req.file.filename}`;
      pharmacist.profileImage = filePath;
    }

    await pharmacist.save();

    return res.status(200).json({
      status: true,
      message: "Pharmacist updated successfully",
      data: pharmacist,
    });
  } catch (error) {
    console.error("Error updating pharmacist:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const getPharmacistById = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user?.userType !== "admin") {
      return res.status(403).json({
        status: false,
        message: "Unauthorized access. Only admins can view pharmacist details.",
      });
    }

    const { id } = req.params;

    // Get pharmacist by ID, ensuring they belong to the same hospital as the admin
    const pharmacist = await user.findOne({
      where: {
        id,
        userType: "pharmacist",
        hospitalId: req.user.hospitalId,
      },
      attributes: {
        exclude: ["password", "refreshToken", "resetToken", "otp"], // hide sensitive fields
      },
    });

    if (!pharmacist) {
      return res.status(404).json({
        status: false,
        message: "Pharmacist not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Pharmacist fetched successfully",
      data: pharmacist,
    });
  } catch (error) {
    console.error("Error fetching pharmacist by ID:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};


module.exports = {
  createPharmacist,
  getPharmacists,
  deletePharmacist,
  updatePharmacist,
  getPharmacistById
};
