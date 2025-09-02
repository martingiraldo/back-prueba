const machineRepository = require('../repositories/machineRepository')

class MachineService {

    async getMachines() {
        try {
            return await machineRepository.findAll()
        } catch (error) {
            console.log(error);
            
        }
    }
    async getMachineNames() {
        try {
            return await machineRepository.getMachineNames()
        } catch (error) {
            console.log(error);
            
        }
    }

    async createMachine(data) {
        await machineRepository.create(data)
    }

    async getMachineById(id) {
        const machine = await machineRepository.findMachineById(id);
        if (!machine) {
            throw new Error("Máquina no encontrada");
        }
        return machine;
    };

    async updateMachine(id, data) {
        // Verificar si la máquina existe
        const machine = await machineRepository.findMachineById(id);
        if (!machine) {
            throw new Error("Máquina no encontrada");
        }

        // Actualizar la máquina
        const updatedMachine = await machineRepository.updateMachine(id, data);
        return updatedMachine;
    };
}
module.exports = new MachineService();
