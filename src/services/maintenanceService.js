const maintenanceRepository = require('../repositories/maintenancesRepository')

class MaintenanceService {

    async getMaintenance() {
        try {
            return await maintenanceRepository.findAll()
        } catch (error) {
            console.log(error);

        }
    }

    async createMaintenance(data) {
        try {
            await maintenanceRepository.create(data)
        } catch (error) {
            console.log(error);
        }
    }
    async updateStatus(id, statusData) {
        const maintenance = await maintenanceRepository.findMaintenanceById(id);
        if (!maintenance) throw new Error('Mantenimiento no encontrado');

        // Actualizar solo los campos enviados
        if (statusData.workedHours !== undefined) maintenance.status.workedHours = statusData.workedHours;
        if (statusData.observations !== undefined) maintenance.status.observations = statusData.observations;
        if (statusData.state !== undefined) maintenance.status.state = statusData.state;

        // Llamamos al repository para guardar el documento actualizado
        await maintenanceRepository.statusMaintenance(maintenance);

        return maintenance.status;
    }

    async getMaintenanceId(id) {
        const maintenance = await maintenanceRepository.findMaintenanceById(id);
        if (!maintenance) {
            throw new Error("Máquina no encontrada");
        }
        return maintenance;
    };

    // async updateMachine(id, data) {
    //     // Verificar si la máquina existe
    //     const machine = await machineRepository.findMachineById(id);
    //     if (!machine) {
    //         throw new Error("Máquina no encontrada");
    //     }

    //     // Actualizar la máquina
    //     const updatedMachine = await machineRepository.updateMachine(id, data);
    //     return updatedMachine;
    // };
}
module.exports = new MaintenanceService();
