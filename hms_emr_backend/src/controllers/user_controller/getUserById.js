// controllers/userController.js
const db = require("../../../config/config");
const User = db.user;

const getUserById = async (req, res) => {
  const paramId = req.params.id;
  const userId = req.user.id;

  if (paramId !== String(userId)) {
    return res.status(403).json({
      status: false,
      message: "Your ID is wrong. Please provide the correct ID.",
    });
  }

  try {
    const user = await User.findByPk(paramId);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    // Construct full URL for profileImage if it exists
    const userData = user.toJSON();
    if (userData.profileImage) {
      userData.profileImage = `${req.protocol}://${req.get('host')}/${userData.profileImage}`;
    }

    return res.status(200).json({
      status: true,
      data: userData,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error.",
    });
  }
};

module.exports = {
  getUserById,
};
