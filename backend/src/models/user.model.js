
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
    }
}, { timestamps: true });


module.exports = mongoose.model('User', userSchema);
