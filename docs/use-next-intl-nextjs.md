# Integración de next-intl con Next.js 16 (App Router)

> ⚠️ **Versión:** Este documento está optimizado para **Next.js 16.0.1** con `next-intl@4.4.0+`

## 📋 Tabla de Contenidos
1. [Introducción](#introducción)
2. [Novedades en Next.js 16](#novedades-en-nextjs-16)
3. [Configuración Base](#configuración-base)
4. [Routing Multiidioma](#routing-multiidioma)
5. [Server Components vs Client Components](#server-components-vs-client-components)
6. [Uso en Componentes](#uso-en-componentes)
7. [Gestión de Diccionarios](#gestión-de-diccionarios)
8. [Cambio Dinámico de Idioma](#cambio-dinámico-de-idioma)
9. [Mejores Prácticas](#mejores-prácticas)

---

## Introducción

`next-intl` es una librería de internacionalización (i18n) específicamente diseñada para Next.js App Router. A diferencia de soluciones genéricas, **next-intl está optimizada para**:

- ✅ Server Components y async rendering
- ✅ App Router con params dinámicos
- ✅ Soporte nativo para múltiples idiomas
- ✅ Carga de diccionarios optimizada
- ✅ TypeScript first

> **¿Por qué next-intl en lugar de i18next?**  
> Mientras que i18next es más genérica, next-intl:
> - Se integra perfectamente con el App Router de Next.js 13+
> - Maneja automáticamente las rutas con locale (`/es/about`, `/en/about`)
> - Permite mezclar Server Components (`useTranslations` en servidor) con Client Components
> - Optimiza la carga de diccionarios al nivel de ruta

---

## Novedades en Next.js 16

### 🎯 Características Clave de Next.js 16

**Next.js 16** introduce varios cambios importantes comparado con versiones anteriores:

| Característica | Cambio | Impacto |
|--------|--------|--------|
| **Turbopack** | Compilador más rápido | Build ~4x más rápido |
| **React 19** | Server Components mejorados | Mejor soporte async/await |
| **Async Components** | Componentes nativamente async | `params` siempre es `Promise` |
| **Streaming** | Renderizado progresivo | UX más fluida |
| **Module Federation** | Micro-frontends nativos | Apps modulares |

### 🔄 Cambios Clave en Params

**Next.js 16 unificó el manejo de params:**

```typescript
// ✅ Next.js 16 - Params SIEMPRE es Promise
type Props = {
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
};

export default async function Layout({ params }: Props) {
  const { locale } = await params; // ← Siempre hacer await
  return <div>{locale}</div>;
}
```

**¿Por qué Promise?**
- Next.js 16 optimiza el renderizado con streaming
- Los params se resuelven de forma asíncrona
- Permite mejor manejo de errores
- Compatibilidad con Future API

### 📊 Comparativa: Next.js 13 vs 16

| Aspecto | Next.js 13-15 | Next.js 16 |
|--------|--------------|----------|
| **Params** | Pueden ser síncronos | SIEMPRE Promise |
| **Compilador** | Webpack | Turbopack (por defecto) |
| **React** | 18 | 19 |
| **Async Layout** | Opcional | Estándar |
| **Streaming** | Experimental | Estable |
| **TypeScript** | 5.0+ | 5.0+ |

### 🚀 Optimizaciones de Next.js 16 para i18n

1. **Mejor resolución de diccionarios** con async imports
2. **Streaming de traducciones** para páginas grandes
3. **Caching optimizado** de locales
4. **Mejor performance** con Turbopack

---

## Configuración Base

### 1️⃣ Instalación

```bash
pnpm add next-intl
# Versiones recomendadas para Next.js 16
# next@16.0.1
# next-intl@4.4.0+
# react@19.2.0+
```

### 2️⃣ Plugin de Next.js (`next.config.ts`)

En **Next.js 16**, el plugin de next-intl se integra perfectamente con Turbopack:

```typescript
import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  // Configuración de Next.js 16
  experimental: {
    // Turbopack está habilitado por defecto
    // pero puedes personalizarlo aquí si es necesario
  }
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
```

**¿Qué hace el plugin?**
- ✅ Configura automáticamente el routing con soporte para locale
- ✅ Optimiza la resolución de diccionarios con Turbopack
- ✅ Valida las rutas localizadas
- ✅ Optimiza el streaming de diccionarios

### 3️⃣ Configuración de Rutas (`src/i18n/routing.ts`)

```typescript
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  // Lista de idiomas soportados
  locales: ['es', 'en'],
  
  // Idioma por defecto cuando no se especifica uno
  defaultLocale: 'es',
  
  // Siempre mostrar el prefijo de idioma en la URL
  // 'always'  → /es/about, /en/about (recomendado para i18n)
  // 'asNeeded' → /about (por defecto usa defaultLocale), /en/about
  localePrefix: 'always'
});
```

**Opciones disponibles:**
- `locales`: `string[]` - Lista de códigos ISO de idioma (ej: `'es'`, `'en'`, `'fr'`)
- `defaultLocale`: `string` - Idioma por defecto para rutas sin locale
- `localePrefix`: `'always' | 'asNeeded' | 'never'` - Cómo mostrar el locale en URLs
- `pathnames`: `Record<string, string>` - Rutas traducidas (ej: `/about` → `/es/acerca-de`)

---

---

## Routing Multiidioma

### 📁 Estructura de Carpetas

Con `localePrefix: 'always'`, tu estructura debe ser:

```
app/
├── [locale]/
│   ├── layout.tsx           ← Layout raíz con NextIntlClientProvider
│   ├── page.tsx             ← /es, /en (home)
│   ├── about/
│   │   └── page.tsx         ← /es/about, /en/about
│   └── not-found.tsx        ← Manejador de 404 localizado
├── middleware.ts            ← Validar y redirigir locale
└── ...
```

### 🔗 Rutas Generadas

Con esta estructura:
- `GET /es` → `app/[locale]/page.tsx` con `locale = 'es'`
- `GET /en` → `app/[locale]/page.tsx` con `locale = 'en'`
- `GET /es/about` → `app/[locale]/about/page.tsx` con `locale = 'es'`
- `GET /invalid-locale` → `not-found()`

### ⚠️ Manejo de Locales Inválidos

En tu **layout.tsx**, valida el locale:

```typescript
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';

export default async function LocaleLayout({ 
  children, 
  params 
}: Props) {
  const { locale } = await params; // ← params es una Promise
  
  // Validar que el locale sea válido
  if (!hasLocale(routing.locales, locale)) {
    notFound(); // Muestra not-found.tsx
  }

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

---

## Server Components vs Client Components

### 🖥️ Server Components (Componentes de Servidor)

**Ventajas:**
- Acceso directo a bases de datos
- Variables de entorno seguras
- Sin enviar JS al cliente
- Mejor rendimiento

**En next-intl:**
```typescript
// app/[locale]/page.tsx
import { getTranslations } from 'next-intl/server';

export default async function Page() {
  const t = await getTranslations('server-component');
  
  return <h1>{t('welcome')}</h1>; // "Bienvenido"
}
```

> ⚠️ **Importante:** En Server Components, usas `await getTranslations()` (función asíncrona)

### 💻 Client Components (Componentes de Cliente)

**Ventajas:**
- Interactividad en tiempo real
- Acceso a APIs del navegador
- Event listeners

**En next-intl:**
```typescript
// components/ui/ThemeToggle.tsx
'use client';
import { useTranslations } from 'next-intl';

export function ThemeToggle() {
  const t = useTranslations('theme');
  
  return <button>{t('toggle')}</button>;
}
```

> ✅ En Client Components, usas `useTranslations()` (hook, sin await)

### 🔀 Comparativa

| Aspecto | Server Component | Client Component |
|--------|-----------------|-----------------|
| Hook | `await getTranslations()` | `useTranslations()` |
| Context | Via prop `locale` | Via `NextIntlClientProvider` |
| Casos de uso | Layouts, páginas estáticas | Botones, modales, interacción |

---

## Uso en Componentes

### ✅ Server Component - Página Principal

```typescript
// src/app/[locale]/page.tsx
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/Button';

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations('server-component');
  
  return (
    <main>
      <h1>{t('welcome')}</h1>
      <Button>{t('reserve')}</Button>
    </main>
  );
}
```

**Diccionario (`es.json`):**
```json
{
  "server-component": {
    "welcome": "Bienvenido",
    "reserve": "Reservar"
  }
}
```

**Resultado en `/es`:**
```
Bienvenido
[Reservar]
```

### ✅ Client Component - Toggle de Tema

```typescript
// src/components/ui/ThemeToggle.tsx
'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export function ThemeToggle() {
  const t = useTranslations('theme');
  const [isDark, setIsDark] = useState(false);
  
  return (
    <button onClick={() => setIsDark(!isDark)}>
      {isDark ? t('lightMode') : t('darkMode')}
    </button>
  );
}
```

### ✅ Componente de Tarjeta (Card) - Reutilizable

```typescript
// src/components/ui/Card.tsx
'use client';
import { useTranslations } from 'next-intl';

type CardProps = {
  serviceKey: string; // ej: 'haircut', 'beard'
};

export function Card({ serviceKey }: CardProps) {
  const t = useTranslations(`services.${serviceKey}`);
  
  return (
    <div className="card">
      <h3>{t('title')}</h3>
      <p>{t('description')}</p>
      <button>{t('actionButton')}</button>
    </div>
  );
}
```

**Diccionario (`es.json`):**
```json
{
  "services": {
    "haircut": {
      "title": "Cortes Modernos",
      "description": "Estilos actuales...",
      "actionButton": "Reservar Corte"
    },
    "beard": {
      "title": "Cuidado de Barba",
      "description": "Arreglo profesional...",
      "actionButton": "Cuidar Barba"
    }
  }
}
```

---

## Gestión de Diccionarios

### 📂 Estructura de Archivos

```
src/dictionaries/
├── es.json    ← Diccionario español
└── en.json    ← Diccionario inglés
```

### 📄 Ejemplo de Diccionarios

**`src/dictionaries/es.json`:**
```json
{
  "server-component": {
    "welcome": "Bienvenido a Barbería App"
  },
  "counter": {
    "increment": "Incrementar",
    "decrement": "Decrementar"
  },
  "services": {
    "haircut": {
      "title": "Cortes Modernos",
      "description": "Estilos actuales y tendencias"
    }
  },
  "common": {
    "language": "Idioma"
  }
}
```

**`src/dictionaries/en.json`:**
```json
{
  "server-component": {
    "welcome": "Welcome to Barber App"
  },
  "counter": {
    "increment": "Increment",
    "decrement": "Decrement"
  },
  "services": {
    "haircut": {
      "title": "Modern Haircuts",
      "description": "Current styles and trends"
    }
  },
  "common": {
    "language": "Language"
  }
}
```

### 🔄 Carga Dinámica en Layout

En `app/[locale]/layout.tsx`, los diccionarios se cargan dinámicamente:

```typescript
export default async function LocaleLayout({ 
  children, 
  params 
}: Props) {
  const { locale } = await params;

  // Cargar diccionario dinámicamente según locale
  const messages = (
    await import(`@dictionaries/${locale}.json`)
  ).default;

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

**¿Por qué `@dictionaries`?**
- Es un alias configurado en `tsconfig.json`:
  ```json
  "paths": {
    "@dictionaries/*": ["./src/dictionaries/*"]
  }
  ```
- Permite imports más limpios: `@dictionaries/es.json` en lugar de `../../../dictionaries/es.json`

---

## Cambio Dinámico de Idioma

### 🔗 Usando Componente Link Localizado

next-intl proporciona un `Link` que **automáticamente** maneja el locale:

```typescript
// src/i18n/navigation.ts
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

export const { Link, redirect, usePathname, useRouter } = 
  createNavigation(routing);
```

**Uso en Componente:**
```typescript
'use client';
import { Link } from '@/i18n/navigation';

export function LanguageSwitcher() {
  return (
    <div>
      {/* Cambia a español, manteniendo la ruta actual */}
      <Link locale="es" href="/">Español</Link>
      
      {/* Cambia a inglés */}
      <Link locale="en" href="/">English</Link>
    </div>
  );
}
```

**¿Qué hace Link?**
- `locale="es"` → Cambia el locale a español
- `href="/"` → Mantiene o navega a una ruta específica
- **Automáticamente** antepone el prefix locale: `/` → `/es`

### 📍 Obtener el Locale Actual

```typescript
'use client';
import { useLocale } from 'next-intl';

export function CurrentLanguage() {
  const locale = useLocale(); // 'es' o 'en'
  
  return <p>Idioma actual: {locale}</p>;
}
```

### 🚀 Cambio de Idioma en Server Component

```typescript
// app/[locale]/page.tsx
import { redirect } from '@/i18n/navigation';

export default async function Page() {
  // Al llamar esto, redirige al locale especificado
  // redirect({ locale: 'en', href: '/about' });
  
  return <div>Página</div>;
}
```

---

## Mejores Prácticas

### ✅ DO's

1. **Organizar diccionarios por namespaces:**
   ```json
   {
     "navigation": { "home": "Inicio" },
     "services": { "haircut": "Corte" },
     "common": { "save": "Guardar" }
   }
   ```
   Luego acceder con `t('navigation.home')` o `getTranslations('navigation')`

2. **Usar `getTranslations()` en Server Components:**
   ```typescript
   const t = await getTranslations('page-name');
   ```

3. **Usar `useTranslations()` en Client Components:**
   ```typescript
   const t = useTranslations('page-name');
   ```

4. **Validar locales en layout:**
   ```typescript
   if (!hasLocale(routing.locales, locale)) {
     notFound();
   }
   ```

5. **Aprovechar `@dictionaries` alias:**
   ```typescript
   await import(`@dictionaries/${locale}.json`)
   ```

### ❌ DON'Ts

1. **NO importar diccionarios en el lado del cliente innecesariamente:**
   ```typescript
   // ❌ Evita esto en Client Components
   import es from '@dictionaries/es.json';
   ```

2. **NO olvidar `'use client'` en componentes que usan `useTranslations()`:**
   ```typescript
   // ❌ Esto fallará
   import { useTranslations } from 'next-intl';
   export default function Component() {
     const t = useTranslations();
   }
   
   // ✅ Correcto
   'use client';
   import { useTranslations } from 'next-intl';
   export default function Component() {
     const t = useTranslations();
   }
   ```

3. **NO mezclar `getTranslations()` y `useTranslations()` en el mismo componente:**
   ```typescript
   // ❌ Incorrecto
   'use client';
   import { getTranslations } from 'next-intl/server'; // No funciona en cliente
   
   export default function Component() {
     const t = await getTranslations(); // Error: no puedes hacer await en cliente
   }
   ```

4. **NO hardcodear strings si puedes traducirlos:**
   ```typescript
   // ❌ Evita hardcoding
   return <button>Reservar</button>;
   
   // ✅ Usa traducción
   return <button>{t('reserve')}</button>;
   ```

---

## Casos de Uso Reales en tu Proyecto

### 📌 Caso 1: Home Page con Traducción

**`app/[locale]/page.tsx`:**
```typescript
'use client';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function Home() {
  const t = useTranslations('server-component');

  return (
    <div>
      <h1>{t('welcome')}</h1>
      
      <section className="grid grid-cols-3 gap-4">
        <Card variant="primary">
          <h3>{t('services.haircut.title')}</h3>
          <p>{t('services.haircut.description')}</p>
          <Button>{t('services.haircut.action')}</Button>
        </Card>
        
        <Card variant="secondary">
          <h3>{t('services.beard.title')}</h3>
          <Button>{t('services.beard.action')}</Button>
        </Card>
      </section>
    </div>
  );
}
```

### 📌 Caso 2: Componente con Cambio de Idioma

```typescript
'use client';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';

export function LanguageSwitcher() {
  const locale = useLocale();
  
  return (
    <nav>
      <Link 
        locale="es" 
        href="/" 
        className={locale === 'es' ? 'active' : ''}
      >
        Español
      </Link>
      
      <Link 
        locale="en" 
        href="/" 
        className={locale === 'en' ? 'active' : ''}
      >
        English
      </Link>
    </nav>
  );
}
```

### 📌 Caso 3: Rutas Traducidas (Pathnames)

Si quieres `/es/acerca-de` en lugar de `/es/about`:

**`src/i18n/routing.ts`:**
```typescript
export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  localePrefix: 'always',
  
  // ← Agregar esto
  pathnames: {
    '/': '/',
    '/about': {
      es: '/acerca-de',
      en: '/about'
    }
  }
});
```

**Estructura:**
```
app/[locale]/
├── (about)/
│   └── [[...slug]]/page.tsx
```

**Link automático:**
```typescript
<Link href="/about" locale="es">
  {/* Genera: /es/acerca-de */}
</Link>
```

---

## Resumen Rápido

| Tarea | Dónde | Cómo |
|------|-------|------|
| Traducir en Server Component | `app/[locale]/page.tsx` | `const t = await getTranslations('key')` |
| Traducir en Client Component | `components/Button.tsx` | `const t = useTranslations('key')` |
| Cambiar idioma | Cualquier lugar con evento | `<Link locale="en" href="/"></Link>` |
| Obtener locale actual | Client Component | `const locale = useLocale()` |
| Agregar diccionario | `src/dictionaries/` | Crear `es.json`, `en.json` |
| Validar locale | `app/[locale]/layout.tsx` | `if (!hasLocale(...)) notFound()` |

---

## ⚡ Optimizaciones de Next.js 16 para i18n

### 🚀 Turbopack (Compilador por defecto)

Next.js 16 usa **Turbopack** por defecto, que:
- Compila 4x más rápido que Webpack
- Mejora el HMR (Hot Module Reload)
- Optimiza mejor la carga de diccionarios
- Reduce el tamaño de bundle

### 📦 Streaming de Diccionarios

Con Next.js 16, los diccionarios se cargan y streamean más eficientemente:

```typescript
// ✅ Aprovecha el streaming automático
export default async function Layout({ params }: Props) {
  const { locale } = await params;
  
  // Next.js 16 optimiza esta carga automáticamente
  const messages = (
    await import(`@dictionaries/${locale}.json`)
  ).default;

  return (
    <html>
      <body>
        {/* Streaming automático de diccionarios */}
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

### 🎯 React 19 y Server Components Avanzados

Next.js 16 con React 19 ofrece:
- Server Components 100% async
- Mejor manejo de suspense
- Soporte para `use` hook
- Performance mejorado

---

## Enlaces Útiles

- [Documentación oficial de next-intl](https://next-intl-docs.vercel.app/)
- [Next.js 16 - Novedades](https://nextjs.org/blog/next-16)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Internationalization (i18n) en Next.js 16](https://nextjs.org/docs/app/building-your-application/routing/internationalization)

---

**Última actualización:** 11 de Noviembre, 2025
**Versión de Next.js:** 16.0.1 ✅
**Versión de next-intl:** 4.4.0+
**Versión de React:** 19.2.0+
**Compilador:** Turbopack (por defecto)
