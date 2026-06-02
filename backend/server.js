// Servidor inicial del proyecto pruebasalidas
// Aplicación: xempleados-verificacion-app

const express = require('express');
const rutasRegistros = require('./rutas-registros');
const rutasVerificacion = require('./rutas-verificacion');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/registros', rutasRegistros);
app.use('/verificacion', rutasVerificacion);

app.get('/', (req, res) => {
  res.json({
    message: 'API de pruebasalidas funcionando correctamente',
    app: 'xempleados-verificacion-app',
    status: 'ok'
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
