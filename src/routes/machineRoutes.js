const express = require('express')
const router = express.Router()
const machineController = require('../controllers/machineController')

router.get('/', machineController.getAllMachines)
router.post('/', machineController.createMachine)
router.get('/namesMachines', machineController.getMachineNames);
router.get('/:id', machineController.getMachine)
router.put('/machinesUpdate/:id', machineController.updateMachine)

module.exports = router