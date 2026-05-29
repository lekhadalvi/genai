const { Router } = require("express");
const { loginController, registerController } = require("../controller/auth.controller");


const authRouter = Router();

authRouter.post('/login',loginController);
authRouter.post('/register',registerController);



module.exports = authRouter;