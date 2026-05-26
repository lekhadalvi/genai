const { Router } = require("express");
const { loginController, registerController } = require("../controllers/auth.controller");


const authRouter = Router()

authRouter.post("/login/:id",loginController)
authRouter.post('/register',registerController)

module.exports = authRouter