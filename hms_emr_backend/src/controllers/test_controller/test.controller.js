const db = require("../../../config/config");
const { Op } = require("sequelize");
const Patient = db.patient;
const Doctor = db.doctor;
const Test = db.test;
const Lab = db.lab;
const User = db.user;
const {createFhirLabTestRequest } = require("../../services/labTestRequestFhirService")
const add_test = async (req, res) => {
  try {
    const { userType, id: userId } = req.user;
    const hospitalId = req.user.hospitalId;
    if (!["admin", "doctor", "hospital"].includes(userType)) {
      return res.status(403).json({
        status: false,
        message: "You are not authorized to add a test.",
      });
    }

    const { patientId, doctorId, testName, testType, testDate, results, resultDate, emrStatus, status, comments, labId ,amount} = req.body;
    let assignedDoctorId = doctorId; // Default to the provided doctorId

    // If the user is a doctor, use their own ID
    if (userType === "doctor") {
      assignedDoctorId = userId;
    }

    // Validate required fields
    if (!patientId || !assignedDoctorId || !testName || !testType || !status) {
      return res.status(400).json({
        status: false,
        message: "Please provide all required fields: patientId, doctorId, testName, testType, and status.",
      });
    }

    const newTest = await Test.create({
      patientId,
      doctorId: assignedDoctorId, // Use the assigned doctor ID
      testName,
      testType,
      testDate,
      results,
      resultDate,
      emrStatus,
      labId,
      status,
      comments,
      userId, // Keeping track of the creator
      hospitalId,
      amount
    });
    //  FHIR Sync after test creation (non-blocking)
    createFhirLabTestRequest(newTest).catch((err) => {
      console.warn("FHIR sync failed:", err.message);
    });

    return res.status(201).json({
      status: true,
      message: "Test added successfully!",
      data: newTest,
    });
  } catch (error) {
    console.error("Error adding test:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while adding the test.",
    });
  }
};
const get_all_tests = async (req, res) => {
  try {
    const userType = req.user.userType;
    const userId = req.user.id;

    let { page = 1, limit = 5 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const offset = (page - 1) * limit;

    let whereCondition = {};

    if (userType === 'doctor') {
      whereCondition = { doctorId: userId };
    } else if (userType === 'patient') {
      whereCondition = { patientId: userId };
    } else {
      return res.status(403).json({
        status: false,
        message: 'You are not authorized to view the tests.',
      });
    }

    const { count, rows: tests } = await Test.findAndCountAll({
      where: whereCondition,
      include: [
        userType === 'doctor'
          ? { model: Patient, attributes: ['id', 'fullName'] }
          : { model: Doctor, attributes: ['id', 'fullName'] },
        { model: Lab, attributes: ['id', 'labName',] }

      ],
      limit,
      offset,
      order: [['createdAt', 'DESC']] // Sort by latest tests
    });

    return res.status(200).json({
      status: true,
      message: 'Tests retrieved successfully.',
      data: tests,
      pagination: {
        totalRecords: count,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        limitPerPage: limit,
      }
    });
  } catch (error) {
    console.error("Error fetching tests:", error);
    return res.status(500).json({
      status: false,
      message: 'An error occurred while fetching the tests.',
      error: error.message
    });
  }
};
const get_tests_by_lab = async (req, res) => {
  try {
    const userType = req.user.userType;
    const userId = req.user.id;
    let { page = 1, limit = 5, search = "" } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const offset = (page - 1) * limit;

    if (userType !== "lab") {
      return res.status(403).json({
        status: false,
        message: "You are not authorized to view the tests.",
      });
    }

    const lab = await Lab.findOne({ where: { id: userId } });

    if (!lab) {
      return res.status(404).json({
        status: false,
        message: "Lab not found.",
      });
    }

    const whereCondition = {
      labId: lab.id,
      [Op.or]: [
        { testName: { [Op.like]: `%${search}%` } },
        { testType: { [Op.like]: `%${search}%` } },
        { status: { [Op.like]: `%${search}%` } },
        { '$patient.fullName$': { [Op.like]: `%${search}%` } },
        { '$doctor.fullName$': { [Op.like]: `%${search}%` } }
      ]
    };

    const { count, rows: tests } = await Test.findAndCountAll({
      where: whereCondition,
      include: [
        { model: Patient, attributes: ["id", "fullName"] },
        { model: Doctor, attributes: ["id", "fullName"] }
      ],
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    const baseUrl = `${req.protocol}://${req.get("host")}/resultFile`;

    const updatedTests = tests.map((test) => ({
      ...test.toJSON(),
      resultFile: test.resultFile ? `${baseUrl}/${test.resultFile}` : null,
    }));

    return res.status(200).json({
      status: true,
      message: "Tests retrieved successfully.",
      data: updatedTests,
      pagination: {
        totalRecords: count,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        limitPerPage: limit,
      },
    });

  } catch (error) {
    console.error("Error fetching tests:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching the tests.",
      error: error.message,
    });
  }
};

const get_all_tests_by_type = async (req, res) => {
  try {
    const userType = req.user.userType;
    const userId = req.user.id;

    let { page = 1, limit = 5, type = "" } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const offset = (page - 1) * limit;

    let whereCondition = {};

    // ✅ User-based filtering
    if (userType === 'doctor') {
      whereCondition.doctorId = userId;
    } else if (userType === 'patient') {
      whereCondition.patientId = userId;
    } else if (userType === 'admin' || userType === 'super_admin') {
      whereCondition = {};  // Admins can view all tests
    } else {
      return res.status(403).json({
        status: false,
        message: 'You are not authorized to view the tests.',
      });
    }

    // ✅ Apply case-insensitive test type filtering for MySQL
    if (type) {
      whereCondition.testType = {
        [Op.like]: `%${type}%`   // Use `LIKE` for MySQL
      };
    }

    const { count, rows: tests } = await Test.findAndCountAll({
      where: whereCondition,
      include: [
        { model: Patient, attributes: ['id', 'fullName'] },
        { model: Doctor, attributes: ['id', 'fullName'] },
        { model: Lab, attributes: ['id', 'labName',] }

      ],
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    if (!tests.length) {
      return res.status(404).json({
        status: false,
        message: 'No tests found.',
        data: []
      });
    }

    return res.status(200).json({
      status: true,
      message: 'Tests retrieved successfully.',
      data: tests,
      pagination: {
        totalRecords: count,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        limitPerPage: limit,
      }
    });

  } catch (error) {
    console.error("Error fetching tests:", error);
    return res.status(500).json({
      status: false,
      message: 'An error occurred while fetching the tests.',
      error: error.message
    });
  }
};
const get_tests_by_admin = async (req, res) => {
  try {
    const userType = req.user.userType;
    const userId = req.user.id;

    // ✅ Pagination handling
    let { page = 1, limit = 3 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);
    const offset = (page - 1) * limit;

    // ✅ Authorization check
    if (userType !== "admin") {
      return res.status(403).json({
        status: false,
        message: "You are not authorized to view the tests.",
      });
    }

    // ✅ Find the admin's hospital ID
    const adminUser = await User.findOne({ where: { id: userId } });

    if (!adminUser) {
      return res.status(404).json({
        status: false,
        message: "Admin user not found.",
      });
    }

    const hospitalId = adminUser.hospitalId;

    if (!hospitalId) {
      return res.status(404).json({
        status: false,
        message: "No hospital associated with this admin.",
      });
    }

    // ✅ Find all labs associated with the hospital
    const labs = await Lab.findAll({
      where: { hospitalId },
      attributes: ["id"]
    });

    if (!labs.length) {
      return res.status(404).json({
        status: false,
        message: "No labs found for this hospital.",
      });
    }

    const labIds = labs.map((lab) => lab.id);

    // ✅ Base URL for result files
    const baseUrl = `${req.protocol}://${req.get("host")}/resultFile`;

    // ✅ Find tests related to the labs
    const { count, rows: tests } = await Test.findAndCountAll({
      where: { labId: labIds },  // Filter by lab IDs
      include: [
        { model: Patient, attributes: ["id", "fullName"] },
        { model: Doctor, attributes: ["id", "fullName"] }
      ],
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    // ✅ Add base URL to the `resultFile`
    const formattedTests = tests.map((test) => ({
      ...test.toJSON(),
      resultFile: test.resultFile ? `${baseUrl}/${test.resultFile}` : null
    }));

    return res.status(200).json({
      status: true,
      message: "Tests retrieved successfully.",
      data: formattedTests,
      pagination: {
        totalRecords: count,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        limitPerPage: limit,
      },
    });

  } catch (error) {
    console.error("Error fetching tests:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching the tests.",
      error: error.message,
    });
  }
};

const get_test_by_id = async (req, res) => {
  try {
    const { id } = req.params; // Get test ID from URL params

    // ✅ Fetch the test with associated Patient and Doctor details
    const test = await Test.findOne({
      where: { id },
      include: [
        { model: Patient, attributes: ["id", "fullName"] },
        { model: Doctor, attributes: ["id", "fullName"] }
      ],
    });

    // ✅ Check if the test exists
    if (!test) {
      return res.status(404).json({
        status: false,
        message: "Test not found."
      });
    }

    // ✅ Parse `parameters` from JSON format if it exists
    let parameters = [];
    try {
      parameters = test.parameters ? JSON.parse(test.parameters) : [];
    } catch (parseError) {
      console.error("Error parsing parameters:", parseError);
      parameters = [];
    }

    // ✅ Return the test details with parsed parameters
    return res.status(200).json({
      status: true,
      message: "Test retrieved successfully.",
      data: {
        ...test.toJSON(),  // Include all test fields
        parameters         // Add parsed parameters
      }
    });

  } catch (error) {
    console.error("Error fetching test by ID:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching the test.",
      error: error.message,
    });
  }
};

const update_test = async (req, res) => {
  try {
    const { id } = req.params;
    const userType = req.user.userType;
    const userId = req.user.id;

    const test = await Test.findOne({ where: { id } });

    if (!test) {
      return res.status(404).json({
        status: false,
        message: 'Test not found.',
      });
    }

    // ✅ Authorization checks
    if (
      userType !== 'admin' &&
      !(userType === 'doctor' && test.doctorId === userId) &&
      !(userType === 'lab' && test.labId === userId)
    ) {
      return res.status(403).json({
        status: false,
        message: 'You are not authorized to update this test.',
      });
    }

    // ✅ Handle file upload (if present)
    const updateData = { ...req.body };

    if (req.file) {
      updateData.resultFile = req.file.filename;  // Add file name if uploaded
    }

    await test.update(updateData);

    return res.status(200).json({
      status: true,
      message: 'Test updated successfully.',
      data: test,
    });

  } catch (error) {
    console.error("Error updating test:", error);
    return res.status(500).json({
      status: false,
      message: 'An error occurred while updating the test.',
    });
  }
};
const delete_test = async (req, res) => {
  try {
    const { id } = req.params;

    const test = await Test.findOne({ where: { id } });

    if (!test) {
      return res.status(404).json({
        status: false,
        message: 'Test not found.',
      });
    }

    await test.destroy();

    return res.status(200).json({
      status: true,
      message: 'Test deleted successfully.',
    });
  } catch (error) {
    console.error("Error deleting test:", error);
    return res.status(500).json({
      status: false,
      message: 'An error occurred while deleting the test.',
    });
  }
};


const get_tests_by_patient_id_with_results = async (req, res) => {
  try {
    const { userType, id: userId } = req.user;
    let { patientId } = req.query;

    // ✅ If user is a patient, use their own ID
    if (userType === "patient") {
      patientId = userId;
    }

    if (!patientId) {
      return res.status(400).json({
        status: false,
        message: "Patient ID is required."
      });
    }

    const tests = await Test.findAll({
      where: {
        patientId,
        status: "completed",
        resultDate: {
          [Op.ne]: null
        }
      },
      include: [
        { model: Patient, attributes: ["id", "fullName"] },
        { model: Doctor, attributes: ["id", "fullName"] }
      ],
      order: [["resultDate", "DESC"]]
    });

    if (!tests.length) {
      return res.status(404).json({
        status: false,
        message: "No completed tests with results found for this patient.",
        data: []
      });
    }

    return res.status(200).json({
      status: true,
      message: "Tests with results retrieved successfully.",
      data: tests
    });

  } catch (error) {
    console.error("Error fetching tests:", error);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching the tests.",
      error: error.message
    });
  }
};

module.exports = {
  add_test,
  get_all_tests,
  update_test,
  delete_test,
  get_tests_by_lab,
  get_test_by_id,
  get_tests_by_admin,
  get_all_tests_by_type,
  get_tests_by_patient_id_with_results
}

