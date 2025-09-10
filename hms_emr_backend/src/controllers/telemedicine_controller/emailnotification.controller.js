const db = require("../../../config/config");
const Notification = db.notification;;
const { sendEmail } = require("../../utils/mailService")

// Create a new notification
exports.createNotification = async (req, res) => {
    try {
        const {
            notificationType,
            recipientName,
            recipientEmail,
            message,
        } = req.body;

        // Try to send the email first
        const emailSent = await sendEmail(
            recipientEmail,
            "You Have a New Notification From Hospital Management System",
            `Dear ${recipientName},

You have received a new notification:

Type: ${notificationType}
Message: ${message}

Date: ${new Date().toLocaleString()}

Best regards,  
Hospital Management System`
        );

        const status = emailSent ? "sent" : "failed";
        const hospitalId = req.user.hospitalId;
        // Create notification in DB with updated status
        const newNotification = await Notification.create({
            notificationType,
            recipientName,
            recipientEmail,
            message,
            status,
            hospitalId
        });

        if (!emailSent) {
            console.error("Failed to send email.");
        }

        res.status(201).json({
            status: true,
            message: `Notification created${emailSent ? " and email sent" : ", but email failed to send"}`,
            data: newNotification,
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "Failed to create notification",
            error: error.message,
        });
    }
};
// Get all notifications
exports.getAllNotifications = async (req, res) => {
  const hospitalId = req.user.hospitalId;
  const { page = 1, limit = 10 } = req.query; // default: page 1, 10 records per page

  const offset = (page - 1) * limit;

  try {
    const { count, rows } = await Notification.findAndCountAll({
      where: { hospitalId }, // FIXED: your original `where: hospitalId` was incorrect
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['dateSent', 'DESC']],
    });

    res.status(200).json({
      status: true,
      data: rows,
      pagination: {
        totalRecords: count,
        currentPage: parseInt(page),
        totalPages: Math.ceil(count / limit),
        perPage: parseInt(limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Failed to fetch notifications",
      error: error.message,
    });
  }
};

// Get notification by ID
exports.getNotificationById = async (req, res) => {
    try {
        const { id } = req.params;
        const notification = await Notification.findByPk(id);

        if (!notification) {
            return res.status(404).json({
                status: false,
                message: "Notification not found",
            });
        }

        res.status(200).json({
            status: true,
            data: notification,
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "Failed to get notification",
            error: error.message,
        });
    }
};

// Update notification
exports.updateNotification = async (req, res) => {
    try {
        const { id } = req.params;
        const [updated] = await Notification.update(req.body, {
            where: { id },
        });

        if (updated) {
            const updatedNotification = await Notification.findByPk(id);
            return res.status(200).json({
                status: true,
                message: "Notification updated successfully",
                data: updatedNotification,
            });
        }

        res.status(404).json({
            status: false,
            message: "Notification not found",
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "Failed to update notification",
            error: error.message,
        });
    }
};

// Delete notification
exports.deleteNotification = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Notification.destroy({
            where: { id },
        });

        if (deleted) {
            return res.status(200).json({
                status: true,
                message: "Notification deleted successfully",
            });
        }

        res.status(404).json({
            status: false,
            message: "Notification not found",
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "Failed to delete notification",
            error: error.message,
        });
    }
};

exports.resendNotification = async (req, res) => {
  try {
    const { id } = req.params;

    // Find notification by ID
    const notification = await Notification.findByPk(id);

    if (!notification) {
      return res.status(404).json({
        status: false,
        message: "Notification not found",
      });
    }

    // Attempt to resend email
    const emailSent = await sendEmail(
      notification.recipientEmail,
      "Resent Notification From Hospital Management System",
      `Dear ${notification.recipientName},

You have received a notification again:

Type: ${notification.notificationType}
Message: ${notification.message}

Date: ${new Date().toLocaleString()}

Best regards,  
Hospital Management System`
    );

    // Update status
    const updatedStatus = emailSent ? "sent" : "failed";
    notification.status = updatedStatus;
    await notification.save();

    if (!emailSent) {
      console.error("Failed to resend email.");
    }

    res.status(200).json({
      status: true,
      message: `Notification re-sent ${emailSent ? "successfully" : "but email failed to send"}`,
      data: notification,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Failed to resend notification",
      error: error.message,
    });
  }
};
