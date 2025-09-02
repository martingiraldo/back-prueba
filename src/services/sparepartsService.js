const sparepartRepository = require('../repositories/sparepartsRepository')

class SparepartsService {

    async getAllSpareparts() {
        return await sparepartRepository.findAll()
    }

    async createSparepart(data) {
        await sparepartRepository.create(data)
    }

    async deleteSpareparts(data) {
        await sparepartRepository.deleteSpareparts(data)
    }

    async getSpareparts(id) {
        const user = await sparepartRepository.findSparepartById(id);
        if (!user) {
            throw new Error("Repuesto no encontrado");
        }
        return user;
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
module.exports = new SparepartsService();