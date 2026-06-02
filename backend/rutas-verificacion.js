// Rutas iniciales para verificación de registros

const express = require('express');
const router = express.Router();

// Verificar un registro
router.patch('/:id/verificar', (req, res) => {
  const { id } = req.params;
  const { comentarioMVP } = req.body;

  res.json({
    message: 'Registro verificado correctamente',
    id,
    estado: 'Verificado',
    comentarioMVP: comentarioMVP || ''
  });
});

// Rechazar un registro
router.patch('/:id/rechazar', (req, res) => {
  const { id } = req.params;
  const { comentarioMVP } = req.body;

  res.json({
    message: 'Registro rechazado correctamente',
    id,
    estado: 'Rechazado',
    comentarioMVP: comentarioMVP || ''
  });
});

// Marcar como requiere revisión
router.patch('/:id/requiere-revision', (req, res) => {
  const { id } = req.params;
  const { comentarioMVP } = req.body;

  res.json({
    message: 'Registro marcado como requiere revisión',
    id,
    estado: 'Requiere revisión',
    comentarioMVP: comentarioMVP || ''
  });
});

module.exports = router;
