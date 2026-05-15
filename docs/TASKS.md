# 📋 Lista de Tareas - BarberApp Frontend

**Última actualización:** 5 de Febrero, 2026

---

### Testing Crítico
- [ ] Crear tests para Card component (6 variantes, onClick, keyboard nav)
- [ ] Crear tests para Loading component (spinners, skeleton, fullScreen)
- [ ] Crear tests para Header component (responsive menu, navigation)
- [ ] Ejecutar `pnpm test` para verificar todos los componentes
- [ ] Alcanzar >80% de cobertura de código

---

## 🎨 Prioridad Media (UI/UX)

### Componentes UI
- [ ] Crear Input component reutilizable con validación
- [ ] Crear Modal/Dialog component con focus trap
- [ ] Crear Toast notifications component con auto-dismiss
- [ ] Crear Table component con sorting y pagination
- [ ] Implementar Dark mode toggle UI persistente en localStorage

### Optimización de Componentes
- [ ] Considerar Server Components para home data fetching
- [ ] Separar componentes interactivos pequeños en páginas grandes
- [ ] Crear más Server Actions para API calls privadas
- [ ] Implementar composition patterns para mezclar Server/Client

---

## 📚 Prioridad Media (Documentación)

### Documentación Nueva
- [ ] Crear guía de contribución detallada en CONTRIBUTING.md
- [ ] Crear guía de deploy (desarrollo, staging, producción)
- [ ] Crear guía de environment variables (.env.example)
- [ ] Crear CHANGELOG.md con sistema de versionado

### Documentación Técnica
- [ ] Crear Storybook para documentar componentes interactivos
- [ ] Documentar migration path de client → server components
- [ ] Crear ejemplos de composition patterns
- [ ] Guía de uso del sistema de diseño (colores, tipografía, espaciado)

---

## ⚡ Prioridad Baja (Performance y Análisis)

### Performance
- [ ] Analizar bundle size con `@next/bundle-analyzer`
- [ ] Optimizar imágenes con next/image y lazy loading
- [ ] Implementar code splitting apropiado
- [ ] Configurar Cache-Control headers para assets estáticos
- [ ] Implementar Service Worker para PWA

### Testing y QA
- [ ] Probar en diferentes dispositivos (mobile, tablet, desktop)
- [ ] Probar en diferentes navegadores (Chrome, Firefox, Safari, Edge)
- [ ] Validar contraste con herramientas de accesibilidad (axe DevTools)
- [ ] Ejecutar Lighthouse para métricas de rendimiento

---

## 🎯 Checklist de Optimización Next.js 16

### Configuración
- [x] next.config.ts con createNextIntlPlugin()
- [x] TypeScript strict: true habilitado
- [x] Alias @dictionaries en tsconfig.json
- [ ] Cache-Control headers configurados para producción

### i18n (next-intl)
- [x] Diccionarios se cargan en Server Component
- [x] NextIntlClientProvider solo en layout raíz
- [x] Link de @/i18n/navigation para cambio de idioma
- [ ] useTranslations() usado solo en Client Components ('use client')
- [ ] await getTranslations() usado en Server Components
- [ ] hasLocale() implementado para validación en layout

### App Router y Server Components
- [ ] Todos los layouts son async (app/[locale]/layout.tsx)
- [ ] Parámetros son siempre Promise: params: Promise<{ locale: string }>
- [ ] Usar await params antes de acceder a propiedades
- [ ] generateStaticParams() implementado para rutas estáticas (SSG)
- [ ] Suspense implementado para componentes que cargan lentamente

---

## ✅ Completado (Referencia)
## 🔥 Prioridad Alta (Hacer Primero)

### Autenticación y Seguridad
- [x] Migrar `loginUser()` de `post.ts` para usar `loginAction()`
- [x] Migrar `logout()` de `post.ts` para usar `logoutAction()`
- [x] Actualizar `useAuth` hook para usar `getAuthStatus()`
- [x] Implementar React Server Actions en formularios de login

### UI/UX Improvements
- [x] Sistema de diseño profesional implementado y refinado hacia una paleta unificada
- [x] Button component con 8 variantes y accesibilidad WCAG 2.1 AA
- [x] Card component con 6 variantes e interactividad
- [x] Loading component con spinners y skeleton loaders
- [x] Header component responsive con mobile menu
- [x] Dark mode completo con custom properties CSS
- [x] Animaciones con soporte para prefers-reduced-motion

### Testing y Calidad
- [x] Vitest configurado y funcionando (9 tests pasando)
- [x] Git hooks con Husky (pre-commit: biome, pre-push: tests)
- [x] Biome configurado para lint y formato

### Arquitectura
- [x] Server vs Client Components documentado
- [x] Server Actions creadas para autenticación
- [x] Proxy Next.js 16 implementado (proxy.ts)
- [x] Secure layout optimizado como Server Component
- [x] Login migrado a Server Actions (loginAction)
- [x] Logout migrado a Server Actions (logoutAction)
- [x] Código obsoleto eliminado (post.ts, useAuth.ts)

### Documentación
- [x] README.md actualizado con features y tech stack
- [x] INDEX.md creado como índice central
- [x] UI-UX-IMPROVEMENTS.md documentando mejoras
- [x] SERVER-VS-CLIENT-COMPONENTS.md con guía completa
- [x] Git hooks documentados en husky/git-hooks.md
- [x] Componentes documentados en use-variant-colors-components.md

---

**Notas:**
- Usa `- [ ]` para tareas pendientes
- Usa `- [x]` para tareas completadas  
- Compatible con la extensión **Todo Tree** de VS Code
- Las tareas están ordenadas por prioridad y categoría
- Actualiza este archivo al completar tareas

