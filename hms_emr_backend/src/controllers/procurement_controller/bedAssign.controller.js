const db = require("../../../config/config");
const bedAssign = db.bedAssign;
const bed = db.bed;
// Assign a bed to a patient
exports.assignBed = async (req, res) => {
  try {
    const {
      bedNumber,
      ward,
      roomNumber,
      type,
      status,
      patientId,
      assignedDate,
    } = req.body;

    const userId = req.user?.id;
    const hospitalId = req.user?.hospitalId;

    // Basic validations
    if (!bedNumber || !ward || !roomNumber || !patientId || !assignedDate) {
      return res.status(400).json({
        status: false,
        message: "Required fields: bedNumber, ward, roomNumber, patientId, assignedDate",
      });
    }

    if (!userId || !hospitalId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized: user or hospital ID missing.",
      });
    }

    // Check if the bed is already occupied
    const existingAssignment = await bedAssign.findOne({
      where: { bedNumber, status: "Occupied", hospitalId },
    });

    if (existingAssignment) {
      return res.status(409).json({
        status: false,
        message: "This bed is already occupied.",
      });
    }

    // ✅ Optional: Update bed status in bed table
    await bed.update(
      { status: "occupied" },
      { where: { id: bedNumber, hospitalId } }
    );

    // Create new assignment
    const newAssignment = await bedAssign.create({
      bedNumber,
      ward,
      roomNumber,
      type,
      status: status || "Occupied",
      patientId,
      assignedDate,
      userId,
      hospitalId,
    });

    return res.status(201).json({
      status: true,
      message: "Bed assigned to patient successfully.",
      data: newAssignment,
    });

  } catch (error) {
    console.error("Assign Bed Error:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error while assigning the bed.",
    });
  }
};
exports.getAllAssignments = async (req, res) => {
  try {
    const hospitalId = req.user?.hospitalId;

    if (!hospitalId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized: hospitalId missing from user.",
      });
    }

    const { page = 1, limit = 10 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows } = await bedAssign.findAndCountAll({
      where: { hospitalId },
      order: [["assignedDate", "DESC"]],
      limit: parseInt(limit),
      offset,
    });

    return res.status(200).json({
      status: true,
      message: "Assignments fetched successfully.",
      currentPage: parseInt(page),
      totalPages: Math.ceil(count / limit),
      totalAssignments: count,
      data: rows,
    });
  } catch (error) {
    console.error("Get All Assignments Error:", error);
    return res.status(500).json({
      status: false,
      message: "Error fetching assignments.",
    });
  }
};
exports.getAssignmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const assignment = await bedAssign.findOne({ where: { id } });

    if (!assignment) {
      return res.status(404).json({
        status: false,
        message: "Assignment not found.",
      });
    }

    return res.status(200).json({
      status: true,
      data: assignment,
    });
  } catch (error) {
    console.error("Get Assignment By ID Error:", error);
    return res.status(500).json({
      status: false,
      message: "Internal error while fetching assignment.",
    });
  }
};
exports.updateAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      bedNumber,
      ward,
      roomNumber,
      type,
      status,
      patientId,
      assignedDate,
    } = req.body;

    const assignment = await bedAssign.findOne({ where: { id } });

    if (!assignment) {
      return res.status(404).json({
        status: false,
        message: "Assignment not found.",
      });
    }

    await assignment.update({
      bedNumber,
      ward,
      roomNumber,
      type,
      status,
      patientId,
      assignedDate,
    });

    return res.status(200).json({
      status: true,
      message: "Bed assignment updated successfully.",
      data: assignment,
    });
  } catch (error) {
    console.error("Update Assignment Error:", error);
    return res.status(500).json({
      status: false,
      message: "Error updating bed assignment.",
    });
  }
};

exports.releaseBedAndMakeAvailable = async (req, res) => {
  try {
    const { id } = req.params; // bedAssign id

    const assignment = await bedAssign.findOne({ where: { id } });
    if (!assignment) {
      return res.status(404).json({
        status: false,
        message: "Bed assignment not found.",
      });
    }

    // Step 1: Update assignment status
    await assignment.update({
      status: "Available",
      releasedDate: new Date(),
    });

    // Step 2: Set the bed status to available
    await bed.update(
      { status: "available" },
      { where: { id: assignment.bedNumber } }
    );

    return res.status(200).json({
      status: true,
      message: "Patient discharged and bed marked as available.",
    });
  } catch (error) {
    console.error("Discharge Error:", error);
    return res.status(500).json({
      status: false,
      message: "Error while discharging and updating bed.",
    });
  }
};
