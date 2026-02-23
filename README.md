# Backend NestJS – Cuarta Práctica Integradora
# Curso: Programación Backend – Coderhouse  

## Descripción

Proyecto desarrollado en NestJS como parte de la Cuarta Práctica Integradora.

Este proyecto está basado en los contenidos de:

- Clase 42 – Implementación de Logging con Winston
- Clase 43 – Testing (Unitario e Integración)

El objetivo fue aplicar logging profesional, documentación con Swagger y testing completo dentro de una arquitectura modular.

## Clase 42 – Logging

Se integró Winston como sistema de logging externo a NestJS.

Se configuraron:

- Niveles personalizados:
  - error
  - warn
  - info
  - http
  - debug

- Transportes:
  - Consola
  - logs/errors.log
  - logs/combined.log

## Clase 43 – Testing

Se implementaron dos tipos de testing:

### Unitario (Jest)

Tests para:
- users.service
- users.controller

Ejecutar:

```bash
npm run test
```
### Integración (Mocha + Chai + SuperTest)

Pruebas reales sobre endpoints:

- GET /users
- POST /users

Ejecutar:

```bash
npm run test:mocha
```
## Documentación

Swagger disponible en:

```bash
http://localhost:3000/api
```
Incluye:

- DTOs
- Request bodies
- Responses
- Documentación de endpoints

## Estructura principal
src/
 ├── users/
 ├── config/logger.config.ts
 ├── app.module.ts
 └── main.ts

## Cómo ejecutar

Instalar dependencias:
```bash
npm install
```
Modo desarrollo:

```bash
npm run start:dev
```

# AUTOR: Espeche Ignacio