# 📚 Libris

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest&logoColor=white)
![Docs](https://img.shields.io/badge/Docs-TypeDoc-2C4F7C)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)

> SPA de descubrimiento literario construida con React + TypeScript sobre Big Book API.

Libris permite explorar géneros, descubrir autores destacados, buscar libros con filtros avanzados, ver detalle y obtener recomendaciones similares. La aplicación está diseñada con foco en mantenibilidad: tipado estricto, validación de datos, errores normalizados, caché de consultas y documentación técnica generable.

---

## 🧭 Tabla de contenido

- [1. Funcionalidad de la aplicación](#1-funcionalidad-de-la-aplicación)
- [2. Stack y dependencias](#2-stack-y-dependencias)
- [3. Arquitectura del proyecto](#3-arquitectura-del-proyecto)
- [4. Configuración de entorno](#4-configuración-de-entorno)
- [5. Ejecución (guía completa)](#5-ejecución-guía-completa)
- [6. Scripts disponibles](#6-scripts-disponibles)
- [7. API elegida y consumo](#7-api-elegida-y-consumo)
- [8. Sintaxis de búsqueda por chips](#8-sintaxis-de-búsqueda-por-chips)
- [9. Testing](#9-testing)
- [10. Documentación técnica (JSDoc -> TypeDoc)](#10-documentación-técnica-jsdoc---typedoc)
- [11. Docker y despliegue local](#11-docker-y-despliegue-local)

---

## 1) ✨ Funcionalidad de la aplicación

### 1.1 Flujo funcional principal

1. **Home**
   - Hero con métricas de catálogo.
   - Sección de géneros con carga incremental (infinite scroll).
   - Sección “Autores del día” con semilla diaria.

2. **Listado de libros (`/list`)**
   - Header fijo con búsqueda avanzada por chips.
   - Filtros persistidos en URL para compartir enlaces.
   - Paginación con tamaño de página configurable.

3. **Detalle de libro (`/book/:bookId`)**
   - Metadatos completos del libro (autoría, ISBN, año, páginas, rating, descripción).
   - Recomendaciones similares consumidas en paralelo.

4. **Fallback 404**
   - Ruta no encontrada con retorno al inicio.

### 1.2 Comportamientos técnicos relevantes

- **Fuente de verdad de filtros**: URL.
- **Persistencia local de UI**: `pageSize` se guarda en `localStorage`.
- **Persistencia de datos remotos (React Query)**: las consultas también se persisten en `localStorage` mediante `PersistQueryClientProvider` + persister asíncrono.
- **Normalización de datos**: validación con Zod antes de llegar a UI.
- **Errores controlados**: red y HTTP convertidos a mensajes consistentes.
- **Caché de consultas**: React Query + persistencia de caché.

> ✅ **Importante:** sí, en esta aplicación **las queries de React Query se guardan en `localStorage`** para rehidratar datos entre recargas (además del `pageSize`).

---

## 2) 🧱 Stack y dependencias

| Área | Tecnologías |
|---|---|
| Core | React 19, TypeScript 5, Vite 7, React Router DOM 7 |
| UI | MUI, Emotion |
| Datos y red | Axios, axios-retry, TanStack Query, Zod |
| Testing | Vitest, Testing Library, MSW, JSDOM |
| Documentación | TypeDoc |

Dependencias destacadas:

- `@tanstack/react-query` y persistencia (`@tanstack/react-query-persist-client`, `@tanstack/query-async-storage-persister`).
- `axios` + interceptores (`api-key`, manejo de error homogéneo).
- `zod` para validar contratos de API.

---

## 3) 🏗️ Arquitectura del proyecto

```text
src/
  app/
    pages/
    providers/
    routes/
  components/
  config/
    env.ts
    queryClient.ts
  data/
  hooks/
    queries/
    useBookListSearchFilters.ts
  schemas/
  services/
    apiInterceptors.ts
    apiService.ts
    book/
    searchParams/
  test/
  theme/
  types/
  utils/
```

Principios usados:

- **Separación por capas** (`services` -> `hooks` -> `components/pages`).
- **Contratos explícitos** (`types` + `schemas`).
- **Lógica reusable** en hooks y utilidades.
- **Estilos extraídos** en archivos `.styles.ts`.

---

## 4) ⚙️ Configuración de entorno

### 4.1 Crear archivo `.env`

```bash
cp .env.example .env
```

### 4.2 Variables soportadas

```env
VITE_BIG_BOOK_API_BASE_URL=https://api.bigbookapi.com
VITE_BIG_BOOK_API_KEY=your_api_key_here
VITE_BIG_BOOK_API_TIMEOUT_MS=10000
```

Notas:

- Si no se define `VITE_BIG_BOOK_API_KEY`, se usa `demo-key`.
- `VITE_BIG_BOOK_API_TIMEOUT_MS` se sanea y cae a `10000` ms si es inválido.

---

## 5) 🚀 Ejecución (guía completa)

### 5.1 Requisitos previos

- Node.js `>= 20`
- npm `>= 10`

### 5.2 Instalación de dependencias

```bash
npm install
```

### 5.3 Arranque en desarrollo

```bash
npm run dev
```

Este comando inicia Vite y abre automáticamente el navegador en la URL local.

URL de desarrollo:

- `http://localhost:5173`

### 5.3.1 Arranque rápido (copiar/pegar)

```bash
cp .env.example .env
npm install
npm run dev
```

### 5.4 Qué ocurre al arrancar (runtime)

1. Se inicializa el tema global MUI (`ThemeProvider + CssBaseline`).
2. Se inicializa React Query con persistencia de caché y rehidratación desde `localStorage`.
3. Se monta el enrutador con páginas lazy (`Suspense`).
4. Las llamadas HTTP usan `apiService` con:
   - timeout por entorno,
   - `api-key` por interceptor,
   - normalización de errores.

### 5.4.1 Persistencia de estado y datos (detalle)

| Tipo de persistencia | Qué se guarda | Dónde se guarda | Responsable |
|---|---|---|---|
| Preferencia de UI | `pageSize` del listado | `localStorage` | `useBookListSearchFilters` |
| Estado remoto | caché de queries (libros/autores/detalle/similares) | `localStorage` | `QueryProvider` (`PersistQueryClientProvider`) |

Notas operativas:

- La caché persistida usa estrategia con `buster` y `maxAge` para controlar invalidez y expiración.
- Al recargar la app, React Query intenta rehidratar primero desde caché local y luego decide refetch según `staleTime`/estado.
- Esta persistencia aplica a datos de consulta (JSON), no a bytes de imagen remota.

### 5.4.2 Estrategia de carga de imágenes

Para mitigar latencia de servidores de portadas, la UI aplica optimizaciones de prioridad/carga:

- Listado de libros: primeras 4 tarjetas con `loading="eager"` + `fetchPriority="high"`; resto con `loading="lazy"` + `fetchPriority="low"`.
- Recomendaciones similares: `loading="lazy"`, `decoding="async"`, `fetchPriority="low"`.
- Detalle de libro (portada principal): `loading="eager"`, `decoding="async"`, `fetchPriority="high"`.
- Skeletons visuales mientras la imagen termina de cargar.

Notas:

- Esto mejora percepción de rendimiento y reparto de ancho de banda, especialmente en listados largos.
- La caché efectiva de imágenes sigue dependiendo del navegador y de los headers HTTP del host remoto.

### 5.5 Flujo recomendado de validación manual

- Abrir Home y comprobar géneros/autores.
- Entrar a listado desde un género.
- Probar chips de búsqueda (`autor:`, `género:`, `min-año:`, etc.).
- Verificar paginación y cambio de tamaño de página.
- Abrir un detalle y navegar por recomendaciones.

### 5.6 Build de producción local

```bash
npm run build
npm run preview
```

> 💡 **Tip:** ejecuta `npm run test` antes de `build` para validar mappers/servicios y evitar regresiones.

---

## 6) 🛠️ Scripts disponibles

| Script | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo Vite |
| `npm run build` | Compilación TypeScript + build de Vite |
| `npm run preview` | Servir build localmente |
| `npm run lint` | Lint del proyecto |
| `npm run test` | Ejecutar tests (Vitest) |
| `npm run test:watch` | Tests en modo watch |
| `npm run docs:api` | Generar docs técnicas HTML con TypeDoc |
| `npm run docs:api:watch` | Regenerar docs en modo watch |

### 6.1 Calidad de código (lint + tests)

Comprobación rápida recomendada antes de abrir PR o generar imagen de producción:

```bash
npm run lint
npm run test
npm run build
```

Qué valida cada paso:

- `lint`: calidad estática (estilo, imports, patrones inseguros, etc.).
- `test`: test unitarios de lógica crítica (mappers/servicios).
- `build`: verificación de tipado + bundle de producción.

---

## 7) 🌐 API elegida y consumo

Proveedor: **Big Book API**.

> ℹ️ La aplicación utiliza una capa de servicio tipada (`bookService`) con validación de respuesta por esquemas Zod antes de exponer los datos a la UI.

Endpoints usados:

- `GET /search-books`
  - filtros: `authors`, `genres`, `earliest-publish-year`, `latest-publish-year`, `min-rating`, `max-rating`
  - paginación: `number`, `offset`
- `GET /search-authors`
- `GET /:id`
- `GET /:id/similar`

Detalles de integración:

- La `api-key` se inyecta automáticamente como query param `api-key`.
- Respuestas validadas por esquemas Zod antes de mapearse al dominio.
- Errores HTTP (4xx/5xx) y de red se convierten a `HttpError`.

---

## 8) 🔎 Sintaxis de búsqueda por chips

La barra de búsqueda del listado acepta formato `clave: valor`.

Ejemplos:

- `autor: Asimov`
- `autores: Asimov, Frank Herbert`
- `género: Ciencia ficción`
- `min-año: 1990`
- `max-año: 2010`
- `min-rating: 0.5`
- `max-rating: 0.9`

Reglas:

- Soporta alias ES/EN de claves.
- Normaliza mayúsculas/minúsculas y tildes.
- Convierte géneros de etiqueta (ES) al valor canónico de API.

---

## 9) 🧪 Testing

La estrategia de tests (unitarios) se centra en la capa de **mapeo + servicio**, que concentra la lógica crítica de transformación de datos y manejo de errores de API.

### 9.1 Ejecutar tests

```bash
npm run test
```

Modo watch:

```bash
npm run test:watch
```

Cobertura (opcional):

```bash
npm run test -- --coverage
```

### 9.2 Cobertura actual

- `bookMappers`:
  - mapeo correcto de listados agrupados,
  - mapeo de detalle de libro,
  - comportamiento cuando faltan campos opcionales.
- `bookService`:
  - búsqueda por parámetros con entidades mapeadas,
  - obtención de recomendaciones similares,
  - normalización de errores 5xx a `HttpError`.

### 9.3 Infraestructura de pruebas

- `src/test/setupTests.ts`: arranque, reset y cierre de MSW por ciclo de test.
- `src/test/msw/server.ts`: handlers mock para simular Big Book API sin red real.

### 9.4 Uso de mocks (MSW)

- Se mockean los endpoints externos (`/search-books`, `/search-authors`, `/:id`, `/:id/similar`) para que los tests no dependan de Internet ni de la API real.
- Los mocks permiten probar tanto respuestas exitosas como errores controlados.
- Cada test parte de un estado limpio gracias a `server.resetHandlers()`, evitando efectos colaterales entre casos.

---

## 10) 📘 Documentación técnica (JSDoc -> TypeDoc)

El repositorio incluye JSDoc técnico en:

- configuración y capa HTTP,
- servicios/mappers/parser de filtros,
- hooks de datos y estado de listado,
- componentes y estilos principales,
- tipos, esquemas y utilidades.

Esto permite generar documentación de API interna de forma trazable y consistente.

Generar documentación HTML:

```bash
npm run docs:api
```

Salida:

```text
docs/api
```

Modo watch:

```bash
npm run docs:api:watch
```

La configuración de TypeDoc está en `typedoc.json`.

---

## 11) 🐳 Docker y despliegue local

El despliegue local en contenedor usa `Dockerfile` multi-stage (build con Node + runtime con Nginx) y `docker-compose.yml` para ejecución sencilla.

### 11.1 Levantar contenedor

```bash
docker compose up --build
```

URL:

- `http://localhost:8050`

### 11.2 Comandos útiles

Recrear imagen y levantar en segundo plano:

```bash
docker compose up -d --build
```

Ver logs del servicio:

```bash
docker compose logs -f libris-app
```

Parar y eliminar contenedores/red creada por compose:

```bash
docker compose down
```

### 11.3 Qué hace el `docker-compose.yml` actual

- `build.context` + `dockerfile`: construye la imagen desde este repo.
- `image: libris`: etiqueta local de la imagen construida por Compose.
- `ports: 8050:80`: publica Nginx en `localhost:8050`.
- `restart: unless-stopped`: relanza el contenedor tras reinicios del host (salvo parada manual).
- `NODE_ENV=production`: ejecuta el runtime en modo producción.

### 11.4 Notas de infraestructura

- `nginx.conf` está preparado para SPA:
  - `try_files $uri $uri/ /index.html;` para que rutas cliente (React Router) no den 404 al recargar.
  - reglas de caché para assets estáticos generados por Vite.
- Nginx actúa como servidor HTTP liviano de producción (más adecuado para servir estáticos que usar Node en runtime para una SPA).
