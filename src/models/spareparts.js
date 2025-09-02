const mongoose = require('mongoose')

const sparePartSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    partNumber: { type: String, required: true, unique: true },
    quantity: { type: Number, required: true, min: 0 },
    unitCost: { type: Number, required: true, min: 0 },
    supplier: { type: String, required: true, trim: true }
  },
  {
    timestamps: true
  }
);

sparePartSchema.index({ partNumber: 1 }, { unique: true });

module.exports = mongoose.model('spareparts', sparePartSchema)
