const { loginUser } = require("../services/login.service");
const jwt = require("jsonwebtoken");
const userLogin = async (req, res) => {
  try {
    const user = await loginUser(req.body);
    const token = jwt.sign({ userId: user.id }, "aaaa", { expiresIn: "1h" });
    res.status(200).json({
      success: true,
      message: "User logged in",
      token: token,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "user login failed",
    });
  }
};

const userLogout = (req, res) => {
    try {
        res.status(200).json({
            success:true,
            message:"user logged out succesfully "
        })
    } catch (error) {
        res.status(401).json({
            message:"something went wrong"|| error.message
        })
    }
};

module.exports = { userLogin, userLogout };
