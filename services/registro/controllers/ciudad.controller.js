const db = require('../config/database');

// Obtener todas las ciudades
exports.getAllCiudades = (req, res) => {
  const query = `
    SELECT c.*, p.nombre_pais 
    FROM ciudad c 
    INNER JOIN pais p ON c.idpais = p.idpais 
    ORDER BY c.nombre_ciudad
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error al obtener ciudades:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    res.json({
      success: true,
      data: results
    });
  });
};

// Obtener ciudad por ID
exports.getCiudadById = (req, res) => {
  const { id } = req.params;
  const query = `
    SELECT c.*, p.nombre_pais 
    FROM ciudad c 
    INNER JOIN pais p ON c.idpais = p.idpais 
    WHERE c.idciudad = ?
  `;
  
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al obtener ciudad:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Ciudad no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: results[0]
    });
  });
};

// Obtener ciudades por país
exports.getCiudadesByPais = (req, res) => {
  const { idpais } = req.params;
  const query = 'SELECT * FROM ciudad WHERE idpais = ? ORDER BY nombre_ciudad';
  
  db.query(query, [idpais], (err, results) => {
    if (err) {
      console.error('Error al obtener ciudades por país:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    res.json({
      success: true,
      data: results
    });
  });
};

// Crear nueva ciudad
exports.createCiudad = (req, res) => {
  const { nombre_ciudad, idpais } = req.body;
  
  if (!nombre_ciudad || !idpais) {
    return res.status(400).json({
      success: false,
      message: 'El nombre de la ciudad y el ID del país son requeridos'
    });
  }
  
  const query = 'INSERT INTO ciudad (nombre_ciudad, idpais) VALUES (?, ?)';
  
  db.query(query, [nombre_ciudad, idpais], (err, results) => {
    if (err) {
      console.error('Error al crear ciudad:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    res.status(201).json({
      success: true,
      message: 'Ciudad creada exitosamente',
      data: { idciudad: results.insertId, nombre_ciudad, idpais }
    });
  });
};

// Actualizar ciudad
exports.updateCiudad = (req, res) => {
  const { id } = req.params;
  const { nombre_ciudad, idpais } = req.body;
  
  if (!nombre_ciudad || !idpais) {
    return res.status(400).json({
      success: false,
      message: 'El nombre de la ciudad y el ID del país son requeridos'
    });
  }
  
  const query = 'UPDATE ciudad SET nombre_ciudad = ?, idpais = ? WHERE idciudad = ?';
  
  db.query(query, [nombre_ciudad, idpais, id], (err, results) => {
    if (err) {
      console.error('Error al actualizar ciudad:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    if (results.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Ciudad no encontrada'
      });
    }
    
    res.json({
      success: true,
      message: 'Ciudad actualizada exitosamente'
    });
  });
};

// Eliminar ciudad
exports.deleteCiudad = (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM ciudad WHERE idciudad = ?';
  
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al eliminar ciudad:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    if (results.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Ciudad no encontrada'
      });
    }
    
    res.json({
      success: true,
      message: 'Ciudad eliminada exitosamente'
    });
  });
};