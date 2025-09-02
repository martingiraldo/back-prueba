const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: {type: String, required: true, unique: true, lowercase: true, trim: true},
        password: {type: String, required: true, minlength: 6},
        active: { type: Boolean, default: true},
        role: { type: String },
        permissions: { type: [String], default: []},
    },
    { timestamps: true }
);
UserSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model('users', UserSchema)
