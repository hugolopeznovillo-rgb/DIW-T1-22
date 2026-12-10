# Classic Motor Club

Frontend para el **I Rally & Concentración Histórica Classic Motor**, realizado
como proyecto de evaluación de DIW. La aplicación está construida con Angular
standalone y estilos SCSS propios.

## Repositorio y despliegue

- Repositorio: [DIW-T1-22 en GitHub](https://github.com/hugolopeznovillo-rgb/DIW-T1-22).
- Despliegue público: https://diw-t1-22.vercel.app/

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

La aplicación ofrece las cinco secciones solicitadas: Inicio, Catálogo,
Itinerario, Inscripción y Guía de estilo (`/guia-estilo`). El catálogo consume
el JSON local y filtra con Signals; la inscripción valida sus campos en el
navegador. Los datos de propietario y precio son demostrativos. Las vistas
incluyen mapas y estilos responsive para 375, 768 y 1440 px, HTML semántico,
BEM y foco visible. Consulta [`docs/requisitos.md`](docs/requisitos.md) para el
desglose del enunciado.

## Herramientas e IA

Se utiliza Angular CLI para la estructura y compilación, y SCSS para los estilos.
Codex ha asistido en la organización del código, estilos y componentes. Antes de
la entrega, se validó la compilación de producción con `npm run build` y el
formato del diff con `git diff --check`. El proyecto no configura una suite
automatizada de pruebas. El alumno revisa y debe poder explicar y modificar el
código entregado.

> El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría.

## Entrega

El ZIP final debe llamarse `DIW-T1-22.zip`, incluir el código fuente y la carpeta
`.git`, y excluir `node_modules`. Añade el enlace de despliegue público a este
README cuando la publicación esté lista.
