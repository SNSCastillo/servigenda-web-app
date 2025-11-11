# Configuración Completa - next-intl + Next.js 16

> Este archivo muestra toda la configuración necesaria para que next-intl funcione perfectamente en tu proyecto Next.js 16

## 📂 Archivos de Configuración Necesarios

### 1. `next.config.ts`

```typescript
import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  // ✅ Turbopack está habilitado por defecto en Next.js 16
  
  // Optimizaciones para i18n
  experimental: {
    ppr: 'incremental' // Partial Pre-rendering
  },

  // Headers para caching de diccionarios
  async headers() {
    return [
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ];
  }
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
```

---

### 2. `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["es2020", "dom", "dom.iterable"],
    "jsx": "react-jsx",
    "module": "esnext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "allowJs": true,
    "incremental": true,
    "noEmit": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@components/*": ["./src/components/*"],
      "@dictionaries/*": ["./src/dictionaries/*"],
      "@contexts/*": ["./src/context/*"],
      "@i18n/*": ["./src/i18n/*"]
    },
    "plugins": [
      {
        "name": "next"
      }
    ]
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts"
  ],
  "exclude": ["node_modules"]
}
```

---

### 3. `src/i18n/routing.ts`

```typescript
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  // Idiomas soportados
  locales: ['es', 'en'],
  
  // Idioma por defecto
  defaultLocale: 'es',
  
  // Prefijo de locale en la URL
  localePrefix: 'always'
});
```

---

### 4. `src/i18n/navigation.ts`

```typescript
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

export const {
  Link,
  redirect,
  usePathname,
  useRouter,
  getPathname
} = createNavigation(routing);
```

---

### 5. `src/i18n/request.ts`

```typescript
import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale
  };
});
```

---

### 6. `src/dictionaries/es.json`

```json
{
  "common": {
    "appName": "Barbería App",
    "language": "Idioma",
    "save": "Guardar",
    "cancel": "Cancelar",
    "delete": "Eliminar"
  },
  "navigation": {
    "home": "Inicio",
    "about": "Acerca De",
    "services": "Servicios",
    "contact": "Contacto"
  },
  "home": {
    "title": "Bienvenido a Barbería App",
    "subtitle": "El mejor lugar para tu corte de cabello",
    "description": "Descubre nuestros servicios profesionales en un ambiente moderno y relajante",
    "bookButton": "Reservar Ahora"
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

---

### 7. `src/dictionaries/en.json`

```json
{
  "common": {
    "appName": "Barber Shop App",
    "language": "Language",
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete"
  },
  "navigation": {
    "home": "Home",
    "about": "About",
    "services": "Services",
    "contact": "Contact"
  },
  "home": {
    "title": "Welcome to Barber Shop App",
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

---

### 8. `src/app/[locale]/layout.tsx`

```typescript
import { ReactNode } from 'react';
import { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { Geist, Geist_Mono } from 'next/font/google';
import { routing } from '@/i18n/routing';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
});

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<string, string> = {
    es: 'Barbería App - El Mejor Lugar para tu Corte',
    en: 'Barber App - Best Place for Your Haircut'
  };

  const descriptions: Record<string, string> = {
    es: 'Agenda tu cita en la barbería de la ciudad',
    en: 'Book your appointment at the best barber shop in town'
  };

  return {
    title: titles[locale] || titles.es,
    description: descriptions[locale] || descriptions.es
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params
}: Props) {
  const { locale } = await params;

  // Validar locale
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Cargar diccionarios
  let messages;
  try {
    messages = (
      await import(`@dictionaries/${locale}.json`)
    ).default;
  } catch (error) {
    console.error(`Error loading dictionary for ${locale}:`, error);
    messages = (
      await import('@dictionaries/es.json')
    ).default;
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

---

### 9. `src/app/[locale]/page.tsx`

```typescript
'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { HeadingDark } from '@/components/ui/HeadingDark';
import { TextDark } from '@/components/ui/TextDark';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function Home() {
  const t = useTranslations('home');
  const tServices = useTranslations('services');

  const services = ['haircut', 'shaving', 'beard'] as const;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b">
        <HeadingDark level={1}>
          {t('title')}
        </HeadingDark>
        <LanguageSwitcher />
      </header>

      {/* Main Content */}
      <main className="p-8 space-y-8">
        {/* Hero */}
        <section className="text-center space-y-4">
          <HeadingDark level={2}>
            {t('subtitle')}
          </HeadingDark>
          <TextDark size="large">
            {t('description')}
          </TextDark>
          <Button variant="primary">
            {t('bookButton')}
          </Button>
        </section>

        {/* Services Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
    </div>
  );
}
```

---

### 10. `src/components/LanguageSwitcher.tsx`

```typescript
'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import clsx from 'clsx';

export function LanguageSwitcher() {
  const locale = useLocale();

  const languages = [
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'en', label: 'English', flag: '🇺🇸' }
  ] as const;

  return (
    <div className="flex gap-2">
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

---

## 🚀 Instalación Rápida

### 1. Copiar toda la configuración

```bash
# Copia los archivos de configuración desde este documento
# a tu proyecto
```

### 2. Instalar dependencias

```bash
pnpm add next-intl
pnpm add -D @types/node @types/react
```

### 3. Verificar estructura

```bash
src/
├── app/
│   └── [locale]/
│       ├── layout.tsx
│       └── page.tsx
├── components/
│   └── LanguageSwitcher.tsx
├── dictionaries/
│   ├── es.json
│   └── en.json
└── i18n/
    ├── routing.ts
    ├── navigation.ts
    └── request.ts
```

### 4. Iniciar desarrollo

```bash
pnpm dev
```

### 5. Verificar en navegador

```
http://localhost:3000/es    → Página en español
http://localhost:3000/en    → Página en inglés
```

---

## ✅ Checklist Final

- [x] next.config.ts - Plugin agregado
- [x] tsconfig.json - Paths configurados
- [x] src/i18n/routing.ts - Creado
- [x] src/i18n/navigation.ts - Creado
- [x] src/i18n/request.ts - Creado
- [ ] src/dictionaries/es.json - Creado
- [ ] src/dictionaries/en.json - Creado
- [ ] app/[locale]/layout.tsx - Creado
- [ ] app/[locale]/page.tsx - Creado
- [ ] components/LanguageSwitcher.tsx - Creado
- [ ] pnpm dev - Funciona sin errores
- [ ] /es - Muestra contenido en español
- [ ] /en - Muestra contenido en inglés
- [ ] Cambio de idioma funciona

---

**Última actualización:** 11 de Noviembre, 2025
**Next.js:** 16.0.1
**next-intl:** 4.4.0+
