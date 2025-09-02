const sparepartsService = require('../services/sparepartsService')
class SparepartsController {

  async getAllSpareparts(req, res) {
    try {
      const sparepart = await sparepartsService.getAllSpareparts()
      res.json(sparepart)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  async createSparepart(req, res) {
    try {
      const sparepart = await sparepartsService.createSparepart(req.body)
      res.status(201).json(sparepart)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  async getSpareparts(req, res) {
    try {
      const { id } = req.params;
      const sparepart = await sparepartsService.getSpareparts(id);
      res.json(sparepart);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  };
  async deleteSpareparts(req, res) {
    try {
      const { id } = req.params;
      const sparepart = await sparepartsService.deleteSpareparts(id);
      res.json(sparepart);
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
}

module.exports = new SparepartsController();