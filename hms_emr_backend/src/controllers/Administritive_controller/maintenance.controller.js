const db = require("../../../config/config");
const maintenanceSchedule = db.maintenanceSchedule;
// Create a maintenance task
exports.createMaintenanceTask = async (req, res) => {
    try {
        const { taskName, assignedTo, scheduledDate, status ,maintenanceCost} = req.body;

        if (!taskName || !assignedTo || !scheduledDate) {
            return res.status(400).json({ status: false, message: "All required fields must be filled." });
        }
        const hospitalId = req.user.hospitalId;
        const newTask = await maintenanceSchedule.create({ taskName, assignedTo, scheduledDate, status, hospitalId ,maintenanceCost });

        return res.status(201).json({
            status: true,
            message: "Maintenance task created successfully.",
            data: newTask,
        });
    } catch (error) {
        console.error("Error creating maintenance task:", error);
        return res.status(500).json({ status: false, message: "Internal server error.", error: error.message });
    }
};

// Get all maintenance tasks
exports.getAllMaintenanceTasks = async (req, res) => {
    const hospitalId = req.user.hospitalId;

    try {
        const { status, assignedTo, page = 1, limit = 10 } = req.query;
        const where = {};
        if (status) where.status = status;
        if (assignedTo) where.assignedTo = assignedTo;
        if (hospitalId) where.hospitalId = hospitalId;

        const offset = (parseInt(page) - 1) * parseInt(limit);

        const { count, rows } = await maintenanceSchedule.findAndCountAll({
            where,
            offset,
            limit: parseInt(limit),
            order: [["scheduledDate", "ASC"]]
        });

        return res.status(200).json({
            status: true,
            currentPage: parseInt(page),
            totalPages: Math.ceil(count / limit),
            totalCount: count,
            data: rows
        });
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error.",
            error: error.message
        });
    }
};

// Get task by ID
exports.getMaintenanceTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await maintenanceSchedule.findByPk(id);
        if (!task) {
            return res.status(404).json({ status: false, message: "Maintenance task not found." });
        }

        return res.status(200).json({ status: true, data: task });
    } catch (error) {
        console.error("Error fetching task:", error);
        return res.status(500).json({ status: false, message: "Internal server error.", error: error.message });
    }
};

// Update task
exports.updateMaintenanceTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { taskName, assignedTo, scheduledDate, status ,maintenanceCost } = req.body;

        const task = await maintenanceSchedule.findByPk(id);
        if (!task) {
            return res.status(404).json({ status: false, message: "Maintenance task not found." });
        }

        await task.update({
            taskName: taskName ?? task.taskName,
            assignedTo: assignedTo ?? task.assignedTo,
            scheduledDate: scheduledDate ?? task.scheduledDate,
            status: status ?? task.status,
            maintenanceCost
        });

        return res.status(200).json({ status: true, message: "Maintenance task updated successfully.", data: task });
    } catch (error) {
        console.error("Error updating task:", error);
        return res.status(500).json({ status: false, message: "Internal server error.", error: error.message });
    }
};

// Delete task
exports.deleteMaintenanceTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await maintenanceSchedule.findByPk(id);
        if (!task) {
            return res.status(404).json({ status: false, message: "Maintenance task not found." });
        }

        await task.destroy();

        return res.status(200).json({ status: true, message: "Maintenance task deleted successfully." });
    } catch (error) {
        console.error("Error deleting task:", error);
        return res.status(500).json({ status: false, message: "Internal server error.", error: error.message });
    }
};
