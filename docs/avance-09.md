# Avance hasta el bloque 09

Referencia: `Plan_commits_Classic_Motor.docx`, planificación aportada por el alumno.
La numeración corresponde a tareas del documento, no al número total de commits
del repositorio. Los bloques 02 y 03 ya estaban resueltos en el commit inicial;
no se han creado commits vacíos para repetirlos.

## Fase 1 Arquitectura y diseño

- [x] 01 Proyecto Angular inicializado.
- [x] 02 Cinco vistas standalone que compilan.
- [x] 03 `provideRouter` y navegación a las cinco secciones.
- [x] 04 Tokens de colores, fuentes y espaciados en `_variables.scss`.
- [x] 05 Cabecera, menú, contenido principal y pie semánticos, con BEM.
- [x] 06 Estilos base modulares de botones, tarjetas y estados de interacción.

## Fase 2 Hasta el bloque 09

- [x] 07 Banner de inicio con identidad visual y fotografía acreditada.
- [x] 08 JSON local, modelo TypeScript y servicio HTTP para cargar vehículos.
- [x] 09 Selección de destacados en inicio mediante tarjetas standalone reutilizables.

La interfaz se organiza bajo `src/app/componentes/`, con HTML, SCSS y TypeScript
juntos por componente. `src/app/core/` conserva modelos y servicios. Los archivos
de la tarea 09 son:

- `src/app/core/models/vehiculo.ts`: contrato de los datos.
- `src/app/core/services/vehiculos.ts`: lectura del JSON con `HttpClient`.
- `src/app/componentes/shared/vehicle-card/`: tarjeta reutilizable.
- `src/app/componentes/pages/inicio/`: vista de inicio y estilos propios.
- `src/styles/_buttons.scss` y `_cards.scss`: estilos base compartidos.
- Fotografías locales y sus créditos en `public/images/`.

`public/data/vehiculos.json` contiene tres registros de demostración. Los valores
técnicos son orientativos; no son inscripciones confirmadas ni historiales de
los ejemplares fotografiados. `destacado` permite seleccionar qué registros se
muestran en inicio, con un máximo de tres.

## Comprobaciones realizadas

- Compilación de producción con `npm run build`.
- JSON servido por Angular, identificadores únicos, campos presentes y archivos
  de imagen existentes.
- Chrome: inicio a 375, 768 y 1440 px, sin desbordamiento horizontal, con tres
  tarjetas y todas las imágenes cargadas; revisión de capturas en los tres anchos.
- Navegación y recarga directa de las cinco rutas; enlace activo del menú.
- Enlace de salto al contenido, foco visible y enlace del banner al itinerario.
- Estados de carga, error HTTP y lista vacía mediante respuestas interceptadas
  temporalmente en el navegador, sin modificar los datos del proyecto.
- Exclusión de un vehículo al recibir `destacado: false`.
- Sin errores JavaScript no controlados durante estas comprobaciones.

Los estilos de botón incluyen normal, hover, activo, foco, secundario y
deshabilitado. La auditoría completa de accesibilidad y las pruebas del resto
de funcionalidades corresponden a las fases posteriores.

## Fuentes y asistencia

- [Angular HttpClient](https://angular.dev/guide/http/making-requests).
- [Entradas de componentes Angular](https://angular.dev/guide/components/inputs).
- Fotografías de Wikimedia Commons: autores, enlaces y licencias en
  [créditos de imágenes](../public/images/creditos.md), también visibles en la web.
- Codex ha asistido en los estilos, banner, modelo, servicio y tarjetas; las
  verificaciones anteriores se ejecutaron sobre esta implementación.

## Siguiente tarea

El bloque 10 es el mapa del punto de encuentro. Quedan pendientes el catálogo
completo, sus filtros con Signals, fichas detalladas, programa, formulario,
guía de estilo completa y despliegue, según la planificación. Las vistas
provisionales de esas secciones se conservan.
