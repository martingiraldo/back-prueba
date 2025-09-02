const mongoose = require('mongoose')

const machineSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, required: true },
    status: { type: String, required: true },
    location: { type: String, required: true },
    lastMaintenance: { type: Date, required: true },
    nextMaintenance: { type: String, required: false },
    model: { type: Number, required: true },
    serialNumber: { type: Number,  unique: true, required: true},
    client: { type: String, required: true },
    operatingHours: { type: Number, required: true },
    description: { type: String, required: true }
}, { timestamps: true })

machineSchema.index({ serialNumber: 1 }, { unique: true });

module.exports = mongoose.model('machines', machineSchema)
