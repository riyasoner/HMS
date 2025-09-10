const { Op } = require("sequelize");
const db = require("../../../config/config");
const Handoff = db.handoff;
const User = db.user;
const Patient = db.patient;

// Create a new handoff
exports.createHandoff = async (req, res) => {
  try {
    const { fromUserId, toUserId, patientId, notes, handoffTime, shiftType, handoffDate } = req.body;

    if (!fromUserId || !toUserId || !patientId) {
      return res.status(400).json({
        status: false,
        message: "fromUserId, toUserId, and patientId are required.",
      });
    }

    // 🔍 Check if patient exists and is assigned to the same hospital
    const patient = await Patient.findOne({ where: { id: patientId } });

    if (!patient) {
      return res.status(404).json({
        status: false,
        message: "Patient not found.",
      });
    }

    // Optional: If you want to verify patient is assigned to fromUserId's hospital
    // Assuming users have a hospitalId field
    const fromUser = await User.findByPk(fromUserId);
    const toUser = await User.findByPk(toUserId);

    if (!fromUser || fromUser.hospitalId !== patient.hospitalId) {
      return res.status(403).json({
        status: false,
        message: "Patient does not belong to the same hospital as fromUser.",
      });
    }
    if (!toUser || toUser.hospitalId !== patient.hospitalId) {
      return res.status(403).json({
        status: false,
        message: "Patient does not belong to the same hospital as toUser.",
      });
    }

    const handoff = await Handoff.create({
      fromUserId,
      toUserId,
      patientId,
      notes,
      handoffTime,
      handoffDate,
      shiftType,
    });

    return res.status(201).json({
      status: true,
      message: "Handoff created successfully.",
      data: handoff,
    });
  } catch (error) {
    console.error("Error creating handoff:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to create handoff.",
    });
  }
};

// Get all handoffs (with optional filters)
exports.getAllHandoffs = async (req, res) => {
    try {
        const { status, fromUserId, toUserId, patientId } = req.query;

        const where = {
            ...(status && { status }),
            ...(fromUserId && { fromUserId }),
            ...(toUserId && { toUserId }),
            ...(patientId && { patientId }),
        };

        const handoffs = await Handoff.findAll({
            where,
            include: [
                { model: User, as: "fromUser" },
                { model: User, as: "toUser" },
                { model: Patient },
            ],
            order: [["handoffDate", "DESC"], ["handoffTime", "DESC"]],
        });

        return res.status(200).json({
            status: true,
            message: "Handoffs fetched successfully.",
            data: handoffs,
        });
    } catch (error) {
        console.error("Error fetching handoffs:", error);
        return res.status(500).json({
            status: false,
            message: "Failed to fetch handoffs.",
        });
    }
};

// Get handoff by ID
exports.getHandoffById = async (req, res) => {
    try {
        const { id } = req.params;

        const handoff = await Handoff.findByPk(id, {
            include: [
                { model: User, as: "fromUser" },
                { model: User, as: "toUser" },
                { model: Patient },
            ],
        });

        if (!handoff) {
            return res.status(404).json({
                status: false,
                message: "Handoff not found.",
            });
        }

        return res.status(200).json({
            status: true,
            data: handoff,
        });
    } catch (error) {
        console.error("Error fetching handoff:", error);
        return res.status(500).json({
            status: false,
            message: "Failed to fetch handoff.",
        });
    }
};

// Update handoff status (accept/reject)
exports.updateHandoff = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate status if it's provided
    if (req.body.status && !["pending", "accepted", "rejected"].includes(req.body.status)) {
      return res.status(400).json({
        status: false,
        message: "Invalid status value.",
      });
    }

    const handoff = await Handoff.findByPk(id);
    if (!handoff) {
      return res.status(404).json({
        status: false,
        message: "Handoff not found.",
      });
    }

    await handoff.update(req.body); // ✅ Directly update with incoming body

    return res.status(200).json({
      status: true,
      message: "Handoff updated successfully.",
      data: handoff,
    });
  } catch (error) {
    console.error("Error updating handoff:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to update handoff.",
    });
  }
};

// Delete a handoff
exports.deleteHandoff = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await Handoff.destroy({ where: { id } });

        if (!deleted) {
            return res.status(404).json({
                status: false,
                message: "Handoff not found.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Handoff deleted successfully.",
        });
    } catch (error) {
        console.error("Error deleting handoff:", error);
        return res.status(500).json({
            status: false,
            message: "Failed to delete handoff.",
        });
    }
};
