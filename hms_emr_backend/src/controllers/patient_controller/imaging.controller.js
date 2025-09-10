const db = require("../../../config/config");

const Imaging = db.imaging;
const fs = require("fs");
const path = require("path");

const addImaging = async (req, res) => {
  try {
    const { userType, id: userId } = req.user; // Extract userType and ID from the request
    let { patientId, imagingType, bodyPart, imagingDate, hospital, location, findings, diagnosis } = req.body;

    // ✅ If user is a patient, use their own ID
    if (userType === "patient") {
      patientId = userId;
    }

    // ✅ Validate patientId
    if (!patientId) {
      return res.status(400).json({ status: false, message: "Patient ID is required." });
    }

    // ✅ Handle file uploads
    const imagingFilePath = req.files?.imagingFile ? `imagingFiles/${req.files.imagingFile[0].filename}` : null;
    const reportFilePath = req.files?.reportFile ? `reportFiles/${req.files.reportFile[0].filename}` : null;

    // ✅ Create Imaging Record
    const newImaging = await Imaging.create({
      patientId,
      imagingType,
      bodyPart,
      imagingDate,
      hospital,
      location,
      findings,
      diagnosis,
      imagingFile: imagingFilePath,
      reportFile: reportFilePath
    });

    // ✅ Send success response
    res.status(201).json({
      status: true,
      message: "Imaging record added successfully.",
      data: newImaging
    });
  } catch (error) {
    console.error("Error adding imaging:", error);
    res.status(500).json({
      status: false,
      message: "Failed to add imaging record.",
      error: error.message
    });
  }
};

const getAllImagingByPatient = async (req, res) => {
  try {
    const { userType, id: userId } = req.user;
    let { patientId } = req.query;

    // ✅ If the user is a patient, use their own ID
    if (userType === "patient") {
      patientId = userId;
    }

    if (!patientId) {
      return res.status(400).json({
        status: false,
        message: "Patient ID is required."
      });
    }

    const imagingRecords = await Imaging.findAll({
      where: { patientId },
      order: [["createdAt", "DESC"]]
    });

    if (imagingRecords.length === 0) {
      return res.status(404).json({
        status: false,
        message: "No imaging records found for this patient.",
        data: []
      });
    }

    const baseUrl = `${req.protocol}://${req.get("host")}`;

    const imagingWithFiles = imagingRecords.map((record) => ({
      ...record.toJSON(),
      imagingFile: record.imagingFile
        ? `${baseUrl}/imagingFile/${path.basename(record.imagingFile)}`
        : null,
      reportFile: record.reportFile
        ? `${baseUrl}/reportFile/${path.basename(record.reportFile)}`
        : null
    }));

    res.status(200).json({
      status: true,
      message: "Imaging records retrieved successfully.",
      data: imagingWithFiles
    });

  } catch (error) {
    console.error("Error fetching imaging records:", error);
    res.status(500).json({
      status: false,
      message: "Failed to fetch imaging records.",
      error: error.message
    });
  }
};
  const getImagingById = async (req, res) => {
  try {
    const { id } = req.params;

    const imaging = await Imaging.findByPk(id);

    if (!imaging) {
      return res.status(404).json({ status: false, message: "Imaging record not found." });
    }

    const baseUrl = `${req.protocol}://${req.get("host")}/uploads`;
    const imagingWithFiles = {
      ...imaging.toJSON(),
      imagingFile: imaging.imagingFile ? `${baseUrl}/${imaging.imagingFile}` : null,
      reportFile: imaging.reportFile ? `${baseUrl}/${imaging.reportFile}` : null
    };

    res.status(200).json({
      status: true,
      message: "Imaging record retrieved successfully.",
      data: imagingWithFiles
    });
  } catch (error) {
    console.error("Error fetching imaging record:", error);
    res.status(500).json({ status: false, message: "Failed to fetch imaging record.", error: error.message });
  }
};

const updateImaging = async (req, res) => {
  try {
    const { id } = req.params;
    const { imagingType, bodyPart, imagingDate, hospital, location, findings, diagnosis } = req.body;

    const imaging = await Imaging.findByPk(id);
    if (!imaging) {
      return res.status(404).json({ status: false, message: "Imaging record not found." });
    }

    if (req.files?.imagingFile) {
      if (imaging.imagingFile) {
        fs.unlinkSync(path.join(__dirname, `../uploads/${imaging.imagingFile}`));
      }
      imaging.imagingFile = `imagingFiles/${req.files.imagingFile[0].filename}`;
    }

    if (req.files?.reportFile) {
      if (imaging.reportFile) {
        fs.unlinkSync(path.join(__dirname, `../uploads/${imaging.reportFile}`));
      }
      imaging.reportFile = `reportFiles/${req.files.reportFile[0].filename}`;
    }

    await imaging.update({
      imagingType,
      bodyPart,
      imagingDate,
      hospital,
      location,
      findings,
      diagnosis,
      imagingFile: imaging.imagingFile,
      reportFile: imaging.reportFile
    });

    res.status(200).json({
      status: true,
      message: "Imaging record updated successfully.",
      data: imaging
    });
  } catch (error) {
    console.error("Error updating imaging:", error);
    res.status(500).json({ status: false, message: "Failed to update imaging record.", error: error.message });
  }
};

const deleteImaging = async (req, res) => {
  try {
    const { id } = req.params;

    const imaging = await Imaging.findByPk(id);
    if (!imaging) {
      return res.status(404).json({ status: false, message: "Imaging record not found." });
    }

    if (imaging.imagingFile) {
      fs.unlinkSync(path.join(__dirname, `../uploads/${imaging.imagingFile}`));
    }

    if (imaging.reportFile) {
      fs.unlinkSync(path.join(__dirname, `../uploads/${imaging.reportFile}`));
    }

    await imaging.destroy();

    res.status(200).json({
      status: true,
      message: "Imaging record deleted successfully."
    });
  } catch (error) {
    console.error("Error deleting imaging:", error);
    res.status(500).json({ status: false, message: "Failed to delete imaging record.", error: error.message });
  }
};

module.exports = {
  addImaging,
  getAllImagingByPatient,
  getImagingById,
  updateImaging,
  deleteImaging
};
