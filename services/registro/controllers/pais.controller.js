const db = require('../config/database');

// Obtener todos los países
exports.getAllPaises = (req, res) => {
  const query = 'SELECT * FROM pais ORDER BY nombre_pais';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error al obtener países:', err);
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

// Obtener país por ID
exports.getPaisById = (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM pais WHERE idpais = ?';
  
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al obtener país:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'País no encontrado'
      });
    }
    
    res.json({
      success: true,
      data: results[0]
    });
  });
};

// Crear nuevo país
exports.createPais = (req, res) => {
  const { nombre_pais } = req.body;
  
  if (!nombre_pais) {
    return res.status(400).json({
      success: false,
      message: 'El nombre del país es requerido'
    });
  }
  
  const query = 'INSERT INTO pais (nombre_pais) VALUES (?)';
  
  db.query(query, [nombre_pais], (err, results) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({
          success: false,
          message: 'El país ya existe'
        });
      }
      console.error('Error al crear país:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    res.status(201).json({
      success: true,
      message: 'País creado exitosamente',
      data: { idpais: results.insertId, nombre_pais }
    });
  });
};

// Actualizar país
exports.updatePais = (req, res) => {
  const { id } = req.params;
  const { nombre_pais } = req.body;
  
  if (!nombre_pais) {
    return res.status(400).json({
      success: false,
      message: 'El nombre del país es requerido'
    });
  }
  
  const query = 'UPDATE pais SET nombre_pais = ? WHERE idpais = ?';
  
  db.query(query, [nombre_pais, id], (err, results) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({
          success: false,
          message: 'El país ya existe'
        });
      }
      console.error('Error al actualizar país:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    if (results.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'País no encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'País actualizado exitosamente'
    });
  });
};

// Eliminar país
exports.deletePais = (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM pais WHERE idpais = ?';
  
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al eliminar país:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    if (results.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'País no encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'País eliminado exitosamente'
    });
  });
};