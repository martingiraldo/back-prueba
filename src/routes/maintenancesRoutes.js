const express = require('express')
const router = express.Router()
const maintenancesController = require('../controllers/maintenancesController')

router.get('/', maintenancesController.getAllMaintenance)
router.post('/', maintenancesController.createMaintenance)
router.patch('/:id/status', maintenancesController.updateStatus)
router.get('/:id', maintenancesController.getMaintenance)

module.exports = router
