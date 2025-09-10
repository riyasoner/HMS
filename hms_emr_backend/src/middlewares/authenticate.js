const jwt = require("jsonwebtoken");
const db = require("../../config/config");
const User = db.user;
const accessSecretKey = process.env.ACCESS_SECRET_KEY;

const authenticate = async (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: 'Authorization header missing' });
  }
  
  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Bearer token missing' });
  }

  try {
    const decodedToken = jwt.verify(token, accessSecretKey);
    const user = await User.findByPk(decodedToken.id);

    if (!user) {
      return res.status(401).json({ message: 'Invalid or expired access token' });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token", error: error.message });
  }
};

module.exports = authenticate;
