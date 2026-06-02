# pruebasalidas
Aplicación web para registrar y verificar información de exempleados reportados por empresas aprobadas.

## Nombre del proyecto

xempleados-verificacion-app

## Roles del sistema

- MVP: usuario interno con permisos para verificar registros y administrar empresas.
- User: cliente autorizado que registra exempleados.

## Reglas principales

- Solo empresas aprobadas pueden registrar usuarios.
- La cédula de cada exempleado debe ser única en todo el sistema.
- Los registros creados por User quedan pendientes de verificación.
- Solo MVP puede verificar, rechazar o marcar registros como requiere revisión.

## Backend

El backend está ubicado en la carpeta `backend`.

### Instalar dependencias

```bash
cd backend
npm install
