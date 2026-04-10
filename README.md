- Daniela Suarez Quiros
- Victoria Molina Martinez

# API Amante Ideal - Frontend

## Descripción general

Este repositorio contiene el frontend de una aplicación simple para registrar perfiles de posibles amantes y consultar coincidencias según un interés específico.

La interfaz fue planteada con **React** y **client side rendering**, consumiendo un backend REST desacoplado. El objetivo principal de esta entrega es evidenciar una estructura frontend clara, una integración simple con la API y una trazabilidad adecuada del proceso de generación asistida por inteligencia artificial.

## Objetivo del ejercicio

Implementar un cliente web que permita:

- registrar perfiles mediante un formulario
- consultar coincidencias por interés
- consumir un backend desacoplado
- mantener una estructura simple y clara para una entrega académica

## Alcance funcional

La aplicación frontend incluye las siguientes capacidades:

- formulario para crear perfiles
- campo de búsqueda por interés
- listado de resultados obtenidos desde la API
- mensajes básicos de éxito y error

## Arquitectura del frontend

La estructura del proyecto se organizó de forma simple en tres áreas principales:

- `components`
- `pages`
- `services`

### Responsabilidad de cada carpeta

#### `components`
Contiene componentes reutilizables de interfaz, como el formulario de registro, el filtro de búsqueda y la lista de resultados.

#### `pages`
Compone la pantalla principal y coordina la interacción entre componentes.

#### `services`
Centraliza las llamadas HTTP al backend REST.

## Estructura del proyecto

```text
src/
├── components/
│   ├── AmanteForm.jsx
│   ├── FiltroInteres.jsx
│   └── ListaAmantes.jsx
├── pages/
│   └── Home.jsx
├── services/
│   └── amanteApi.js
├── App.jsx
├── index.css
└── main.jsx
```

## Funcionalidades de la interfaz

## 1. Registro de perfil

El usuario puede ingresar:

- nombre
- edad
- intereses separados por comas

Al enviar el formulario, el frontend transforma los intereses a un arreglo y realiza una solicitud `POST /amantes` al backend.

## 2. Consulta por interés

El usuario puede escribir un interés específico y ejecutar una búsqueda. El frontend realiza una solicitud `GET /amantes?interes=x` y presenta las coincidencias devueltas por la API.

## Comunicación con el backend

El frontend espera un backend disponible en la siguiente URL base:

```env
VITE_API_URL=http://localhost:3001/amantes
```

En caso de no definirse la variable, esa misma ruta se usa como valor por defecto en la capa de servicios.

## Endpoints consumidos

El frontend consume los siguientes endpoints del backend:

- `POST /amantes`
- `GET /amantes?interes=x`

## Flujo principal de uso

### Registro de perfil

1. El usuario completa el formulario
2. El componente `AmanteForm` valida de manera básica la entrada
3. El frontend construye el payload
4. Se invoca la función `crearAmante(...)`
5. Se muestra un mensaje de éxito o error

### Búsqueda por interés

1. El usuario ingresa un interés
2. El componente `FiltroInteres` envía la consulta
3. Se invoca la función `buscarAmantesPorInteres(...)`
4. Los resultados se almacenan en el estado de la página principal
5. El componente `ListaAmantes` renderiza las coincidencias

## Estructura visual de la interfaz

La pantalla principal contiene tres bloques:

- **Registrar perfil**
- **Buscar por interés**
- **Resultados**

Esta distribución permite mantener una interfaz mínima, clara y suficiente para el alcance del ejercicio.

## Variables de entorno

Este proyecto espera un archivo `.env` basado en `.env.example`.

### `.env.example`

```env
VITE_API_URL=http://localhost:3001/amantes
```

## Scripts definidos

```bash
npm run dev
npm run start
```

### Propósito de los scripts

- `npm run dev`: arranque del frontend en entorno de desarrollo
- `npm run start`: arranque básico de la aplicación con Vite

## Relación con el backend

Este frontend fue diseñado para trabajar con un backend REST ubicado en un repositorio independiente. Esta separación responde al requerimiento del ejercicio de mantener frontend y backend desacoplados.

## Evidencia de uso de inteligencia artificial

La construcción de este repositorio fue documentada mediante los siguientes archivos:

- `AGENTS.md`
- `PROMPTS.md`
- `AI_GENERATION_LOG.md`

Estos documentos permiten dejar evidencia de:

- los agentes o roles definidos para generar la interfaz
- los prompts utilizados para orientar la generación del código
- la trazabilidad del proceso de construcción

## Consideraciones de entrega

Esta entrega prioriza:

- simplicidad de implementación
- claridad estructural
- separación respecto al backend
- correspondencia exacta con el enunciado
- trazabilidad documental del proceso de generación con IA

No se incluyen afirmaciones de ejecución local, validación manual o pruebas no realizadas como parte de esta entrega.

## Repositorio relacionado

Este frontend forma parte de una solución dividida en dos repositorios:

- backend REST con Node.js + Express + MongoDB
- frontend React con client side rendering
