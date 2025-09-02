const Maintenance = require('../models/maintenances')

exports.findAll = async () => await Maintenance.find()

exports.create = async (data) => {
    try {
        const maintenance = new Maintenance(data)
        return await maintenance.save()
    } catch (error) {
        console.log(error);

    }
}
exports.statusMaintenance = async (maintenance) => {
    try {
        // Guarda el documento existente actualizado
        return await maintenance.save();
    } catch (error) {
        console.log(error);
        throw error;
    }
}


exports.findMaintenanceById = async (id) => {
    return await Maintenance.findById(id);
};