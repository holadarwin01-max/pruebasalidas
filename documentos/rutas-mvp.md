# Rutas del MVP

## Rutas públicas

### /login

Pantalla para iniciar sesión.

### /registro

Pantalla para solicitar registro como User.

### /recuperar-contrasena

Pantalla para recuperar contraseña.

## Rutas para User

### /panel

Panel principal del usuario.

### /panel/nuevo-registro

Formulario para registrar un exempleado.

### /panel/mis-registros

Lista de registros de la empresa del usuario.

### /panel/mis-registros/:id

Detalle de un registro creado por la empresa del usuario.

## Rutas para MVP

### /mvp

Panel principal del usuario MVP.

### /mvp/registros

Lista de todos los registros.

### /mvp/registros/pendientes

Lista de registros pendientes de verificación.

### /mvp/registros/:id

Detalle de un registro para verificar, rechazar o marcar como requiere revisión.

### /mvp/empresas

Administración de empresas aprobadas.

### /mvp/motivos

Administración de motivos de salida.

## Reglas de acceso

- Las rutas públicas no requieren sesión.
- Las rutas de User requieren sesión y rol User.
- Las rutas de MVP requieren sesión y rol MVP.
- User solo puede ver registros de su empresa.
- MVP puede ver todos los registros.
