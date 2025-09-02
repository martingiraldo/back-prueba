const express = require('express')
const router = express.Router()
const sparepartsController = require('../controllers/sparepartsController')

router.get('/', sparepartsController.getAllSpareparts)
router.post('/', sparepartsController.createSparepart)
router.get('/:id', sparepartsController.getSpareparts)
router.delete('/:id', sparepartsController.deleteSpareparts)

module.exports = router
