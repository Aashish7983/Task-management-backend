const bcrypt = require('bcrypt')
const {RegisterUser} = require('../models/userRegister.model')
const addUser = async (payload) => {
    // console.log(payload)
  try {
    const { userName, email, password } = payload;

    if (!userName) throw new Error("Username is required");
    if (!email) throw new Error("email is required");
    if (!password) throw new Error("password is required");

    const hashPassword = await bcrypt.hash(password, 5);
 
    const newUser = await RegisterUser.create({
      userName,
      email,
      password:hashPassword,
    });
    return newUser;
  } catch (error) {
    throw error;
  }
};

const getUsers = async(req, res)=>{
    try{
        const users = RegisterUser.findAll();
        if(!users) throw new Error('Users not found');
        return users;
    }catch(error){
        throw error;
    }
}


module.exports = {addUser, getUsers}