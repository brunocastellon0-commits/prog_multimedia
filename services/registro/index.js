const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/paises', require('./routes/pais.routes'));
app.use('/api/ciudades', require('./routes/ciudad.routes'));
app.use('/api/contactos', require('./routes/contacto.routes'));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'API de Veterinaria funcionando' });
});

// Manejo de errores 404 - Middleware sin ruta al final
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

module.exports = app;