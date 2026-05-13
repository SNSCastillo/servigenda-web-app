
# Guía de Uso de Componentes UI

> **Actualizado:** Mayo 2026 - Sincronizado con componentes reales

Guía de los componentes UI reutilizables de BarberApp según el sistema de diseño actual.

## 📚 Componentes Disponibles

### Componentes Core
- **Button** (`@/components/ui/button`): Botón con variantes y accesibilidad WCAG 2.1 AA
- **Text** (`@/components/ui/text`): Componente de texto unificado con variantes
- **Loading** (`@/components/ui/loading`): Estados de carga profesionales
- **Skeleton** (`@/components/ui/skeleton`): Loader animado para placeholders

### Componentes de Layout
- **Header** (`@/components/layout/Header`): Navegación responsive con menú móvil
- **Footer** (`@/components/layout/Footer`): Pie de página


## 🎨 Sistema de Diseño

### Paleta de Colores
- **Primary:** Negro profundo (#0F172A) - Profesional, elegante
- **Secondary:** Dorado premium (#D97706) - Calidad, distinción
- **Accent:** Naranja quemado (#F97316) - Energía, modernidad

### Principios de Diseño
- ✅ Contraste mínimo 4.5:1 (WCAG 2.1 AA)
- ✅ Touch targets mínimos de 44x44px
- ✅ Transiciones suaves sin layout shift
- ✅ Focus states visibles para accesibilidad
- ✅ Dark mode completo


## 🔘 Componente Button

### Variantes Disponibles

```typescript
import { Button } from "@/components/ui/button";

// 1. Default (acción principal)
<Button variant="default" onClick={handleClick}>
  Reservar Cita
</Button>

// 2. Secondary (dorado premium)
<Button variant="secondary" onClick={handleClick}>
  Ver Servicios
</Button>

// 3. Outline (acción menos prominente)
<Button variant="outline" onClick={handleClick}>
  Cancelar
</Button>

// 4. Ghost (sutil, sin fondo)
<Button variant="ghost" onClick={handleClick}>
  Más información
</Button>

// 5. Destructive (acción destructiva)
<Button variant="destructive" onClick={handleClick}>
  Eliminar
</Button>

// 6. Link (enlaces)
<Button variant="link" onClick={handleClick}>
  Ir a sección
</Button>
```

### Props del Button

```typescript
interface ButtonProps {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
  size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
  children: React.ReactNode;
  icon_close?: boolean;
}
```

### Características de Accesibilidad

```typescript
// Touch targets mínimos de 44x44px
<Button variant="default">Click me</Button>

// Aria-labels automáticos o personalizados
<Button aria-label="Reservar tu corte de cabello">
  Reservar
</Button>

// Estados disabled accesibles
<Button disabled variant="default">
  Procesando...
</Button>

// Focus states visibles para navegación por teclado
<Button variant="secondary">
  Navegar con Tab
</Button>
```

### Mejores Prácticas

✅ **Hacer:**
- Usar `variant="default"` para la acción principal
- Siempre proporcionar onClick o type="submit"
- Usar aria-label para botones con solo íconos
- Combinar con className para estilos adicionales

❌ **Evitar:**
- No uses múltiples botones default en la misma vista
- No uses `cursor-pointer` (ya incluido por defecto)
- No uses transformaciones scale en hover (causan layout shift)


## 📄 Componente Text

### Componente Unificado

Un único componente Text con variantes:

```typescript
import { Text } from "@/components/ui/text";

// Variantes de encabezados
<Text textVariant="heading.h1">Título Principal</Text>
<Text textVariant="heading.h2">Subtítulo</Text>
<Text textVariant="heading.h3">Encabezado Sección</Text>
<Text textVariant="heading.h4">Encabezado Pequeño</Text>

// Variantes de cuerpo
<Text textVariant="body.large">Texto grande</Text>
<Text textVariant="body.medium">Texto medio</Text>
<Text textVariant="body.small">Texto pequeño</Text>

// Variantes de acento
<Text textVariant="accent.primary">Texto destacado</Text>
<Text textVariant="accent.secondary">Texto destacado secundario</Text>
```

### Dark Mode Automático

El componente Text funciona automáticamente en dark mode:

```typescript
// El color se adapta automáticamente al tema
<Text textVariant="heading.h1" className="text-slate-900 dark:text-white">
  Se ve perfecto en ambos modos
</Text>

// Usar clases de color del sistema
<Text textVariant="body.medium" className="text-slate-600 dark:text-slate-300">
  Texto secundario adaptable
</Text>
```


## 🔄 Componentes de Carga

### Loading

```typescript
import { Loading } from "@/components/ui/loading";

// Spinner simple
<Loading size="md" variant="secondary" />

// Con texto
<Loading 
  size="lg" 
  variant="primary" 
  text="Cargando servicios..." 
/>

// Pantalla completa
<Loading 
  fullScreen 
  size="xl" 
  variant="white" 
  text="Procesando reserva" 
/>
```

### Skeleton

```typescript
import { Skeleton } from "@/components/ui/skeleton";

<Skeleton className="w-40 h-5" />
<Skeleton className="w-10 h-10 rounded-full" />
```
