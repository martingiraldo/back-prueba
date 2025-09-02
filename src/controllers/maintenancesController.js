const maintenanceService = require('../services/maintenanceService')
class MaintenanceController {

  async getAllMaintenance(req, res) {
    try {
      const maintenance = await maintenanceService.getMaintenance()
      res.json(maintenance)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  async createMaintenance(req, res) {
    try {
      const maintenance = await maintenanceService.createMaintenance(req.body)
      res.status(201).json(maintenance)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }
  async updateStatus(req, res) {
    try {
      const { id } = req.params;
      const statusData = req.body;
      const status = await maintenanceService.updateStatus(id, statusData);
      res.json({ message: 'Status actualizado correctamente', status });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async getMaintenance(req, res) {
    try {
      const { id } = req.params;
      const maintenance = await maintenanceService.getMaintenanceId(id);
      res.json(maintenance);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  };

  // async updateMachine(req, res) {
  //   try {
  //     const { id } = req.params;
  //     const updateData = req.body;

  //     const updatedMachine = await machineService.updateMachine(id, updateData);

  //     res.status(200).json({
  //       message: "Máquina actualizada correctamente",
  //       machine: updatedMachine,
  //     });
  //   } catch (error) {
  //     res.status(400).json({ message: error.message });
  //   }
  // }
  // async getMachineNames(req, res) {
  //   try {
  //     const names = await machineService.getMachineNames();
  //     res.json(names);
  //   } catch (err) {
  //     res.status(500).json({ error: err.message });
  //   }
  // }
}

module.exports = new MaintenanceController();
