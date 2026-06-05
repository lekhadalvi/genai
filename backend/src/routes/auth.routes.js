/**
 * @file auth.routes.js
 * @description Authentication route definitions. Maps HTTP endpoints under the
 * `/auth/api` base path (mounted in `app.js`) to their controller handlers.
 * @module routes/auth
 */

const { Router } = require("express");
const { loginController, registerController, logoutController, getmeController } = require("../controller/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

/**
 * Express router holding all authentication endpoints.
 * @type {import('express').Router}
 */
const authRouter = Router();

/**
 * Log a user in.
 * @route POST /auth/api/login
 * @description Authenticates a user with email + password and issues a session token.
 * @body {string} email
 * @body {string} password
 */
authRouter.post('/login', loginController);

/**
 * Register a new user.
 * @route POST /auth/api/register
 * @description Creates a new user account.
 * @body {string} username
 * @body {string} email
 * @body {string} password
 */
authRouter.post('/register', registerController);
authRouter.post('/logout', logoutController);
authRouter.get('/getme',authMiddleware, getmeController);

/**
 * Export the auth router to be mounted at `/auth/api` in app.js.
 * @exports authRouter
 */
module.exports = authRouter;
