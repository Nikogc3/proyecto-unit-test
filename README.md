## Simulación de Carrito de Compras
Este proyecto es una aplicación web de catálogo de productos con carrito de compras, desarrollada siguiendo principios de programación funcional y con un enfoque en pruebas unitarias.

## Cómo ejecutar el proyecto
Descarga o clona el repositorio.

Asegúrate de tener instalado Node.js.

Ejecuta npm install para instalar las dependencias de prueba (Jest y JSDOM).

Abre index.html en tu navegador (puedes usar la extensión Live Server en VS Code).

## Pruebas y Cobertura
Para ejecutar las pruebas y generar el reporte de cobertura, usa los siguientes comandos:

Correr pruebas: npm test

Generar reporte de cobertura: npm run test:coverage

El reporte detallado se generará en la carpeta /reporte_cobertura/lcov-report/index.html.

## Investigación Técnica
### 1. ¿Cómo se mide la cobertura en JavaScript?
La cobertura de código se mide rastreando qué partes del código fuente se ejecutan realmente mientras se corren las pruebas unitarias. El proceso consta de tres etapas:

Instrumentación: La herramienta de cobertura inserta contadores invisibles en cada línea, función y rama lógica del código.

Ejecución: Se ejecutan las pruebas programadas (ej. con Jest).

Recolección: Al finalizar, se suman los contadores para determinar qué líneas fueron ejecutadas y cuáles no.

### 2. ¿Qué significa cada tipo de cobertura?
Functions: Mide si cada función definida en el código ha sido llamada al menos una vez.

Lines: Porcentaje de líneas físicas de código que se ejecutaron.

Statements: Porcentaje de sentencias o instrucciones ejecutadas (una línea puede contener múltiples sentencias).

Branches: Mide si se han probado todos los caminos posibles en estructuras lógicas, como ambos lados de un if/else o un operador ternario.

### 3. Herramientas utilizadas
Jest: Framework de pruebas de JavaScript que permite ejecutar tests de forma rápida y sencilla.

Istanbul: El motor interno de Jest que se encarga de realizar la instrumentación y generar los reportes de cobertura.

JSDOM: Biblioteca que simula el entorno de un navegador (DOM) dentro de Node.js, permitiendo testear interacciones con HTML sin abrir un navegador real.

### 4. Configuración de Umbrales (Thresholds)
Los umbrales permiten establecer un porcentaje mínimo de cobertura para que el proyecto pase las pruebas de calidad. Se configuran en el archivo package.json de la siguiente manera:
``` JSON
"jest": {
  "coverageThreshold": {
    "global": {
      "branches": 60,
      "functions": 60,
      "lines": 60,
      "statements": 60
    }
  }
}
```

## Profundización: JSDOM en el entorno de pruebas
### 1. ¿Qué es JSDOM?
JSDOM es una implementación de JavaScript puro de los estándares web (HTML, DOM y Canvas) diseñada para ser utilizada con Node.js. En esencia, es una biblioteca que emula un navegador web dentro de la consola, permitiendo que herramientas como Jest entiendan qué es un document, un button o un addEventListener sin necesidad de abrir Chrome o Firefox.

### 2. ¿Para qué sirve?
Su función principal es permitir las pruebas de integración y pruebas de UI. Sirve para:

Manipulación de elementos: Crear, eliminar o modificar etiquetas HTML mediante JavaScript.

Simulación de eventos: Probar si un botón ejecuta la función correcta al recibir un click.

Persistencia de estado: Validar que el HTML se actualice correctamente cuando los datos del carrito cambian.

### 3. Integración en las pruebas
En este proyecto, JSDOM se integra mediante la configuración de Jest en el archivo package.json usando el entorno testEnvironment: "jsdom". Esto habilita las variables globales del navegador en todos los archivos de prueba.

### 4. Demostración de prueba con JSDOM
En el archivo logica.test.js, se incluyen pruebas que demuestran el uso de JSDOM al manipular el cuerpo del documento (document.body):


``` JS
test('Debe inyectar el mensaje de vacío en el contenedor del carrito', () => {
    document.body.innerHTML = '<div id="lista-carrito"></div>';
    const contenedor = document.getElementById('lista-carrito');
    
    const carritoPrueba = [];
    if (carritoPrueba.length === 0) {
        contenedor.innerHTML = '<p>El carrito está vacío</p>';
    }

    expect(contenedor.innerHTML).toBe('<p>El carrito está vacío</p>');
});
```

En esta prueba, JSDOM nos permite usar getElementById y innerHTML, funciones que normalmente no existen en Node.js, para asegurar que la interfaz responda al estado del carrito.

## Reflexión sobre la Cobertura de Código
Durante el desarrollo de las pruebas unitarias, se identificaron diferentes niveles de complejidad según la responsabilidad de cada archivo:

### 1. La facilidad de las Funciones Puras (logica.js)
Lograr una cobertura del 100% en la lógica de negocio fue un proceso directo y eficiente. Esto se debe a la aplicación de Programación Funcional:

Al no depender de variables globales ni del estado del navegador, las funciones reciben datos, los procesan y retornan un resultado predecible.

Esto permitió testear cada "rama" (branch) lógica, como los casos donde un producto ya existe en el carrito frente a cuando es nuevo, sin interferencias externas.

### 2. El reto de la manipulación del DOM (app.js)
Esta fue la parte más difícil de cubrir por las siguientes razones:

Dependencia del Entorno: app.js interactúa directamente con el HTML y el localStorage, elementos que no existen de forma nativa en Node.js.

Uso de JSDOM: Fue necesario configurar un entorno simulado para que Jest pudiera "leer" los botones y contenedores, lo que añade una capa de complejidad a la configuración inicial.

Efectos Secundarios: Al ser funciones que modifican el estado visual, requieren pruebas de integración más robustas que las simples pruebas unitarias de lógica.

### 3. Conclusión de la Arquitectura
La dificultad encontrada en app.js comparada con la simplicidad de logica.js demuestra la importancia de una separación clara de responsabilidades. Mantener la lógica de negocio aislada permite que el núcleo de la aplicación sea robusto, fácil de mantener y, sobre todo, totalmente verificable mediante pruebas automatizadas.