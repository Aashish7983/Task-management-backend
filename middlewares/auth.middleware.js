const jwt = require("jsonwebtoken");
const { RegisterUser } = require("../models");

const tokenVerify = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Token missing",
    });
  }

  jwt.verify(token, "aaaa", async (err, decoded) => {
    if (err) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token",
      });
    }
    // req.body.userId = decoded.userId;
    const userId = decoded.userId;
    const user = await RegisterUser.findByPk(userId)
    console.log("user is ", user)
    if(!user){
        return res.status(401).json({
        success: false,
        message: "Invalid user or user not found",
      });
    }
    console.log(decoded)
    req.user = decoded;
    next();
  });
};

module.exports = { tokenVerify };
