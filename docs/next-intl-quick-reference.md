# next-intl Quick Reference - Hoja de Trucos

> ✅ **Optimizado para Next.js 16.0.1 + Turbopack**

## 🚀 Setup Rápido

```typescript
// 1. next.config.ts
import createNextIntlPlugin from 'next-intl/plugin';
const withNextIntl = createNextIntlPlugin();
export default withNextIntl({});

// 2. src/i18n/routing.ts
import { defineRouting } from 'next-intl/routing';
export const routing = defineRouting({
  locales: ['es', 'en'],
  defaultLocale: 'es',
  localePrefix: 'always'
});

// 3. src/i18n/navigation.ts
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';
export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);
```

---

## 📝 Traducciones

### Server Components
```typescript
import { getTranslations } from 'next-intl/server';

export default async function Page() {
  const t = await getTranslations('namespace');
  return <h1>{t('key')}</h1>;
}
```

### Client Components
```typescript
'use client';
import { useTranslations } from 'next-intl';

export default function Component() {
  const t = useTranslations('namespace');
  return <h1>{t('key')}</h1>;
}
```

---

## 🌍 Cambio de Idioma

```typescript
'use client';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';

export function LanguageSwitcher() {
  const locale = useLocale();
  
  return (
    <>
      <Link locale="es" href="/">Español</Link>
      <Link locale="en" href="/">English</Link>
    </>
  );
}
```

---

## 📂 Estructura de Carpetas

```
app/
├── [locale]/
│   ├── layout.tsx
│   └── page.tsx

src/
├── dictionaries/
│   ├── es.json
│   └── en.json
├── i18n/
│   ├── routing.ts
│   ├── navigation.ts
│   └── request.ts
└── components/
```

---

## 📄 Ejemplo de Diccionario

```json
{
  "home": {
    "title": "Bienvenido",
    "services": {
      "haircut": "Corte"
    }
  }
}
```

**Uso:**
```typescript
t('home.title')           // "Bienvenido"
t('home.services.haircut') // "Corte"
```

---

## 🔑 Validación de Locale

```typescript
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';

if (!hasLocale(routing.locales, locale)) {
  notFound();
}
```

---

## 🔗 Links Localizados

```typescript
import { Link } from '@/i18n/navigation';

// Cambia locale manteniendo ruta
<Link locale="es" href="/">Inicio</Link>

// Navega a ruta diferente en otro idioma
<Link locale="en" href="/about">About</Link>
```

---

## 🎯 Casos de Uso

| Caso | Código |
|------|--------|
| Traducir en página | `const t = await getTranslations('home')` |
| Traducir en botón | `const t = useTranslations('common')` |
| Obtener locale actual | `const locale = useLocale()` |
| Cambiar idioma | `<Link locale="en" href="/"></Link>` |
| Validar locale | `if (!hasLocale(...)) notFound()` |

---

## ⚠️ Errores Comunes

| Error | Solución |
|-------|----------|
| `useTranslations is not available` | Usar `await getTranslations()` en Server Components |
| `Cannot find module '@dictionaries/...'` | Verificar alias en `tsconfig.json` |
| `key.notranslation` en UI | Agregar clave en `es.json` y `en.json` |
| Link no cambia locale | Usar `Link` de `@/i18n/navigation`, no de `next/link` |

---

## 📌 Checklist Mínimo

```typescript
// ✅ next.config.ts tiene plugin
// ✅ src/i18n/routing.ts existe
// ✅ src/i18n/navigation.ts existe
// ✅ app/[locale]/layout.tsx tiene NextIntlClientProvider
// ✅ src/dictionaries/{es,en}.json existen
// ✅ tsconfig.json tiene @dictionaries alias
// ✅ Carpeta app/[locale] (no app/pages)
```

---

## 🚀 Comandos Útiles

```bash
# Verificar alias funcionan
grep -r "@dictionaries" src/

# Buscar todas las traducciones
grep -r "useTranslations" src/

# Validar JSON de diccionarios
node -e "JSON.parse(require('fs').readFileSync('src/dictionaries/es.json'))"
```

---

**Última actualización:** 11 de Noviembre, 2025
**Next.js:** 16.0.1 ✅
**Compilador:** Turbopack (por defecto)
**Próxima consulta:** Ver `use-next-intl-nextjs.md` para documentación completa
