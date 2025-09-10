const bcrypt = require('bcrypt');
const db = require('../../../config/config');
const User = db.user;

const change_password = async (req, res) => {
    try {
        const  id  = req.user.id; 
        const { oldPassword, newPassword } = req.body; 

        if (!oldPassword || !newPassword) {
            return res.status(400).json({ message: "Old and new passwords are required." });
        }

        // Fetch user by ID
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        // Check if the old password matches the stored hashed password
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Old password is incorrect." });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update password in the database
        await user.update({ password: hashedPassword });

        res.status(200).json({ status:true,message: "Password updated successfully." });
    } catch (error) {
        console.error("Error changing password:", error);
        res.status(500).json({ message: "Internal server error." });
    }
};


module.exports = change_password;
