# DAVRAWEAR

Tienda en línea de ropa urbana (streetwear) para hombre y mujer.
Los clientes buscan sus prendas, eligen su talla, las agregan al carrito y hacen el pedido por WhatsApp.

**Demo:** https://davrawear.netlify.app

> DAVRA nació como un proyecto en HTML, CSS y JavaScript.
> Esta versión es la **reconstrucción completa en Angular**, aplicando lo que aprendí sobre componentes, servicios, rutas, pruebas y trabajo con Git y Jira.

## Funciones

- Catálogo de hombre y mujer con productos de una API (DummyJSON).
- **Buscador** por nombre y **botones de talla** que se combinan en la URL (`/hombre?talla=M&buscar=shirt`).
- Tarjetas de carga (Skeleton) mientras llegan los productos, y mensaje si la API falla.
- **Página de detalle** con descripción, selección de talla y botón para **compartir** la prenda.
- **Carrito** con contador, basurero cuando queda una unidad y opción de vaciarlo con confirmación.
- El carrito se guarda en el navegador (localStorage).
- Formulario de envío con validaciones (celular colombiano).
- Pedido por **WhatsApp** con el resumen de la compra.
- Precios en pesos colombianos (`$ 119.960`).
- Diseño adaptable a celular y PC.

## Tecnologías

- **Angular 22** (componentes standalone, signals, control flow)
- **TypeScript**
- **PrimeNG 22** con tema propio (`DavraTema`)
- **Vitest** para pruebas unitarias
- **Netlify** con despliegue automático y vista previa en cada pull request
- **Jira** (Kanban) para organizar las tareas

## Lo que apliqué

- **Signals:** `signal`, `computed` y `effect`.
- **Servicios** con `inject()` como única fuente de verdad (`Carrito`, `TiendaApi`).
- **Datos remotos** con `httpResource` y un adaptador que traduce la API a mi modelo.
- **Rutas** con parámetros (`/producto/:id`), query params, **lazy loading** y un **guard**.
- **Formularios reactivos** con validaciones.
- **Pruebas unitarias** del carrito y de los componentes.
- **Accesibilidad:** HTML semántico, `alt`, `aria-label` y etiquetas en el formulario.
- **Rendimiento:** imágenes con `NgOptimizedImage` y páginas separadas con lazy loading.

## Forma de trabajo

Cada tarea es un ticket en Jira (`DAVRA-4`, `DAVRA-5`…). Por cada ticket creo una rama, abro un pull request con su descripción, reviso la vista previa de Netlify y hago merge a `main`.

## Cómo correrlo en tu computador

1. Clona el repositorio e instala las dependencias:
   ```bash
   npm install
   ```
2. PrimeNG 22 necesita una llave de licencia (hay una gratuita para estudiantes en primeui.dev).
   Copia `src/app/primeui-license.example.ts` como `src/app/primeui-license.ts` y pon tu llave.
3. Inicia el servidor:
   ```bash
   ng serve
   ```
4. Abre `http://localhost:4200`.

Para correr las pruebas: `ng test`

## Próximos pasos

- Backend con **Java, Spring Boot y SQL Server**: productos, tallas con stock y pedidos guardados.
- Login real con JWT para el panel de administración.
- Galería de fotos en el detalle.

## Autor

**Juan David Gómez Aldana**: desarrollador en formación.
GitHub: [David199808](https://github.com/David199808)
