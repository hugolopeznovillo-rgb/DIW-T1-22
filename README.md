# Classic Motor Club

Frontend para el **I Rally & Concentración Histórica Classic Motor**, realizado
como proyecto de evaluación de DIW. La aplicación está construida con Angular
standalone y estilos SCSS propios.

## Repositorio y despliegue

- Repositorio: [DIW-T1-22 en GitHub](https://github.com/hugolopeznovillo-rgb/DIW-T1-22).
- Despliegue público: pendiente de publicación.

## Requisitos

- Node.js y npm compatibles con la versión de Angular del proyecto.
- Dependencias instaladas con `npm install`.

## Desarrollo

```bash
npm start
```

La aplicación se sirve en `http://localhost:4200/`.

Para generar la compilación de producción:

```bash
npm run build
```

## Organización

```text
src/
├── app/
│   ├── componentes/
│   │   ├── pages/                 # Una carpeta por vista/ruta
│   │   └── shared/                # Elementos visuales reutilizados
│   ├── core/
│   │   ├── models/                # Contratos de los datos del dominio
│   │   └── services/              # Acceso compartido a datos y APIs
│   ├── app.config.ts              # Proveedores globales, router y HTTP
│   ├── app.routes.ts              # Definición de las rutas
│   ├── app.html / app.scss / app.ts # Estructura raíz de la aplicación
│   └── ...
├── styles/                        # Parciales SCSS, tokens, botones y tarjetas
├── index.html                     # Documento HTML y metadatos
├── main.ts                        # Arranque de Angular
└── styles.scss                    # Estilos globales
public/
├── data/vehiculos.json            # Datos locales que consume el servicio
└── images/                        # Imágenes y sus créditos
```

Cada componente dentro de `src/app/componentes/` agrupa su plantilla `.html`,
sus estilos `.scss` y su clase `.ts` en la misma carpeta. Las páginas están
separadas de los elementos compartidos. El componente raíz `app` conserva su
trío de archivos en `src/app/` porque monta la cabecera, el pie y la vista de la
ruta activa.

`src/app/core/` es la capa de lógica y datos compartidos por distintas vistas;
no contiene interfaz. En este proyecto, `models/vehiculo.ts` define el contrato
de cada vehículo (identificador, datos técnicos e información de las imágenes),
y `services/vehiculos.ts` encapsula la petición HTTP al JSON local. Así las
pantallas y tarjetas consumen un tipo y un servicio comunes sin duplicar la
forma de los datos ni la URL de acceso. Cuando el proyecto crezca, la lógica
global y reutilizable puede añadirse aquí; la lógica exclusiva de una pantalla
se queda junto a esa pantalla.

## Requisitos de la evaluación

La estructura prepara las cinco secciones solicitadas: Inicio, Catálogo,
Itinerario, Inscripción y Guía de estilo (`/guia-estilo`). El trabajo final
también debe cubrir filtros del catálogo con Signals, consumo del JSON,
formulario validado, mapas, diseño responsive a 375, 768 y 1440 px, HTML
semántico, BEM, foco visible y publicación pública. Consulta
[`docs/requisitos.md`](docs/requisitos.md) para el desglose del enunciado y
[`docs/avance-09.md`](docs/avance-09.md) para el estado funcional documentado.

## Herramientas e IA

Se utiliza Angular CLI para la estructura y compilación, y SCSS para los estilos.
Codex ha asistido en la organización del código y en cambios de estilos y
componentes; las validaciones técnicas se documentan en el avance del proyecto.
El alumno revisa y debe poder explicar y modificar el código entregado.

> El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría.

## Entrega

El ZIP final debe llamarse `DIW-T1-22.zip`, incluir el código fuente y la carpeta
`.git`, y excluir `node_modules`. Añade el enlace de despliegue público a este
README cuando la publicación esté lista.
