const machineService = require('../services/machineService')
class MachineController {

  async getAllMachines(req, res) {
    try {
      const machines = await machineService.getMachines()
      res.json(machines)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  async createMachine(req, res) {
    try {
      const machine = await machineService.createMachine(req.body)
      res.status(201).json(machine)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  async getMachine(req, res) {
    try {
      const { id } = req.params;
      const machine = await machineService.getMachineById(id);
      res.json(machine);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  };

  async updateMachine(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const updatedMachine = await machineService.updateMachine(id, updateData);

      res.status(200).json({
        message: "Máquina actualizada correctamente",
        machine: updatedMachine,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
  async getMachineNames(req, res) {
    try {
      const names = await machineService.getMachineNames();
      res.json(names);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new MachineController();
