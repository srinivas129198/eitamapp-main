const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // Will be hashed with bcrypt
    role: { type: String, enum: ['admin', 'employee'], default: 'employee' }
});
module.exports = mongoose.model('User', UserSchema);