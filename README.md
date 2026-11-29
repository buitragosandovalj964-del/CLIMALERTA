# ClimaAlerta

Monitor global de riesgos naturales en tiempo casi real: sismos, incendios, tormentas y volcanes sobre un globo 3D realista, con historial, alertas por zona y guías de seguridad explicadas con IA.

**Problema que resuelve:** la información para protegerse de desastres existe, pero está dispersa en distintas agencias, usa lenguaje técnico y no dice qué hacer. ClimaAlerta la unifica, la visualiza y la traduce a acciones concretas.

## Funcionalidades

- **Globo 3D realista** (Three.js / React Three Fiber): textura día/noche con luz solar, brillo en océanos, nubes procedurales y atmósfera con shaders GLSL.
- **API de agregación resiliente**: une USGS (sismos) y NASA EONET (incendios, volcanes, tormentas). Si una fuente falla, las demás siguen funcionando.
- **Historial en PostgreSQL** (Prisma 7) con estadísticas por día y categoría.
- **Alertas por zona**: suscripción con correo, ubicación, radio y magnitud mínima (validada con Zod).
- **Resumen con IA**: Claude explica el evento y propone acciones; sin llave de API usa una guía de seguridad predefinida.
- **Landing con scroll animado** (Framer Motion) y SEO (metadatos, Open Graph, `robots.txt`, `sitemap.xml`).

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Three.js · Framer Motion · Prisma 7 · PostgreSQL 17 · Docker · Zod · API de Anthropic

## Puesta en marcha

```bash
npm install
cp .env.example .env        # en Windows: copy .env.example .env
docker compose up -d        # PostgreSQL en el puerto 5433
npx prisma migrate dev      # crea las tablas y genera el cliente
npm run dev                 # http://localhost:3000
```

Variables de entorno (`.env`):

| Variable | Obligatoria | Descripción |
| --- | --- | --- |
| `DATABASE_URL` | Sí (historial y alertas) | Conexión a PostgreSQL |
| `ANTHROPIC_API_KEY` | No | Activa los resúmenes con Claude |
| `NEXT_PUBLIC_URL_SITIO` | No | URL pública para SEO (en producción) |

Sin base de datos, el monitor y el globo siguen funcionando; solo se desactivan historial y alertas.

## Estructura

```
src/
  app/               rutas y endpoints (/, /monitor, /api/*)
  componentes/       interfaz (globo, panel, landing)
  configuracion/     URLs, colores, textos y recomendaciones
  datos/             cliente de base de datos
  dominio/           tipos del negocio
  ganchos/           hooks de React (carga de datos en el cliente)
  repositorios/      acceso a datos (Prisma)
  servicios/         lógica de negocio y fuentes externas
  utilidades/        funciones auxiliares
  validaciones/      esquemas Zod
```

## API

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/eventos` | Eventos activos unificados |
| GET | `/api/historial?dias=7` | Estadísticas del historial |
| POST | `/api/suscripciones` | Registra una alerta por zona |
| POST | `/api/resumen` | Explicación y recomendaciones de un evento |

## Pendiente / mejoras futuras

- Envío real de correos a los suscriptores (hoy solo se guardan las suscripciones).
- Límite de peticiones (rate limiting) en `/api/resumen`.
- Pruebas automatizadas.

Datos: USGS y NASA EONET. Proyecto con fines informativos; ante una emergencia, sigue las indicaciones de las autoridades de tu país.
