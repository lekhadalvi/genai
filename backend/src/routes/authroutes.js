const express = require('express');
const { loginController, registerController } = require('../controllers/auth.controller');



const authRouter = express.Router()

authRouter.post('/login',loginController)
authRouter.post('register',registerController)

module.exports = authRouter