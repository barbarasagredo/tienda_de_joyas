# 💎 My Precious Spa - API REST

Este proyecto consiste en el desarrollo de una API REST moderna y dinámica para la tienda de joyas My Precious Spa. El objetivo es migrar su antigua aplicación de escritorio a una solución web eficiente que permita la gestión de inventario con funcionalidades avanzadas de filtrado, paginación y seguridad.

## 🚀 Tecnologías Utilizadas
- Node.js & Express: Entorno de ejecución y framework para la creación de la API.
- PostgreSQL: Sistema de gestión de base de datos relacional.
- node-postgres (pg): Driver de conexión para Node.js.
- pg-format: Herramienta para la construcción de consultas SQL dinámicas y seguras.

## 🛠️ Configuración e Instalación
Asegúrate de tener instalados:
- Node.js
- PostgreSQL

1. Ejecuta el siguiente script en tu terminal de psql para crear la base de datos y la tabla de inventario:

```
CREATE DATABASE joyas;
\c joyas;

CREATE TABLE inventario (
    id SERIAL, 
    nombre VARCHAR(50), 
    categoria VARCHAR(50), 
    metal VARCHAR(50), 
    precio INT, 
    stock INT
);

INSERT INTO inventario VALUES
(DEFAULT, 'Collar Heart', 'collar', 'oro', 20000, 2),
(DEFAULT, 'Collar History', 'collar', 'plata', 15000, 5),
(DEFAULT, 'Aros Berry', 'aros', 'oro', 12000, 10),
(DEFAULT, 'Aros Hook Blue', 'aros', 'oro', 25000, 4),
(DEFAULT, 'Anillo Wish', 'aros', 'plata', 30000, 4),
(DEFAULT, 'Anillo Cuarzo Greece', 'anillo', 'oro', 40000, 2);
```

2. Clona este repositorio e instala las dependencias:
```
npm install express pg pg-format
```

## 📡 Endpoints y Uso

1. Inventario General (HATEOAS & Paginación)
Ruta: ``` GET /joyas ```

Permite obtener el inventario completo bajo una estructura de datos HATEOAS, facilitando la navegación entre recursos.

Parámetros Query:

```limits:``` Cantidad de resultados por página.

```page:``` Número de página actual.

```order_by:``` Criterio de ordenamiento (ej. stock_ASC).

Ejemplo de consulta:
http://localhost:3000/joyas?limits=3&page=2&order_by=stock_ASC

2. Filtrado Personalizado

Ruta: ```GET /joyas/filtros```. 

Filtra las joyas según criterios específicos. 
Utiliza consultas parametrizadas para prevenir ataques de SQL Injection.

Parámetros Query:

```precio_min:``` Filtra joyas con precio mayor o igual al valor.

```precio_max:``` Filtra joyas con precio menor o igual al valor.

```categoria:``` Filtra por tipo (collar, aros, anillo).

```metal:``` Filtra por material (oro, plata).

Ejemplo de consulta:
http://localhost:3000/joyas/filtros?precio_min=25000&precio_max=30000&categoria=aros

### 🤖 Desarrollado por 
Barbara Sagredo - 2026 