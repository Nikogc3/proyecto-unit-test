# Simulación de Carrito de Compras

Este proyecto es una aplicación web de catálogo de productos con carrito de compras, desarrollada siguiendo principios de **programación funcional** y con un enfoque en **pruebas unitarias**.

## Cómo ejecutar el proyecto
1. Descarga o clona el repositorio.
2. Asegúrate de tener instalado [Node.js](https://nodejs.org/).
3. Ejecuta `npm install` para instalar las dependencias de prueba (Jest).
4. Abre `index.html` en tu navegador (puedes usar la extensión *Live Server* en VS Code).

## Pruebas y Cobertura
Para ejecutar las pruebas y generar el reporte de cobertura, usa los siguientes comandos:

- **Correr pruebas:** `npm test`
- **Generar reporte de cobertura:** `npm run test:coverage`

El reporte detallado se generará en la carpeta `/reporte_cobertura/lcov-report/index.html`.

## Investigación Técnica

### 1. ¿Qué es JSDOM?
Es una biblioteca que simula el entorno de un navegador (DOM) dentro de Node.js. Permite que Jest pueda interactuar con elementos como `document.getElementById` o simular clicks en botones sin necesidad de abrir un navegador real.

### 2. Cobertura de Código (Code Coverage)
Mide cuánto de nuestro código ha sido ejecutado por las pruebas unitarias:
- **Functions:** Porcentaje de funciones ejecutadas.
- **Lines:** Porcentaje de líneas de código probadas.
- **Statements:** Porcentaje de sentencias o instrucciones ejecutadas.
- **Branches:** Porcentaje de caminos tomados en estructuras lógicas (if/else, switch).

### 3. Herramientas utilizadas
- **Jest:** Framework de pruebas.
- **Istanbul:** Herramienta interna de Jest para medir cobertura.

## 🧠 Reflexión sobre la cobertura
La parte más difícil de cubrir fue la **manipulación del DOM** en `app.js`, ya que requiere configurar eventos y estados globales. Por el contrario, la **lógica de negocio** en `logica.js` fue sencilla de cubrir al 100% gracias al uso de funciones puras, lo cual demuestra que separar la lógica de la interfaz facilita enormemente el mantenimiento del software.