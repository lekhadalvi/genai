
const { Router } = require("express");
const { loginController, registerController, logoutController, getmeController } = require("../controller/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");


const authRouter = Router();

authRouter.post('/login', loginController);
authRouter.post('/register', registerController);
authRouter.post('/logout', logoutController);
authRouter.get('/getme',authMiddleware, getmeController);

module.exports = authRouter;
