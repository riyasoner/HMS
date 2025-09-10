const { RtcTokenBuilder, RtcRole } = require('agora-access-token');
const db = require("../../../config/config");
const { v4: uuidv4 } = require("uuid");
require('dotenv').config();
const Doctor = db.doctor;
const Notification = db.notification;
const videoSession = db.videoSession;
const APP_ID = process.env.AGORA_APP_ID;
const APP_CERTIFICATE = process.env.AGORA_APP_CERTIFICATE;
const { io } = require('../../../hms_server');

const video_token = async (req, res) => {
    const { doctorId, patientId } = req.body;

    try {
        const channelName = `call_${uuidv4().replace(/-/g, "").slice(0, 12)}`;

        const expirationTimeInSeconds = 3600;  // 1 hour
        const currentTimestamp = Math.floor(Date.now() / 1000);
        const privilegeExpireTimestamp = currentTimestamp + expirationTimeInSeconds;

        const token = RtcTokenBuilder.buildTokenWithUid(
            APP_ID,
            APP_CERTIFICATE,
            channelName,
            0,  // UID = 0 for anonymous users
            RtcRole.PUBLISHER,
            privilegeExpireTimestamp
        );
        const doctor = await Doctor.findOne({ where: { id: doctorId } });

        if (!doctor) {
            return res.status(404).json({ message: "Doctor not found" });
        }

        const doctorName = doctor.fullName; // Assuming 'name' is the field for doctor's name


        // ✅ Store the notification in the DB
        await Notification.create({
            userId: patientId,
            message: `Doctor ${doctorName} is calling you.`,
            channelName,
            token,
            isRead: false
        });
        await videoSession.create({
            doctorId,
            patientId,
            channelName,
            token,
            status: "active"
        });
        // Emit Socket.IO event to notify the web client
        io.emit('incomingCall', {
            message: `Doctor is calling you.`,
            channelName,
            token,
            callerName: `${doctorName}`,

        });

        res.status(200).json({
            status: true,
            message: "Call notification sent successfully",
            token,
            channelName
        });

    } catch (error) {
        console.error("Error starting video call:", error);
        res.status(500).json({ status: false, message: "Internal server error" });
    }
};
const declineCall = async (req, res) => {
    try {
        const { channelName } = req.body;

        // Find the video session using the channelName
        const session = await videoSession.findOne({ where: { channelName } });

        if (!session) {
            return res.status(404).json({ message: "Session not found" });
        }

        // Decline the call by updating the session status
        session.status = "declined";
        await session.save();

        // Find the associated notification with isRead = false
        const notification = await Notification.findOne({
            where: { channelName, isRead: false }
        });

        if (notification) {
            // Optionally, mark the notification as read
            notification.isRead = true;
            await notification.save();
        }

        res.status(200).json({ message: "Call declined and notification updated" });

    } catch (error) {
        console.error("Error declining call:", error);
        res.status(500).json({ message: "Failed to decline call" });
    }
};

const getNotifications = async (req, res) => {
    const userId = req.user.id;
    try {
        const notifications = await Notification.findAll({
            where: {
                userId,
            },
            order: [["createdAt", "DESC"]],
            // limit:10
        });

        res.status(200).json(notifications);

    } catch (error) {
        console.error("Error fetching notifications:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const markNotificationsAsRead = async (req, res) => {
    const userId = req.user.id;
    const { id } = req.body; // Extract id from request body

    try {
        const updateCondition = id ? { userId, id } : { userId };

        await Notification.update(
            { isRead: true },
            { where: updateCondition }
        );

        res.status(200).json({ message: "Notification(s) marked as read" });
    } catch (error) {
        console.error("Error marking notifications as read:", error);
        res.status(500).json({ message: "Failed to mark notifications as read" });
    }
};


module.exports = { video_token, getNotifications, declineCall, markNotificationsAsRead };
