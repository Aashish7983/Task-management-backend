const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const LoginUser = sequelize.define("loginUser",{
    email:{
        type:DataTypes.STRING,
        allowNull:false
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false
    }
})

module.exports = {LoginUser}