# Feria 16 de Julio — Programación Web I

Sitio web demostrativo de comercio electrónico inspirado en la Feria 16 de Julio de El Alto, Bolivia. Adaptación del proyecto original en React a HTML, CSS y JavaScript puro, sin dependencias de ejecución ni proceso de compilación.

## Propósito
Mostrar cinco sectores comerciales, quince puestos y 177 productos con sus fotografías, precios referenciales y un carrito general. Permitir además preparar una solicitud de registro de una tienda mediante WhatsApp. No realiza pagos ni registra pedidos en un servidor.

## Ejecución local
1. Abrir la carpeta del proyecto en Visual Studio Code.
2. Abrir `index.html` y pulsar **Go Live** (Live Server).
3. Navegar por los sectores, entrar a un puesto y probar el carrito y el formulario.

No se necesita instalar Node.js, React, Vite ni paquetes para ejecutar el sitio. Se usa un servidor local porque los archivos JavaScript emplean módulos ES. Las fuentes tipográficas externas requieren conexión; si no están disponibles, se utiliza una fuente sans-serif alternativa.

## Organización
- `index.html`: portada y enlaces de los cinco sectores.
- `puestos/`: quince páginas HTML de catálogos.
- `contacto.html`: formulario de registro de puestos.
- `404.html`: página de error de ejemplo.
- `style.css`: estilos andinos originales y reglas responsivas.
- `script.js`: eventos, actualización del carrito y formulario.
- `data/`: catálogo para cálculos, funciones de carrito y datos de contacto.
- `Imagenes/`: recursos visuales originales.
- `pruebas/`: pruebas de lógica opcionales (requieren Node.js moderno; ejecutar `node --test pruebas/logica.test.mjs`).

## Pruebas de funcionamiento

Se realizaron pruebas de funcionamiento y usabilidad del sitio web mediante Live Server.

- Visualización en computadora, celular y tablet mediante simulación.
- Adaptación de textos, imágenes y elementos visuales.
- Navegación entre sectores y puestos comerciales.
- Incorporación y eliminación de productos del carrito.
- Cálculo automático de cantidades e importes.
- Conservación del carrito durante la navegación.
- Visualización y llenado del formulario de contacto.
- Control de versiones mediante Git.
- Almacenamiento del proyecto en un repositorio privado de GitHub.

Las pruebas realizadas permitieron comprobar el funcionamiento de las principales características del sitio web.

## Repositorio y ejecución

El código fuente del proyecto se encuentra almacenado en un repositorio privado de GitHub, utilizando Git como herramienta de control de versiones.

El sitio web puede ejecutarse mediante Live Server y fue desarrollado con fines académicos y demostrativos.
