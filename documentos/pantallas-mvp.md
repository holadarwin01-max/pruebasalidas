# Pantallas del MVP

## Pantallas públicas

### Login

Permite que un usuario ingrese con su correo y contraseña.

Campos:

- Correo electrónico
- Contraseña

Acciones:

- Iniciar sesión
- Ir a registro
- Recuperar contraseña

### Registro

Permite que un usuario solicite acceso si pertenece a una empresa aprobada.

Campos:

- Nombre
- Correo electrónico
- Empresa
- Contraseña
- Confirmar contraseña

Reglas:

- Solo se permite el registro si la empresa está aprobada.
- El correo debe pertenecer al dominio autorizado de la empresa.
- El usuario inicia como pendiente o activo según la configuración del sistema.

### Recuperar contraseña

Permite solicitar un enlace de recuperación por correo electrónico.

Campos:

- Correo electrónico

Acciones:

- Enviar enlace de recuperación

## Pantallas para User

### Panel principal

Muestra un resumen de los registros de la empresa.

Datos:

- Total de registros
- Pendientes
- Verificados
- Rechazados
- Requieren revisión

### Nuevo registro

Permite registrar un exempleado.

Campos:

- Cédula
- Fecha de salida
- Motivo de salida
- Comentario adicional

Reglas:

- La cédula debe ser única en todo el sistema.
- El motivo debe estar dentro de la lista permitida.
- El registro se crea con estado Pendiente.

### Mis registros

Permite ver los registros creados por la empresa del usuario.

Columnas:

- Cédula
- Fecha de salida
- Motivo
- Estado
- Fecha de creación

## Pantallas para MVP

### Panel MVP

Muestra todos los registros del sistema.

Datos:

- Total de registros
- Pendientes
- Verificados
- Rechazados
- Requieren revisión

### Registros pendientes

Lista los registros pendientes de verificación.

Columnas:

- Cédula
- Empresa
- Fecha de salida
- Motivo
- Fecha de creación

### Detalle del registro

Permite revisar un registro específico.

Datos:

- Cédula
- Empresa que reporta
- Fecha de salida
- Motivo
- Comentario del User
- Estado actual

Acciones:

- Verificar
- Rechazar
- Marcar como requiere revisión
- Agregar comentario del MVP

### Empresas

Permite administrar empresas aprobadas.

Acciones:

- Crear empresa
- Aprobar empresa
- Desactivar empresa

### Motivos de salida

Permite administrar los motivos disponibles.

Acciones:

- Crear motivo
- Editar motivo
- Activar o desactivar motivo
