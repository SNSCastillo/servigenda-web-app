# Ejemplos Prácticos de next-intl con Next.js

## 📚 Índice
1. [Ejemplo 1: Traducción en Página Principal](#ejemplo-1-traducción-en-página-principal)
2. [Ejemplo 2: Componente con Toggle de Idioma](#ejemplo-2-componente-con-toggle-de-idioma)
3. [Ejemplo 3: Diccionarios Anidados](#ejemplo-3-diccionarios-anidados)
4. [Ejemplo 4: Validación y Manejo de Errores](#ejemplo-4-validación-y-manejo-de-errores)
5. [Ejemplo 5: Layout Multilevel](#ejemplo-5-layout-multilevel)
6. [Troubleshooting Común](#troubleshooting-común)

---

## Ejemplo 1: Traducción en Página Principal

Este ejemplo muestra cómo traducir la página de inicio usando tanto Server como Client Components.

### Archivos Necesarios

**1. Diccionarios (`src/dictionaries/es.json` y `en.json`)**

```json
// src/dictionaries/es.json
{
  "home": {
    "title": "Barbería App",
    "subtitle": "El mejor lugar para tu corte de cabello",
    "description": "Descubre nuestros servicios profesionales en un ambiente moderno y relajante",
    "bookButton": "Reservar"
  },
  "services": {
    "haircut": {
      "title": "Cortes Modernos",
      "description": "Estilos actuales y tendencias que se adaptan a tu personalidad",
      "button": "Reservar Corte"
    },
    "shaving": {
      "title": "Afeitado Tradicional",
      "description": "Experiencia clásica con navaja y técnicas tradicionales",
      "button": "Agendar Afeitado"
    },
    "beard": {
      "title": "Cuidado de Barba",
      "description": "Arreglo, perfilado y mantenimiento profesional de tu barba",
      "button": "Cuidar Barba"
    }
  }
}
```

```json
// src/dictionaries/en.json
{
  "home": {
    "title": "Barber Shop App",
    "subtitle": "The best place for your haircut",
    "description": "Discover our professional services in a modern and relaxing environment",
    "bookButton": "Book Now"
  },
  "services": {
    "haircut": {
      "title": "Modern Haircuts",
      "description": "Current styles and trends that adapt to your personality",
      "button": "Book Haircut"
    },
    "shaving": {
      "title": "Traditional Shaving",
      "description": "Classic experience with razor and traditional techniques",
      "button": "Schedule Shaving"
    },
    "beard": {
      "title": "Beard Care",
      "description": "Professional trimming, shaping and maintenance of your beard",
      "button": "Take Care of Beard"
    }
  }
}
```

**2. Página Principal**

```typescript
// src/app/[locale]/page.tsx
'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { HeadingDark } from '@/components/ui/HeadingDark';
import { TextDark } from '@/components/ui/TextDark';

export default function Home() {
  const t = useTranslations('home');
  const tServices = useTranslations('services');

  // Array de servicios para mapear
  const services = ['haircut', 'shaving', 'beard'] as const;

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="text-center space-y-4 p-8">
        <HeadingDark level={1}>
          {t('title')}
        </HeadingDark>
        <HeadingDark level={2}>
          {t('subtitle')}
        </HeadingDark>
        <TextDark size="large">
          {t('description')}
        </TextDark>
        <Button variant="primary" size="lg">
          {t('bookButton')}
        </Button>
      </section>

      {/* Servicios */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
        {services.map((service) => (
          <Card key={service} variant="primary">
            <HeadingDark level={3}>
              {tServices(`${service}.title`)}
            </HeadingDark>
            <TextDark>
              {tServices(`${service}.description`)}
            </TextDark>
            <Button variant="secondary">
              {tServices(`${service}.button`)}
            </Button>
          </Card>
        ))}
      </section>
    </main>
  );
}
```

### ✅ Resultado

- `/es` → Muestra texto en español
- `/en` → Muestra texto en inglés

---

## Ejemplo 2: Componente con Toggle de Idioma

Crear un selector de idioma funcional que cambie entre ES/EN.

**`src/components/LanguageSwitcher.tsx`:**

```typescript
'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import clsx from 'clsx';

type LanguageSwitcherProps = {
  className?: string;
};

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale();
  
  const languages = [
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'en', label: 'English', flag: '🇺🇸' }
  ] as const;

  return (
    <div className={clsx('flex gap-2', className)}>
      {languages.map(({ code, label, flag }) => (
        <Link
          key={code}
          locale={code}
          href="/"
          className={clsx(
            'px-3 py-1 rounded transition-colors',
            locale === code
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          )}
        >
          <span>{flag} {label}</span>
        </Link>
      ))}
    </div>
  );
}
```

**Uso en Header:**

```typescript
// src/app/[locale]/layout.tsx
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default async function LocaleLayout({ 
  children, 
  params 
}: Props) {
  const { locale } = await params;

  return (
    <html lang={locale}>
      <body>
        <header className="flex justify-between items-center p-4">
          <h1>Barbería App</h1>
          <LanguageSwitcher />
        </header>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

### ✅ Resultado

- Selector visual en el header
- Click en "Español" → va a `/es`
- Click en "English" → va a `/en`
- Indicador visual del idioma activo

---

## Ejemplo 3: Diccionarios Anidados

Cómo estructurar diccionarios complejos para mejor organización.

### Estructura Recomendada

**`src/dictionaries/es.json`:**

```json
{
  "common": {
    "buttons": {
      "save": "Guardar",
      "cancel": "Cancelar",
      "delete": "Eliminar",
      "edit": "Editar"
    },
    "messages": {
      "error": "Hubo un error",
      "success": "Operación exitosa",
      "loading": "Cargando..."
    }
  },
  "navigation": {
    "home": "Inicio",
    "about": "Acerca De",
    "services": "Servicios",
    "contact": "Contacto"
  },
  "home": {
    "hero": {
      "title": "Bienvenido a Barbería App",
      "subtitle": "Tu lugar de confianza",
      "cta": "Reservar Ahora"
    },
    "benefits": {
      "professional": "Profesionales Experimentados",
      "clean": "Ambiente Limpio",
      "modern": "Técnicas Modernas"
    }
  },
  "services": {
    "haircut": {
      "title": "Cortes Modernos",
      "description": "Los mejores estilos del momento",
      "price": "desde $20"
    },
    "beard": {
      "title": "Cuidado de Barba",
      "description": "Arreglo y mantenimiento profesional",
      "price": "desde $15"
    }
  },
  "about": {
    "title": "Acerca de Nosotros",
    "founded": "Fundada en 2015",
    "mission": "Ofrecer servicios de barbería de calidad"
  }
}
```

### Componentes con Diccionarios Anidados

**Componente Navigation:**

```typescript
'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export function Navigation() {
  const t = useTranslations('navigation');

  return (
    <nav className="flex gap-4">
      <Link href="/">{t('home')}</Link>
      <Link href="/about">{t('about')}</Link>
      <Link href="/services">{t('services')}</Link>
      <Link href="/contact">{t('contact')}</Link>
    </nav>
  );
}
```

**Componente de Servicios:**

```typescript
'use client';

import { useTranslations } from 'next-intl';

export function ServicesList() {
  const t = useTranslations('services');
  const tCommon = useTranslations('common.buttons');

  const serviceKeys = ['haircut', 'beard'] as const;

  return (
    <div className="space-y-4">
      {serviceKeys.map((key) => (
        <div key={key} className="border p-4 rounded">
          <h3>{t(`${key}.title`)}</h3>
          <p>{t(`${key}.description`)}</p>
          <p className="text-sm text-gray-500">{t(`${key}.price`)}</p>
          <button>{tCommon('save')}</button>
        </div>
      ))}
    </div>
  );
}
```

---

## Ejemplo 4: Validación y Manejo de Errores

Cómo validar locales y manejar errores correctamente.

**`src/app/[locale]/layout.tsx`:**

```typescript
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

// Generar metadatos dinámicos según locale
export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<string, string> = {
    es: 'Barbería App - El Mejor Lugar para tu Corte',
    en: 'Barber Shop App - Best Place for Your Haircut'
  };

  const descriptions: Record<string, string> = {
    es: 'Agenda tu cita en la barbería de la ciudad',
    en: 'Book your appointment at the best barber shop in town'
  };

  return {
    title: titles[locale] || titles['es'],
    description: descriptions[locale] || descriptions['es']
  };
}

export default async function LocaleLayout({ 
  children, 
  params 
}: Props) {
  const { locale } = await params;

  // ✅ Validar que el locale sea válido
  if (!hasLocale(routing.locales, locale)) {
    console.warn(`Locale "${locale}" not supported. Redirecting to not-found.`);
    notFound(); // Muestra not-found.tsx
  }

  // ✅ Cargar diccionario con error handling
  let messages;
  try {
    messages = (
      await import(`@dictionaries/${locale}.json`)
    ).default;
  } catch (error) {
    console.error(`Failed to load dictionary for locale: ${locale}`, error);
    // Fallback al diccionario en español
    messages = (
      await import('@dictionaries/es.json')
    ).default;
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

**`src/app/[locale]/not-found.tsx`:**

```typescript
'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('errors');

  return (
    <div className="text-center space-y-4 p-8">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-xl">{t('notFound')}</p>
      <Link href="/" className="text-blue-500 hover:underline">
        {t('backHome')}
      </Link>
    </div>
  );
}
```

**Diccionarios con errores (`es.json`):**

```json
{
  "errors": {
    "notFound": "Página no encontrada",
    "backHome": "Volver al inicio",
    "serverError": "Error del servidor"
  }
}
```

---

## Ejemplo 5: Layout Multilevel

Cómo usar next-intl en múltiples niveles de layout.

### Estructura

```
app/
├── [locale]/
│   ├── layout.tsx           ← Layout raíz con NextIntlClientProvider
│   ├── page.tsx
│   ├── dashboard/
│   │   ├── layout.tsx       ← Sublayout (usa translations del padre)
│   │   ├── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   └── about/
│       └── page.tsx
```

### Código

**`src/app/[locale]/layout.tsx` - Layout Raíz:**

```typescript
import { NextIntlClientProvider } from 'next-intl';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ 
  children, 
  params 
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = (
    await import(`@dictionaries/${locale}.json`)
  ).default;

  return (
    <html lang={locale}>
      <body>
        {/* ← Provider solo aquí, en el root */}
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

**`src/app/[locale]/dashboard/layout.tsx` - Sublayout:**

```typescript
'use client';

import { useTranslations } from 'next-intl';
import { Sidebar } from '@/components/dashboard/Sidebar';

type Props = {
  children: React.ReactNode;
};

export default function DashboardLayout({ children }: Props) {
  const t = useTranslations('dashboard');

  return (
    <div className="flex">
      <Sidebar title={t('sidebar.title')} />
      <main className="flex-1 p-4">
        {children}
      </main>
    </div>
  );
}
```

**`src/app/[locale]/dashboard/page.tsx`:**

```typescript
'use client';

import { useTranslations } from 'next-intl';
import { Card } from '@/components/ui/Card';

export default function DashboardPage() {
  const t = useTranslations('dashboard');

  return (
    <div className="space-y-4">
      <h1>{t('title')}</h1>
      <Card>{t('welcome')}</Card>
    </div>
  );
}
```

**`src/app/[locale]/dashboard/settings/page.tsx`:**

```typescript
'use client';

import { useTranslations } from 'next-intl';

export default function SettingsPage() {
  const t = useTranslations('settings');

  return (
    <div className="space-y-4">
      <h1>{t('title')}</h1>
      <form className="space-y-2">
        <label>{t('language')}</label>
        <input type="text" placeholder={t('languagePlaceholder')} />
        <button type="submit">{t('save')}</button>
      </form>
    </div>
  );
}
```

**Diccionarios (`es.json`):**

```json
{
  "dashboard": {
    "title": "Panel de Control",
    "welcome": "Bienvenido a tu panel",
    "sidebar": {
      "title": "Menú Principal"
    }
  },
  "settings": {
    "title": "Configuración",
    "language": "Idioma",
    "languagePlaceholder": "Selecciona un idioma",
    "save": "Guardar Cambios"
  }
}
```

---

## Troubleshooting Común

### ❌ Error: "useTranslations is not available"

**Problema:** Usas `useTranslations()` en un Server Component.

```typescript
// ❌ Incorrecto
export default async function Page() {
  const t = useTranslations(); // Error: no puedes usar hooks en Server Components
}
```

**Solución:** Usa `await getTranslations()`:

```typescript
// ✅ Correcto
import { getTranslations } from 'next-intl/server';

export default async function Page() {
  const t = await getTranslations();
}
```

---

### ❌ Error: "Cannot find module '@dictionaries/...'"

**Problema:** El alias `@dictionaries` no está configurado.

**Solución:** Verificar `tsconfig.json`:

```json
{
  "paths": {
    "@dictionaries/*": ["./src/dictionaries/*"]
  }
}
```

---

### ❌ Traducción muestra `key.notranslation`

**Problema:** La clave no existe en el diccionario.

```typescript
const t = useTranslations('home');
t('nonexistent'); // → "home.nonexistent"
```

**Solución:** Revisar los diccionarios JSON:

```bash
# Verificar que exista la clave
grep -r "welcome" src/dictionaries/
```

---

### ❌ Link no cambia el locale

**Problema:** No estás usando el `Link` de next-intl.

```typescript
// ❌ Incorrecto
import Link from 'next/link';
<Link href="/es">Español</Link>
```

**Solución:** Usar el Link de next-intl:

```typescript
// ✅ Correcto
import { Link } from '@/i18n/navigation';
<Link locale="es" href="/">Español</Link>
```

---

### ❌ Diccionarios no se cargan dinámicamente

**Problema:** Intentas cargar el diccionario en Client Component.

```typescript
// ❌ Incorrecto
'use client';
const messages = await import(`@dictionaries/es.json`); // No puedes hacer await
```

**Solución:** Cargar en Server Component (layout):

```typescript
// ✅ Correcto - En layout.tsx (Server Component)
const messages = await import(`@dictionaries/${locale}.json`);

// Luego pasar via NextIntlClientProvider
<NextIntlClientProvider messages={messages}>
  {children}
</NextIntlClientProvider>
```

---

### ✅ Checklist de Configuración

- [x] `next-intl` instalado: `pnpm add next-intl`
- [x] Plugin agregado en `next.config.ts`
- [x] Carpeta `src/i18n/` con `routing.ts`, `request.ts`, `navigation.ts`
- [x] Carpeta `src/dictionaries/` con `es.json`, `en.json`
- [x] `app/[locale]/` estructura creada
- [x] `NextIntlClientProvider` en layout raíz
- [x] Alias `@dictionaries` en `tsconfig.json`
- [x] `hasLocale` validación en layout

---

**Última actualización:** 11 de Noviembre, 2025
