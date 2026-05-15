# 📚 Índice de Documentación - BarberApp Frontend

> **Actualizado:** Febrero 2026 - Después de mejoras UI/UX Pro Max

## 🚀 Inicio Rápido

### Para Nuevos Desarrolladores
1. [README.md](../README.md) - Introducción y configuración inicial
2. [Guía de Componentes UI](use-variant-colors-components.md) - Componentes disponibles
3. [Sistema de Dark Mode](use-dark-light-examples.md) - Implementación de temas
4. [UI/UX](UI-UX-IMPROVEMENTS.md) - Últimas mejoras aplicadas

### Para Desarrolladores Experimentados
2. [Git Hooks](husky/git-hooks.md) - Control de calidad automático
3. [Configuración Biome](configuracion-biome.md) - Lint y formato

## 🎨 UI/UX y Componentes

### Arquitectura
- **[Server vs Client Components](SERVER-VS-CLIENT-COMPONENTS.md)**
  - Cuándo usar "use client" vs Server Components
  - Server Actions para autenticación segura
  - Next.js Proxy para protección de rutas (patrón oficial)
  - Mejores prácticas y checklist de optimización
  - Composition patterns para mezclar Server/Client

### Sistema de Diseño
- **[UI/UX](UI-UX-IMPROVEMENTS.md)**
  - Sistema de diseño profesional para barbería
	- Resumen de mejoras UI/UX aplicadas
	- La paleta oficial vive en PALETA-COLOR-SISTEMA.md
  - Mejores prácticas de accesibilidad WCAG 2.1 AA
  - Checklist de calidad completado

- **[Paleta de Color del Sistema](PALETA-COLOR-SISTEMA.md)**
  - Paleta profesional basada en el gradiente actual
  - Tokens recomendados para light y dark mode
  - Reglas de uso para iconos, textos, fondos, bordes y estados

### Componentes
- **[Guía de Componentes](use-variant-colors-components.md)** ⭐ ACTUALIZADO
  - Button - Variantes y accesibilidad
  - Card - Interactividad y navegación por teclado
  - Text - Componente unificado con variantes
  - Loading - Estados de carga profesionales
  - Header - Navegación responsive

### Temas y Colores
- **[Dark Mode y Colores](use-dark-light-examples.md)** ⭐ ACTUALIZADO
  - Custom properties CSS
  - Implementación de dark mode
  - Verificación de contraste WCAG
  - Paleta completa del sistema

- **[Paleta de Color del Sistema](PALETA-COLOR-SISTEMA.md)**
  - Dirección cromática consistente para toda la UI
  - Guía práctica de aplicación por rol visual

## 🌐 Internacionalización (i18n)

### next-intl
- **[Guía Rápida](next-intl-quick-reference.md)**
  - Referencia rápida de APIs
  - Hooks y utilidades

- **[Ejemplos Prácticos](next-intl-examples.md)**
  - Casos de uso comunes
  - Plantillas reutilizables

- **[Next.js 16 + Turbopack](next-intl-nextjs16-turbopack.md)**
  - Compatibilidad y optimizaciones
  - Configuración específica

- **[Uso con Next.js](use-next-intl-nextjs.md)**
  - Integración detallada
  - Mejores prácticas

## 🛡️ Control de Calidad

### Git Hooks (Husky)
- **[Git Hooks Guide](husky/git-hooks.md)** ⭐ NUEVO
  - Pre-commit: Biome check
  - Pre-push: Tests con Vitest
  - Bypass y troubleshooting
  - Scripts personalizados

- **[Configuración Husky](husky/configuracion-husky.md)** ⭐ ACTUALIZADO
  - Setup y configuración
  - Tests configurados (9 tests pasando)
  - Comandos disponibles

### Linting y Formato
- **[Configuración Biome](configuracion-biome.md)**
  - Setup de Biome
  - Reglas y configuración
  - Integración con VS Code

## 🧪 Testing

### Vitest
- **Estado actual:** ✅ Configurado y funcionando
- **Tests:** 9 tests pasando en Button.test.tsx
- **Comandos:**
  - `pnpm test` - Ejecutar todos los tests
  - `pnpm test:watch` - Modo watch
  - `pnpm test:ui` - UI interactiva

## 🎯 Convenciones y Estándares

### Código
- **TypeScript estricto:** Modo strict habilitado
- **ESM:** Sintaxis moderna
- **Tailwind CSS:** Única solución de estilos
- **pnpm:** Gestor de paquetes exclusivo

### Componentes
- Componentes funcionales
- Props explícitas con TypeScript
- Accesibilidad WCAG 2.1 AA
- Dark mode completo
- Sin layout shift (no usar `hover:scale`)

### Colores
- Usar tokens y roles definidos en PALETA-COLOR-SISTEMA.md
- Evitar duplicar hex o paletas en documentación secundaria
- Contraste mínimo 4.5:1 para texto

### Tests
- Tests unitarios con Vitest
- Testing Library para componentes
- Cobertura de accesibilidad
- Setup en `src/test/setup.ts`

### Git Workflow
- Pre-commit: `pnpm check` (lint + format)
- Pre-push: `pnpm test` (todos los tests)
- Commits pequeños y descriptivos
- PRs pequeños y enfocados



## 📖 Documentos por Categoría

### Esenciales
1. [README.md](../README.md)
2. [AGENTS.md](../AGENTS.md) - Convenciones del proyecto
3. [UI-UX-IMPROVEMENTS.md](UI-UX-IMPROVEMENTS.md)

### Componentes y Diseño
1. [use-variant-colors-components.md](use-variant-colors-components.md)
2. [use-dark-light-examples.md](use-dark-light-examples.md)
3. [PALETA-COLOR-SISTEMA.md](PALETA-COLOR-SISTEMA.md)

### Internacionalización
1. [COMPLETE-CONFIG.md](COMPLETE-CONFIG.md)
2. [next-intl-quick-reference.md](next-intl-quick-reference.md)
3. [next-intl-examples.md](next-intl-examples.md)

### Calidad y Testing
1. [husky/git-hooks.md](husky/git-hooks.md)
2. [husky/configuracion-husky.md](husky/configuracion-husky.md)
3. [configuracion-biome.md](configuracion-biome.md)

---

**Mantenido por:** Equipo de Desarrollo BarberApp  
**Última actualización:** Febrero 5, 2026  
**Versión de documentación:** 2.0
