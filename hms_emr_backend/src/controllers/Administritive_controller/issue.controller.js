const db = require("../../../config/config");
const issue = db.issue;

exports.createIssue = async (req, res) => {
    try {
        const { issueName, reportedBy, description, status, priority } = req.body;

        const issueId = Math.floor(10000 + Math.random() * 90000).toString();
        const hospitalId = req.user.hospitalId;
        const newIssue = await issue.create({
            issueName,
            issueId,
            reportedBy,
            description,
            status,
            priority,
            hospitalId
        });

        return res.status(201).json({ status: true, message: "Issue reported successfully.", data: newIssue });
    } catch (error) {
        console.error("Error creating issue:", error);
        return res.status(500).json({ status: false, message: "Internal server error.", error: error.message });
    }
};

exports.getAllIssues = async (req, res) => {
    try {
        const { status, priority, page = 1, limit = 10 } = req.query;
        const hospitalId = req.user.hospitalId;

        const where = {};
        if (status) where.status = status;
        if (priority) where.priority = priority;
        if (hospitalId) where.hospitalId = hospitalId;

        const offset = (parseInt(page) - 1) * parseInt(limit);

        const { count, rows } = await issue.findAndCountAll({
            where,
            offset,
            limit: parseInt(limit),
            order: [["createdAt", "DESC"]],
        });

        return res.status(200).json({
            status: true,
            currentPage: parseInt(page),
            totalPages: Math.ceil(count / limit),
            totalCount: count,
            data: rows,
        });
    } catch (error) {
        console.error("Error fetching issues:", error);
        return res.status(500).json({ status: false, message: "Internal server error.", error: error.message });
    }
};

exports.getIssueById = async (req, res) => {
    try {
        const issueData = await issue.findByPk(req.params.id);
        if (!issueData) {
            return res.status(404).json({ status: false, message: "Issue not found." });
        }

        return res.status(200).json({ status: true, data: issueData });
    } catch (error) {
        console.error("Error fetching issue by ID:", error);
        return res.status(500).json({ status: false, message: "Internal server error.", error: error.message });
    }
};


exports.updateIssue = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if the issue exists
        const existingIssue = await issue.findByPk(id);
        if (!existingIssue) {
            return res.status(404).json({ status: false, message: "Issue not found." });
        }

        // Prevent updating if body is empty
        if (!Object.keys(req.body).length) {
            return res.status(400).json({ status: false, message: "No data provided to update." });
        }

        // Update the issue
        await issue.update(req.body, { where: { id } });

        const updatedIssue = await issue.findByPk(id);
        return res.status(200).json({ status: true, message: "Issue updated successfully.", data: updatedIssue });
    } catch (error) {
        console.error("Error updating issue:", error);
        return res.status(500).json({ status: false, message: "Internal server error.", error: error.message });
    }
};

exports.deleteIssue = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await issue.destroy({ where: { id } });

        if (!deleted) {
            return res.status(404).json({ status: false, message: "Issue not found." });
        }

        return res.status(200).json({ status: true, message: "Issue deleted successfully." });
    } catch (error) {
        console.error("Error deleting issue:", error);
        return res.status(500).json({ status: false, message: "Internal server error.", error: error.message });
    }
};
