const db = require("../../../config/config");
const { Sequelize } = require("sequelize");
const bed = db.bed;
//  Add a New Bed
exports.createBed = async (req, res) => {
  try {
    const { wardNo, roomId, bedNumber, status ,ratePerDay} = req.body;
    const userId = req.user?.id;
    const hospitalId = req.user?.hospitalId;

    // Basic validation
    if (!wardNo || !roomId || !bedNumber||!ratePerDay) {
      return res.status(400).json({
        status: false,
        message: "wardNo, roomId,ratePerDay and bedNumber are required.",
      });
    }

    if (!userId || !hospitalId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized: user or hospital not found in token.",
      });
    }

    // Optional: Prevent duplicate bedNumber within same hospital
    const existing = await bed.findOne({
      where: { bedNumber, hospitalId },
    });

    if (existing) {
      return res.status(409).json({
        status: false,
        message: `Bed number "${bedNumber}" already exists in this hospital.`,
      });
    }

    const newBed = await bed.create({
      wardNo,
      roomId,
      bedNumber,
      status,
      createdBy: userId,
      hospitalId,
      ratePerDay
    });

    return res.status(201).json({
      status: true,
      message: "Bed created successfully.",
      data: newBed,
    });

  } catch (error) {
    console.error("Create Bed Error:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error while creating bed.",
    });
  }
};
exports.getAllBeds = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows } = await bed.findAndCountAll({
      order: [["wardNo", "ASC"], ["roomId", "ASC"], ["bedNumber", "ASC"]],
      limit: parseInt(limit),
      offset,
    });

    return res.status(200).json({
      status: true,
      currentPage: parseInt(page),
      totalPages: Math.ceil(count / limit),
      totalBeds: count,
      data: rows,
    });

  } catch (error) {
    console.error("Fetch Beds Error:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error while fetching beds.",
    });
  }
};
exports.updateBedStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["available", "occupied", "maintenance", "cleaning"].includes(status)) {
      return res.status(400).json({
        status: false,
        message: "Invalid bed status.",
      });
    }

    const updated = await bed.update({ status }, { where: { id } });

    if (updated[0] === 0) {
      return res.status(404).json({
        status: false,
        message: "Bed not found or already has this status.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Bed status updated successfully.",
    });

  } catch (error) {
    console.error("Update Status Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to update bed status.",
    });
  }
};
exports.deleteBed = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await bed.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({
        status: false,
        message: "Bed not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Bed deleted successfully.",
    });

  } catch (error) {
    console.error("Delete Bed Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to delete bed.",
    });
  }
};
exports.getBedById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid or missing bed ID.",
      });
    }

    const bedData = await bed.findOne({ where: { id } });

    if (!bedData) {
      return res.status(404).json({
        status: false,
        message: `No bed found with ID ${id}`,
      });
    }

    return res.status(200).json({
      status: true,
      data: bedData,
    });

  } catch (error) {
    console.error("Get Bed By ID Error:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error while fetching bed by ID.",
    });
  }
};
exports.updateBed = async (req, res) => {
  try {
    const { id } = req.params;
    const { wardNo, roomId, bedNumber, status } = req.body;

    // Validate input
    if (!wardNo || !roomId || !bedNumber || !status) {
      return res.status(400).json({
        status: false,
        message: "wardNo, roomId, bedNumber, and status are required.",
      });
    }

    // Validate status enum
    const validStatuses = ["available", "occupied", "maintenance", "cleaning"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        status: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
      });
    }

    // Check if bed exists
    const existing = await bed.findOne({ where: { id } });
    if (!existing) {
      return res.status(404).json({
        status: false,
        message: "Bed not found.",
      });
    }

    // Update
    await bed.update(
      { wardNo, roomId, bedNumber, status },
      { where: { id } }
    );

    return res.status(200).json({
      status: true,
      message: "Bed updated successfully.",
    });

  } catch (error) {
    console.error("Update Bed Error:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error while updating bed.",
    });
  }
};
