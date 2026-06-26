
const mongoose = require('mongoose');
const { reuse } = require('../reusecode/reuse');

const userSchema = new mongoose.Schema({
    username: {
        ...reuse("username")
    },
    email: {
        ...reuse("email"),
        unique: true,
        lowercase: true,
    },
    password: {
        ...reuse("password")
    },
    // Brute-force protection: count consecutive failed logins and, once a
    // threshold is crossed, lock the account until `lockUntil`.
    failedLoginAttempts: {
        type: Number,
        default: 0,
    },
    lockUntil: {
        type: Date,
        default: null,
    }
}, { timestamps: true });

// Convenience flag for "is this account currently in a cooldown window?".
userSchema.virtual("isLocked").get(function () {
    return !!(this.lockUntil && this.lockUntil.getTime() > Date.now());
});


module.exports = mongoose.model('User', userSchema);
