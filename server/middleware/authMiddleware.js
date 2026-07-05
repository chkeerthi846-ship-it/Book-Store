const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  // Check if Authorization header exists
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {

    try {

      // Get Token
      token = req.headers.authorization.split(" ")[1];

      // Verify Token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find User
      req.user = await User.findById(decoded.id).select("-password");

      next();

    } catch (error) {

      return res.status(401).json({
        message: "Not Authorized, Invalid Token",
      });

    }

  }

  if (!token) {

    return res.status(401).json({
      message: "No Token, Authorization Denied",
    });

  }
};

module.exports = protect;