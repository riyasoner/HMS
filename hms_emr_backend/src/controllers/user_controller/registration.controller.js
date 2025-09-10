const db = require("../../../config/config");
const user = db.user;
const bcrypt = require("bcrypt");

const user_registration = async (req, res) => {
  try {
    const { firstName, lastName, country, city, state, phoneNo, email, password, gender, userType ,hospitalId } = req.body;

    const requiredFields = ["firstName", "lastName", "email", "password" ,"userType"];
    const isEmptyKey = requiredFields.some(key => !req.body[key]);
    if (isEmptyKey) {
      return res
        .status(400) // Changed status code to 400 for bad request
        .json({ status: false, message: "Please do not leave empty fields" });
    }

    // Check if the email already exists
    const existingUser = await user.findOne({
      where: { email: email },
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ status: false, message: "Email already exists" });
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the new user in the database
    const newUser = await user.create({
      firstName: firstName,
      lastName: lastName,
      country: country,
      city: city,
      state: state,
      phoneNo: phoneNo,
      email: email,
      password: hashedPassword,
      gender: gender,
      userType: userType,
      hospitalId
    });

    // Handle profile image upload if available
    if (req.file) {
      const filePath = `profileImage/${req.file.filename}`;
      newUser.profileImage = filePath;
      await newUser.save();
    }

    return res.status(200).json({
      status: true,
      message: "Registration successful !!",
      data: newUser,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ status: false, message: error.message });
  }
};

module.exports = {
  user_registration,
};
