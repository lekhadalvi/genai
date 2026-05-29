/**
 * @file app.js
 * @description Express application setup. Configures global middleware
 * (CORS, JSON body parsing, cookie parsing), connects route handlers, and
 * exports the configured `app` instance so it can be started by `server.js`.
 * @module app
 */

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const authRouter = require('./routes/auth.routes');
require('dotenv').config();

/**
 * The Express application instance.
 * @type {import('express').Express}
 */
const app = express();

/**
 * Enable Cross-Origin Resource Sharing (CORS).
 * `origin: true` reflects the request's origin, allowing requests from any
 * domain — useful in development so the frontend can call this API.
 */
app.use(cors({
    origin: true
}));

/**
 * Parse incoming request bodies with a JSON payload into `req.body`.
 * NOTE: must be invoked as `express.json()` (a function call) — passing the
 * reference `express.json` registers the factory itself, not the middleware.
 */
app.use(express.json());

/**
 * Parse `Cookie` headers and populate `req.cookies` — used for reading
 * auth tokens stored in cookies.
 */
app.use(cookieParser());

/**
 * Authentication routes.
 * @route /auth/api - Base path for all authentication endpoints
 *   (e.g. POST /auth/api/login, POST /auth/api/register).
 */
app.use('/auth/api', authRouter);

/**
 * Export the configured Express app for the HTTP server entry point.
 * @exports app
 */
module.exports = app;
