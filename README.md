<div align="center">
  <h1>🚀 Sistema de Barbería - Frontend</h1>
  <p><strong>Sistema moderno de gestión y administración de citas en una barbería</strong></p>
</div>

<div align="center">

[![Next.js](https://img.shields.io/badge/Nextjs-v16.0.10-blue)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-^4-blue)](https://tailwindcss-es.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-^5-blue)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Vitest-✅_9_tests-green)](https://vitest.dev/)
[![Accesibilidad](https://img.shields.io/badge/WCAG-2.1_AA-green)](https://www.w3.org/WAI/WCAG21/quickref/)

</div>

---

## 🎯 Características Principales

- 🎨 **UI/UX Profesional** - Sistema de diseño optimizado para barberías
- ⚡ **Alto Rendimiento** - Next.js 16 con App Router y Server Components
- 🔒 **Autenticación Segura** - Server Actions con httpOnly cookies
- 🛡️ **Proxy Protection** - Next.js 16 proxy.ts (patrón oficial)
- ♿ **Accesible** - Cumple con WCAG 2.1 AA
- 🌐 **Multiidioma** - Español e Inglés con next-intl
- 🧪 **Tests Automatizados** - Vitest con 9 tests pasando
- 🛡️ **Control de Calidad** - Git hooks con Husky
- 🌓 **Dark Mode** - Implementación completa
- 📱 **Responsive** - Diseño adaptable a todos los dispositivos

## 📚 Documentación

**[📖 Ver Índice Completo de Documentación](./docs/INDEX.md)**

### Documentos Clave
- [Server vs Client Components](./docs/SERVER-VS-CLIENT-COMPONENTS.md) - Optimización y mejores prácticas ⭐
- [Guía de Componentes UI](./docs/use-variant-colors-components.md) - Button, Card, Text, Loading
- [Mejoras UI/UX Aplicadas](./docs/UI-UX-IMPROVEMENTS.md) - Sistema de diseño profesional
- [Git Hooks Guide](./docs/husky/git-hooks.md) - Pre-commit y pre-push automáticos
- [Configuración next-intl](./docs/COMPLETE-CONFIG.md) - Internacionalización completa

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

**Nota:** Esto asegura que solo código probado y con calidad llegue al repositorio remoto.

## 🎨 Sistema de Diseño

### Paleta de Colores Profesional
- **Primary:** Negro profundo `#0F172A` - Profesional, elegante
- **Secondary:** Dorado premium `#D97706` - Calidad, distinción  
- **Accent:** Naranja quemado `#F97316` - Energía, modernidad

### Componentes UI Disponibles
- ✅ **Button** - 8 variantes con accesibilidad WCAG 2.1 AA
- ✅ **Card** - 6 variantes con interactividad
- ✅ **Text** - Componente unificado con variantes de heading y body
- ✅ **Loading** - Spinners y skeleton loaders profesionales
- ✅ **Header** - Navegación responsive con menú móvil

### Principios de Diseño
- ✅ Contraste mínimo 4.5:1 para accesibilidad
- ✅ Touch targets de 44x44px
- ✅ Transiciones suaves (200-300ms) sin layout shift
- ✅ Focus states visibles para navegación por teclado
- ✅ Respeto a `prefers-reduced-motion`

## Tecnologías Utilizadas

### Core
- **Frontend Framework:** Next.js 16.0.10
- **React:** 19.2.3
- **Language:** TypeScript ^5 (strict mode)
- **Package Manager:** pnpm

### Estilos y UI
- **Styling:** Tailwind CSS ^4
- **Icons:** React Icons ^5.5.0
- **CSS:** Custom Properties para sistema de diseño

### Internacionalización
- **i18n:** next-intl ^4.4.0
- **Locales:** Español (es), Inglés (en)

### Testing
- **Test Runner:** Vitest ^4.0.16
- **Testing Library:** @testing-library/react ^16.3.1
- **DOM Testing:** @testing-library/jest-dom ^6.9.1
- **Environment:** jsdom ^27.4.0

### Calidad de Código
- **Linter/Formatter:** Biome ^2.3.6
- **Git Hooks:** Husky ^9.1.7
- **Pre-commit:** Biome check
- **Pre-push:** Vitest tests

### Otros
- **HTTP Client:** Axios ^1.13.2
- **Cookies:** js-cookie ^3.0.5
- **Utilities:** tailwind-merge ^3.5.0 y helper cn propio

## 🚀 Roadmap

### ✅ Completado
- Sistema de diseño profesional para barbería
- Componentes UI accesibles (Button, Card, Text, Loading, Header)
- Dark mode completo
- Internacionalización (ES/EN)
- Tests automatizados con Vitest
- Git hooks con Husky (pre-commit, pre-push)
- Documentación completa

### 🚧 En Desarrollo
- 📊 Dashboard de administración
- 📅 Sistema de citas y reservas
- 👥 Gestión de clientes
- ✂️ Catálogo de servicios

### 📋 Planificado
- 💰 Sistema de facturación
- 📈 Reportes y estadísticas
- 🔔 Notificaciones push
- 💳 Integración de pagos
- 📧 Sistema de emails automatizados

## 🤝 Contribuir

Lee [CONTRIBUTING.md](./CONTRIBUTING.md) para conocer las convenciones del proyecto y cómo contribuir.

### Antes de Hacer Commit
Los git hooks ejecutarán automáticamente:
- ✅ Pre-commit: `pnpm check` (lint + format)
- ✅ Pre-push: `pnpm test` (todos los tests)

## 📄 Licencia

Este proyecto es privado y está desarrollado para uso interno del sistema de barbería.
