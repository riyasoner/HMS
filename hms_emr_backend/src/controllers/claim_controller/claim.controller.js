const db = require("../../../config/config");

const Claim = db.claim;
const Patient = db.patient;
const Hospital = db.hospital;
const { Op } = require('sequelize');

// Add a new claim
const add_claim = async (req, res) => {
  try {
    let { patientId, hospitalId, insuranceProvider, claimAmount, submissionDate,claim_number } = req.body;
    const userId = req.user.id;

    // Use user's hospitalId if not provided in body
    if (!hospitalId) {
      hospitalId = req.user?.hospitalId;
    }

    // Basic validation
    if (!patientId || !hospitalId || !insuranceProvider || !claimAmount || !submissionDate) {
      return res.status(400).json({
        status: false,
        message: "Missing required fields: patientId, hospitalId, insuranceProvider, claimAmount, submissionDate",
      });
    }

    const newClaim = await Claim.create({
      patientId,
      hospitalId,
      insuranceProvider,
      claimAmount,
      submissionDate,
      status: "Pending",
      userId,
      claim_number
    });

    return res.status(201).json({
      status: true,
      message: "Claim submitted successfully.",
      data: newClaim,
    });
  } catch (error) {
    console.error("Error submitting claim:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while submitting the claim.",
      error: error.message,
    });
  }
};

// Get all claims with pagination & optional filtering by patientId
const get_all_claims = async (req, res) => {
  try {
    const {
      page = 1,
      size = 10,
      hospitalId: queryHospitalId,
      search = ""
    } = req.query;

    const limit = parseInt(size);
    const offset = (parseInt(page) - 1) * limit;

    const hospitalId = queryHospitalId || req.user?.hospitalId;

    let whereCondition = {};
    if (hospitalId) {
      whereCondition.hospitalId = hospitalId;
    }

    if (search) {
      whereCondition = {
        ...whereCondition,
        [Op.or]: [
          { claim_number: { [Op.like]: `%${search}%` } },
          { insuranceProvider: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const { count, rows: claims } = await Claim.findAndCountAll({
      where: whereCondition,
      include: [
        {
          model: Patient,
          attributes: ["id", "fullName"],
          where: search ? { fullName: { [Op.like]: `%${search}%` } } : undefined,
          required: search ? true : false, // if searching by patient name, inner join
        }, 
      ],
      limit,
      offset,
    });

    if (count === 0) {
      return res.status(404).json({
        status: false,
        message: "No claims found.",
        data: [],
      });
    }

    return res.status(200).json({
      status: true,
      message: "Claims retrieved successfully.",
      data: claims,
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: parseInt(page),
        pageSize: limit,
      },
    });
  } catch (error) {
    console.error("Error fetching claims:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching claims.",
      error: error.message,
    });
  }
};

// Get claim by ID
const get_claim_by_id = async (req, res) => {
    try {
        const { id } = req.params;

        const claim = await Claim.findOne({
            where: { id },
            include: [
                { model: Patient, attributes: ["id", "fullName"] },
            ],
        });

        if (!claim) {
            return res.status(404).json({
                status: false,
                message: "Claim not found.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Claim retrieved successfully.",
            data: claim,
        });
    } catch (error) {
        console.error("Error fetching claim:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while fetching the claim.",
            error:error.message

        });
    }
};

// Update claim status (Approve/Reject)
const update_claim_status = async (req, res) => {
    try {
        const { id } = req.params;

        const claim = await Claim.findByPk(id);
        if (!claim) {
            return res.status(404).json({
                status: false,
                message: "Claim not found.",
            });
        }

        await claim.update(req.body);

        return res.status(200).json({
            status: true,
            message: `Claim status updated to '${req.body.status}' successfully.`,
            data: claim,
        });
    } catch (error) {
        console.error("Error updating claim status:", error);
        return res.status(500).json({
            status: false,
            message: "Failed to update claim status. Please try again later.",
            error: error.message,
        });
    }
};

// Delete claim
const delete_claim = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedClaim = await Claim.destroy({ where: { id } });

        if (deletedClaim === 0) {
            return res.status(404).json({
                status: false,
                message: "Claim not found.",
            });
        }

        return res.status(200).json({
            status: true,
            message: "Claim deleted successfully.",
        });
    } catch (error) {
        console.error("Error deleting claim:", error);
        return res.status(500).json({
            status: false,
            message: "An error occurred while deleting the claim.",
            error:error.message

        });
    }
};

const get_claim_summary = async (req, res) => {
  try {
    const hospitalId = req.user.hospitalId;

    const statuses = ['Pending', 'Approved', 'Denied', 'Rejected'];

    const summary = {};

    for (const status of statuses) {
      const count = await Claim.count({
        where: {
          hospitalId,
          status
        }
      });
      summary[status.toLowerCase()] = count;
    }

    const totalClaims = await Claim.count({
      where: { hospitalId }
    });

    return res.status(200).json({
      status: true,
      message: "Claim summary fetched successfully.",
      data: {
        totalClaims,
        ...summary // includes pending, approved, denied, rejected
      }
    });

  } catch (error) {
    console.error("Error fetching claim summary:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to fetch claim summary.",
      error: error.message
    });
  }
};

module.exports = {
    add_claim,
    get_all_claims,
    get_claim_by_id,
    update_claim_status,
    delete_claim,
    get_claim_summary
};
