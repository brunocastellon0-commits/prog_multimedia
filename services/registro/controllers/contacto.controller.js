const db = require('../config/database');

// Obtener todos los contactos
exports.getAllContactos = (req, res) => {
  const query = `
    SELECT 
      c.*,
      p.nombre_pais,
      ci.nombre_ciudad
    FROM contactos c
    INNER JOIN pais p ON c.idpais = p.idpais
    INNER JOIN ciudad ci ON c.idciudad = ci.idciudad
    ORDER BY c.nombre
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error al obtener contactos:', err);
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

// Obtener contacto por ID
exports.getContactoById = (req, res) => {
  const { id } = req.params;
  const query = `
    SELECT 
      c.*,
      p.nombre_pais,
      ci.nombre_ciudad
    FROM contactos c
    INNER JOIN pais p ON c.idpais = p.idpais
    INNER JOIN ciudad ci ON c.idciudad = ci.idciudad
    WHERE c.idcontacto = ?
  `;
  
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al obtener contacto:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado'
      });
    }
    
    res.json({
      success: true,
      data: results[0]
    });
  });
};

// Crear nuevo contacto
exports.createContacto = (req, res) => {
  const { email, telefono, nombre, descripcion, idpais, idciudad } = req.body;
  
  if (!email || !nombre || !idpais || !idciudad) {
    return res.status(400).json({
      success: false,
      message: 'Email, nombre, país y ciudad son campos requeridos'
    });
  }
  
  const query = `
    INSERT INTO contactos (email, telefono, nombre, descripcion, idpais, idciudad) 
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  
  db.query(query, [email, telefono, nombre, descripcion, idpais, idciudad], (err, results) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({
          success: false,
          message: 'El email ya está registrado'
        });
      }
      console.error('Error al crear contacto:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    res.status(201).json({
      success: true,
      message: 'Contacto creado exitosamente',
      data: { 
        idcontacto: results.insertId, 
        email, telefono, nombre, descripcion, idpais, idciudad 
      }
    });
  });
};

// Actualizar contacto
exports.updateContacto = (req, res) => {
  const { id } = req.params;
  const { email, telefono, nombre, descripcion, idpais, idciudad } = req.body;
  
  if (!email || !nombre || !idpais || !idciudad) {
    return res.status(400).json({
      success: false,
      message: 'Email, nombre, país y ciudad son campos requeridos'
    });
  }
  
  const query = `
    UPDATE contactos 
    SET email = ?, telefono = ?, nombre = ?, descripcion = ?, idpais = ?, idciudad = ? 
    WHERE idcontacto = ?
  `;
  
  db.query(query, [email, telefono, nombre, descripcion, idpais, idciudad, id], (err, results) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({
          success: false,
          message: 'El email ya está registrado'
        });
      }
      console.error('Error al actualizar contacto:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    if (results.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'Contacto actualizado exitosamente'
    });
  });
};

// Eliminar contacto
exports.deleteContacto = (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM contactos WHERE idcontacto = ?';
  
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al eliminar contacto:', err);
      return res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
    
    if (results.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'Contacto eliminado exitosamente'
    });
  });
};

// Buscar contactos
exports.searchContactos = (req, res) => {
  const { term } = req.params;
  const query = `
    SELECT 
      c.*,
      p.nombre_pais,
      ci.nombre_ciudad
    FROM contactos c
    INNER JOIN pais p ON c.idpais = p.idpais
    INNER JOIN ciudad ci ON c.idciudad = ci.idciudad
    WHERE c.nombre LIKE ? OR c.email LIKE ? OR c.telefono LIKE ?
    ORDER BY c.nombre
  `;
  
  const searchTerm = `%${term}%`;
  
  db.query(query, [searchTerm, searchTerm, searchTerm], (err, results) => {
    if (err) {
      console.error('Error al buscar contactos:', err);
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