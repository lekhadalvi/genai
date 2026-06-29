
const { Router } = require("express");
const { loginController, registerController, logoutController, getmeController } = require("../controller/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");
const { authLimiter, authSlowDown } = require("../middleware/rateLimit.middleware");
const { validateBody } = require("../middleware/validate.middleware");
const { registerSchema, loginSchema } = require("../validators/auth.validator");


const authRouter = Router();

authRouter.post('/login', authLimiter, authSlowDown, validateBody(loginSchema), loginController);
authRouter.post('/register', authLimiter, authSlowDown, validateBody(registerSchema), registerController);
authRouter.post('/logout', authMiddleware, logoutController);
authRouter.get('/getme',authMiddleware, getmeController);

module.exports = authRouter;
