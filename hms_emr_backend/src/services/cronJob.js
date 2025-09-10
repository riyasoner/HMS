const db = require("../../config/config");
const cron = require("node-cron");
const notification  = db.notification;
const { Op } = require("sequelize");

// Runs daily at 12:00 AM
cron.schedule("0 12 * * *", async () => {
    try {
    // Get all unique user IDs who have notifications
    const users = await notification.findAll({
      attributes: ["userId"],
      group: ["userId"]
    });

    for (const user of users) {
      const userId = user.userId;

      // Get the latest 10 notifications for this user
      const latest = await notification.findAll({
        where: { userId },
        order: [["createdAt", "DESC"]],
        limit: 10,
        attributes: ["id"]
      });

      const keepIds = latest.map(n => n.id);

      // Delete older notifications for this user
      await notification.destroy({
        where: {
          userId,
          id: {
            [Op.notIn]: keepIds
          }
        }
      });
    }

    console.log(" Daily cleanup: kept latest 10 notifications per user.");
  } catch (err) {
    console.error("Per-user notification cleanup error:", err);
  }
});
