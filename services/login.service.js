const bcrypt = require("bcrypt");
const { RegisterUser } = require("../models/userRegister.model");
const loginUser = async (payload) => {
  try {
    const { email, password } = payload;
    // console.log(payload);
    if (!email) throw new Error("Email is required");
    // console.log(payload);
    if (!password) throw new Error("Password is required");

    const user = await RegisterUser.findOne({
      where: { email },
    });
    if (!user) throw new Error("user not found");
    const hashPassword = user.password;
    const isPasswordMatch = await bcrypt.compare(password, hashPassword);
    // result == true
    if(!isPasswordMatch){
        throw new Error('Invalid Credential')
    }
    user.password = undefined;
    return user;
  } catch (err) {
    throw err;
  }
};

module.exports = { loginUser };
