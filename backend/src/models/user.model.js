
const mongoose = require('mongoose');
const { lekha } = require('../reusecode/reuse');

const userSchema = new mongoose.Schema({
    username: {
        ...lekha("username")
    },
    email: {
        ...lekha("email"),
        unique: true,
        lowercase: true,
    },
    password: {
        ...lekha("password")
    }
}, { timestamps: true });


module.exports = mongoose.model('User', userSchema);
