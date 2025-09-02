const mongoose = require('mongoose');

exports.connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('MongoDB Atlas conectado');

    // Importar todos los modelos aquí
    require('../models/machine');


    // Asegurar que se crean los índices
    await mongoose.connection.db.admin().ping(); // test conexión
    await Promise.all(
      Object.values(mongoose.models).map((model) => model.init())
    );

    console.log('Índices inicializados en todos los modelos');
  } catch (err) {
    console.error('Error MongoDB:', err);
    process.exit(1);
  }
};
