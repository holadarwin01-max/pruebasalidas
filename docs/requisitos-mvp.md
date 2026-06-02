# Requisitos MVP

## Nombre del proyecto

xempleados-verificacion-app

## Repositorio

pruebasalidas

## Objetivo

Crear una aplicación web para que empresas aprobadas puedan registrar exempleados y que un usuario MVP pueda verificar la información.

## Roles

### MVP

Usuario interno con permisos para:

- Aprobar empresas.
- Ver todos los registros.
- Verificar registros.
- Rechazar registros.
- Marcar registros como requiere revisión.
- Gestionar motivos de salida.

### User

Cliente autorizado con permisos para:

- Registrarse si pertenece a una empresa aprobada.
- Iniciar sesión.
- Recuperar contraseña.
- Registrar exempleados.
- Ver los registros de su empresa.

## Reglas principales

- Solo empresas aprobadas pueden registrar usuarios.
- La cédula debe ser única en todo el sistema.
- User solo puede ver registros de su empresa.
- MVP puede ver todos los registros.
- Solo MVP puede verificar registros.

## Estados de registros

- Pendiente
- Verificado
- Rechazado
- Requiere revisión

## Campos del registro de exempleado

- Cédula
- Fecha de salida
- Motivo de salida
- Comentario adicional
- Empresa que reporta
- Usuario que registra
- Estado
- Comentario del MVP
- Fecha de creación
- Fecha de verificación
