// Rutas iniciales para registros de exempleados

const express = require('express');
const router = express.Router();

// Lista temporal de registros en memoria
const registros = [];

// Obtener todos los registros
router.get('/', (req, res) => {
  res.json({
    message: 'Lista de registros',
    data: registros
  });
});

// Crear un nuevo registro
router.post('/', (req, res) => {
  const {
    cedula,
    fechaSalida,
    motivoSalida,
    comentario,
    empresa
  } = req.body;

  if (!cedula || !fechaSalida || !motivoSalida || !empresa) {
    return res.status(400).json({
      error: 'Faltan campos obligatorios'
    });
  }

  const cedulaExiste = registros.find((registro) => registro.cedula === cedula);

  if (cedulaExiste) {
    return res.status(400).json({
      error: 'La cédula ya existe en el sistema'
    });
  }

  const nuevoRegistro = {
    id: registros.length + 1,
    cedula,
    fechaSalida,
    motivoSalida,
    comentario: comentario || '',
    empresa,
    estado: 'Pendiente',
    creadoEn: new Date().toISOString()
  };

  registros.push(nuevoRegistro);

  res.status(201).json({
    message: 'Registro creado correctamente',
    data: nuevoRegistro
  });
});

module.exports = router;
