const { addUser, getUsers } = require("../services/userRegister.service");

const RegisterUser = async (req, res) => {
  try {
    const payload = req.body;

    const user = await addUser(payload);
    
    res.status(200).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message || "Something went wrong",
    });
  }
};

const allUsers = async (req, res) => {
  try {
    const users = await getUsers();
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(400).json({
        success:false,
        message:error.message || "something went wrong"
    })
  }
};
module.exports = { RegisterUser, allUsers };
