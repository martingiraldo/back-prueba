require('dotenv').config()
const express = require('express')
const cors = require('cors') 
const db = require('./config/db')
const machineRoutes = require('./routes/machineRoutes')
const userRoutes = require('./routes/userRoutes')
const sparepartRoutes = require('./routes/sparepartsRoutes')
const maintenancesRoutes = require('./routes/maintenancesRoutes')

const app = express()

app.use(cors({
  origin: 'http://localhost:4200'
}))

app.use(express.json())
app.use('/api/machines', machineRoutes)
app.use('/api/user', userRoutes)
app.use('/api/sparepart', sparepartRoutes)
app.use('/api/maintenance', maintenancesRoutes)

db.connect()

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`))
