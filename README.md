<div align="center">
  <h1>🚀 Sistema de Barbería - Frontend</h1>
  <p><strong>Sistema moderno de gestión y administración de citas en una barbería</strong></p>
</div>

<div align="center">

[![Next.js](https://img.shields.io/badge/Nextjs-v16.2.6-blue)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-^4-blue)](https://tailwindcss-es.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-^5-blue)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Vitest-✅_tests-green)](https://vitest.dev/)
[![Accesibilidad](https://img.shields.io/badge/WCAG-2.1_AA-green)](https://www.w3.org/WAI/WCAG21/quickref/)

</div>

---

## 🎯 Características Principales

- 🎨 **UI/UX Profesional** - Sistema de diseño unificado con paleta azul-tinta
- ⚡ **Alto Rendimiento** - Next.js 16 con App Router y Server Components
- 🔒 **Autenticación Segura** - Server Actions con httpOnly cookies
- 🛡️ **Proxy Protection** - Next.js 16 `proxy.ts` (patrón oficial)
- ♿ **Accesible** - Cumple con WCAG 2.1 AA
- 🌐 **Multiidioma** - Español e Inglés con next-intl
- 🧪 **Tests Automatizados** - Vitest con Testing Library
- 🛡️ **Control de Calidad** - Git hooks con Husky
- 🌓 **Dark Mode** - Implementación completa con CSS custom properties
- 📱 **Responsive** - Diseño adaptable a todos los dispositivos

## 📚 Documentación

**[📖 Ver Índice Completo de Documentación](./docs/INDEX.md)**

### Documentos Clave
- [Server vs Client Components](./docs/SERVER-VS-CLIENT-COMPONENTS.md) - Optimización y mejores prácticas ⭐
- [Guía de Componentes UI](./docs/use-variant-colors-components.md) - Todos los componentes disponibles
- [Paleta de Color del Sistema](./docs/PALETA-COLOR-SISTEMA.md) - Tokens y roles de color
- [Mejoras UI/UX Aplicadas](./docs/UI-UX-IMPROVEMENTS.md) - Sistema de diseño profesional
- [Git Hooks Guide](./docs/husky/git-hooks.md) - Pre-commit y pre-push automáticos
- [Configuración Biome](./docs/configuracion-biome.md) - Lint y formato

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
- `pnpm run test` - Ejecuta todos los tests
- `pnpm run test:watch` - Ejecuta tests en modo watch
- `pnpm run test:ui` - Abre la UI interactiva de Vitest

## 🛡️ Control de Calidad (Git Hooks)

Este proyecto usa **Husky** para asegurar la calidad del código antes de commit y push:

### Pre-commit Hook
- ✅ Se ejecuta automáticamente antes de cada commit
- 🔍 Verifica lint y formato con Biome (`pnpm check`)
- ❌ Cancela el commit si hay errores

### Pre-push Hook
- ✅ Se ejecuta automáticamente antes de cada push
- 🧪 Ejecuta todos los tests (`pnpm test`)
- ❌ Cancela el push si los tests fallan

**Documentación completa:** [Git Hooks Guide](./docs/husky/git-hooks.md)

## 🎨 Sistema de Diseño

### Paleta de Colores

La fuente de verdad del sistema de color está en [PALETA-COLOR-SISTEMA.md](./docs/PALETA-COLOR-SISTEMA.md).

| Rol | Color | Hex |
|---|---|---|
| Base oscura | Ink Blue | `#07162D` |
| Marca | Deep Ocean | `#003366` |
| Acento | Electric Cyan | `#20C4E8` |
| Soporte | Mint Signal | `#6EE7B7` |

### Tipografía
- **Sans-serif:** Inter (cuerpo de texto)
- **Display:** Oswald (títulos y encabezados)

### Componentes UI Disponibles
- ✅ **Button** - 8 variantes con accesibilidad WCAG 2.1 AA
- ✅ **Text** - Componente unificado con variantes de heading y body
- ✅ **Loading / Skeleton** - Spinners y skeleton loaders profesionales
- ✅ **Input / Textarea / Select / Checkbox** - Campos de formulario
- ✅ **Table** - Con sorting y paginación
- ✅ **Badge** - Etiquetas de estado
- ✅ **Sidebar** - Navegación lateral responsive
- ✅ **Sheet** - Panel lateral deslizante
- ✅ **Tooltip** - Información contextual
- ✅ **Separator** - Divisores visuales
- ✅ **Theme Toggle** - Cambio de tema claro/oscuro
- ✅ **Language Switcher** - Cambio de idioma

### Principios de Diseño
- ✅ Contraste mínimo 4.5:1 para accesibilidad
- ✅ Touch targets de 44x44px
- ✅ Transiciones suaves (150-300ms) sin layout shift
- ✅ Focus states visibles para navegación por teclado
- ✅ Respeto a `prefers-reduced-motion`

## Tecnologías Utilizadas

### Core
- **Frontend Framework:** Next.js 16.2.6
- **React:** ^19.2.5
- **Language:** TypeScript ^5 (strict mode)
- **Package Manager:** pnpm

### Estilos y UI
- **Styling:** Tailwind CSS ^4
- **Componentes base:** shadcn, @base-ui/react
- **Icons:** React Icons ^5.6.0, @phosphor-icons/react ^2.1.10
- **CSS:** Custom Properties para sistema de diseño

### Estado y Datos
- **Server state:** @tanstack/react-query ^5
- **Client state:** Zustand ^5
- **HTTP Client:** Axios ^1.16.1

### Internacionalización
- **i18n:** next-intl ^4.9.1
- **Locales:** Español (es), Inglés (en)

### Testing
- **Test Runner:** Vitest ^4
- **Testing Library:** @testing-library/react ^16.3.2
- **DOM Testing:** @testing-library/jest-dom ^6.9.1
- **Environment:** jsdom ^27.4.0

### Calidad de Código
- **Linter/Formatter:** Biome 2.3.6
- **Git Hooks:** Husky ^9.1.7
- **Pre-commit:** Biome check
- **Pre-push:** Vitest tests

### Otros
- **Cookies:** js-cookie ^3.0.5
- **Utilities:** tailwind-merge ^3.5.0, class-variance-authority ^0.7.1

## 🚀 Estado del Proyecto

### ✅ Completado
- Sistema de diseño profesional (paleta azul-tinta, dark mode completo)
- Componentes UI accesibles (Button, Text, Loading, Inputs, Table, Badge, Sidebar, Sheet, Tooltip, etc.)
- Internacionalización (ES/EN) con next-intl
- Tests automatizados con Vitest
- Git hooks con Husky (pre-commit, pre-push)
- Autenticación con Server Actions (login, logout)
- Proxy Next.js para protección de rutas
- Módulos implementados: Citas, Clientes, Servicios, Inventario

### 📋 Pendiente
- Aumentar cobertura de tests (objetivo >80%)
- Análisis de bundle con `@next/bundle-analyzer`
- Optimización de imágenes con `next/image`
- Reportes y estadísticas
- Notificaciones push
- Integración de pagos

## 🤝 Contribuir

Lee [CONTRIBUTING.md](./CONTRIBUTING.md) para conocer las convenciones del proyecto y cómo contribuir.

### Antes de Hacer Commit
Los git hooks ejecutarán automáticamente:
- ✅ Pre-commit: `pnpm check` (lint + format)
- ✅ Pre-push: `pnpm test` (todos los tests)

## 📄 Licencia

Este proyecto es privado y está desarrollado para uso interno del sistema de barbería.
