const db = require("../../../config/config");
const User = db.user;

const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.id; // Authenticated user's ID
    const {
      firstName,
      lastName,
      country,
      city,
      state,
      phoneNo,
      email,
      gender,
      hospitalId,
    } = req.body;

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    // Update fields if provided
    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (country) user.country = country;
    if (city) user.city = city;
    if (state) user.state = state;
    if (phoneNo) user.phoneNo = phoneNo;
    if (email) user.email = email;
    if (gender) user.gender = gender;
    if (hospitalId) user.hospitalId = hospitalId;


    // Update profile image if uploaded
    if (req.file) {
      const filePath = `profileImage/${req.file.filename}`;
      user.profileImage = filePath;
    }

    await user.save();

    // Format image URL
    const updatedUser = user.toJSON();
    if (updatedUser.profileImage) {
      updatedUser.profileImage = `${req.protocol}://${req.get("host")}/${updatedUser.profileImage}`;
    }

    return res.status(200).json({
      status: true,
      message: "Profile updated successfully!",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Error updating user profile:", error);
    return res.status(500).json({
      status: false,
      message: "Internal server error.",
    });
  }
};

module.exports = {
  updateUserProfile,
};
