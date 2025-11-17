<div align="center">
  <h1>🚀 Sistema de Barbería - Frontend</h1>
</div>

<div align="center">

[![Next.js](https://img.shields.io/badge/Nextjs-v16.0.1-blue)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-^4-blue)](https://tailwindcss-es.com/)
[![Nodejs](https://img.shields.io/badge/Nodejs-v22.21.0-green)](https://nextjs.org/)

**Sistema moderno de gestión y administración de citas en una barbería**

</div>

## Características

- 🎨 Interfaz moderna y responsiva con Tailwind CSS
- ⚡ Rendimiento optimizado con Next.js 16.0.1
- 🔧 TypeScript para un desarrollo robusto
- 📱 Diseño responsive para todos los dispositivos

## Requisitos Previos

- Node.js v22.21.0 +
- pnpm

## Instalación

1. Clona el repositorio
2. Instala las dependencias:

```bash
pnpm install
```

## Desarrollo

Para ejecutar el servidor de desarrollo:

```bash
pnpm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

## Scripts Disponibles

- `pnpm run dev` - Inicia el servidor de desarrollo
- `pnpm run build` - Construye la aplicación para producción
- `pnpm run start` - Inicia el servidor de producción
- `pnpm run lint` - Ejecuta el linter de código
- `pnpm run format` - Ejecuta el formateador de código
- `pnpm run check` - Ejecuta tanto linter como format
- `pnpm run test` - Ejecuta tests

## Tecnologías Utilizadas

- **Frontend Framework:** Next.js 16.0.1
- **React:** 19.2.0
- **Styling:** Tailwind CSS ^4
- **Language:** TypeScript ^5
- **Node Types:** @types/node, @types/react, @types/react-dom

## Estructura del Proyecto

```
frontend-barber/
├── src/
│   ├── app/
│   │   └── [locale]/
│   │       ├── globals.css
│   │       ├── layout.tsx
│   │       ├── not-found.tsx
│   │       ├── page.tsx
│   │       └── about/
│   │           └── page.tsx
│   ├── components/
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── HeadingDark.tsx
│   │       ├── HeadingLight.tsx
│   │       ├── TextDark.tsx
│   │       ├── TextLight.tsx
│   │       └── ThemeToggle.tsx
│   ├── context/
│   │   └── theme/
│   │       ├── index.ts
│   │       └── ThemeContext.tsx
│   ├── dictionaries/
│   │   ├── en.json
│   │   └── es.json
│   ├── i18n/
│   │   ├── navigation.ts
│   │   ├── request.ts
│   │   └── routing.ts
│   └── proxy.ts
├── public/
│   ├── icon/
│   └── img/
├── docs/
│   ├── configuracion-biome.md
│   └── husky/
│       └── configuracion-husky.md
├── .husky/
│   └── pre-commit
├── biome.jsonc
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Próximas Funcionalidades

- 📊 Dashboard de administración
- 📅 Sistema de citas y reservas
- 👥 Gestión de clientes
- ✂️ Catálogo de servicios
- 💰 Sistema de facturación

## Contribución

1. Fork el proyecto
2. Crea una rama para tu funcionalidad (`git checkout -b feat/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feat/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto es privado y está desarrollado para uso interno del sistema de barbería.
