/**
 * @file user.model.js
 * @description Mongoose data model for application users. Defines the schema
 * stored in the `users` collection and is used by the auth controllers to
 * create and look up accounts.
 * @module models/User
 */

const mongoose = require('mongoose');

/**
 * User schema.
 * @typedef {Object} User
 * @property {string} username - Display name for the user. Required.
 * @property {string} email - Unique email address; used as the login identifier. Required.
 * @property {string} password - Hashed password. Required. (Never store plain text.)
 * @property {Date} createdAt - Auto-managed creation timestamp (via `timestamps`).
 * @property {Date} updatedAt - Auto-managed last-update timestamp (via `timestamps`).
 */
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true });

/**
 * The compiled `User` model.
 * NOTE: use `mongoose.model('User', userSchema)` (singular `model`) to compile
 * a model — `mongoose.models('User', ...)` is not a function and will throw.
 * @exports User
 */
module.exports = mongoose.model('User', userSchema);
