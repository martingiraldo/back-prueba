const mongoose = require('mongoose')

const MaintenanceWizardSchema = new mongoose.Schema(
  {
    maintenanceData: {
      machineId: { type: mongoose.Schema.Types.ObjectId, required: true },
      machineName: { type: String, required: true, trim: true },
      taskType: {
        type: String,
        enum: ['preventive', 'corrective', 'emergency'],
        required: true,
      },
      description: { type: String, required: true, trim: true },
      scheduledDate: { type: Date, required: true },
      estimatedDuration: { type: Number, required: true },
      priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical'],
        required: true,
      },
      technician: {
        _id: { type: mongoose.Schema.Types.ObjectId, required: true },
        name: { type: String, required: true, trim: true },
      },
      location: { type: String, required: true, trim: true },
      notes: { type: String, trim: true },
    },

    spareParts: [
      {
        name: { type: String, required: true, trim: true },
        partNumber: { type: String, required: true, trim: true },
        quantity: { type: Number, required: true, min: 0 },
        unitCost: { type: Number, required: true, min: 0 },
        supplier: { type: String, required: true, trim: true },
      },
    ],

    status: {
      workedHours: { type: Number, min: 0, default: 0 },
      observations: { type: String, trim: true, default: '' },      
      state: {
        type: String,
        enum: ['open', 'closed'],             
        default: 'open',
      },
    },

    totalCost: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('maintenance', MaintenanceWizardSchema);
