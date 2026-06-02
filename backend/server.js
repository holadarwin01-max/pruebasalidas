// Servidor inicial del proyecto pruebasalidas
// Aplicación: xempleados-verificacion-app

const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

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
