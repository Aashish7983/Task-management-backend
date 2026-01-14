const UserController = require('../controller/userRegister.controller')
const LoginController = require('../controller/login.controller')
const express = require('express');
const userRouter = express.Router();


userRouter.post('/register', UserController.RegisterUser);
userRouter.get('/allUsers', UserController.allUsers)

userRouter.post('/login', LoginController.userLogin);
userRouter.post('/logout', LoginController.userLogout)

module.exports = userRouter
