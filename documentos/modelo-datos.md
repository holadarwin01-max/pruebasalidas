# Modelo de datos

Este documento describe las entidades principales del sistema.

## Empresa

Representa una empresa aprobada para usar la aplicación.

Campos:

- ID
- Nombre
- RNC
- Dominio de correo
- Estado
- Fecha de creación
- Fecha de actualización

Estados posibles:

- Pendiente
- Aprobada
- Rechazada
- Inactiva

## Usuario

Representa una persona que usa el sistema.

Campos:

- ID
- Nombre
- Correo electrónico
- Contraseña encriptada
- Rol
- Empresa
- Estado
- Fecha de creación
- Fecha de actualización

Roles posibles:

- MVP
- User

Estados posibles:

- Pendiente
- Activo
- Inactivo

## Motivo de salida

Representa una razón por la cual una persona salió de una empresa.

Campos:

- ID
- Nombre
- Descripción
- Activo
- Fecha de creación
- Fecha de actualización

## Registro de exempleado

Representa una persona reportada por una empresa.

Campos:

- ID
- Cédula
- Fecha de salida
- Motivo de salida
- Comentario del User
- Empresa que reporta
- Usuario que registra
- Estado
- Usuario MVP que verifica
- Comentario del MVP
- Fecha de creación
- Fecha de verificación
- Fecha de actualización

Estados posibles:

- Pendiente
- Verificado
- Rechazado
- Requiere revisión

## Reglas importantes

- La cédula debe ser única en todo el sistema.
- Solo empresas aprobadas pueden tener usuarios activos.
- Un User solo puede crear registros para su empresa.
- Un User solo puede ver registros de su empresa.
- Un MVP puede ver todos los registros.
- Solo MVP puede verificar registros.
