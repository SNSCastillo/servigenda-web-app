# Guía de Uso de Componentes UI

> **Actualizado:** Febrero 2026 - Después de aplicar mejoras UI/UX Pro Max

Guía completa de los componentes UI reutilizables de BarberApp con sistema de diseño profesional.

## 📚 Componentes Disponibles

### Componentes Core
- **Button.tsx** - Botones con variantes y accesibilidad WCAG 2.1 AA
- **Card.tsx** - Tarjetas con interactividad opcional
- **Text.tsx** - Componente de texto unificado con variantes
- **Loading.tsx** - Estados de carga profesionales

### Componentes de Layout
- **Header.tsx** - Navegación responsive con menú móvil
- **Footer.tsx** - Pie de página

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
import { Button } from '@/components/ui/Button';

// 1. Primary - Acción principal
<Button variant="primary" onClick={handleClick}>
  Reservar Cita
</Button>

// 2. Secondary - Acción secundaria (dorado premium)
<Button variant="secondary" onClick={handleClick}>
  Ver Servicios
</Button>

// 3. Accent - Destacar acción
<Button variant="accent" onClick={handleClick}>
  Promoción Especial
</Button>

// 4. Outline - Acción menos prominente
<Button variant="outline" onClick={handleClick}>
  Cancelar
</Button>

// 5. Success - Confirmación exitosa
<Button variant="success" onClick={handleClick}>
  Confirmar Reserva
</Button>

// 6. Danger - Acción destructiva
<Button variant="danger" onClick={handleClick}>
  Eliminar Cita
</Button>

// 7. Warning - Advertencia
<Button variant="warning" onClick={handleClick}>
  Modificar Horario
</Button>

// 8. Ghost - Sutil, sin fondo
<Button variant="ghost" onClick={handleClick}>
  Más información
</Button>
```

### Props del Button

```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 
            'success' | 'danger' | 'warning' | 'ghost';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;  // Para accesibilidad
  children: ReactNode;
}
```

### Características de Accesibilidad

```typescript
// Touch targets mínimos de 44x44px
<Button variant="primary">Click me</Button>

// Aria-labels automáticos o personalizados
<Button ariaLabel="Reservar tu corte de cabello">
  Reservar
</Button>

// Estados disabled accesibles
<Button disabled variant="primary">
  Procesando...
</Button>

// Focus states visibles para navegación por teclado
<Button variant="secondary">
  Navegar con Tab
</Button>
```

### Mejores Prácticas

✅ **Hacer:**
- Usar `variant="primary"` para la acción principal
- Siempre proporcionar onClick o type="submit"
- Usar aria-label para botones con solo íconos
- Combinar con className para estilos adicionales

❌ **Evitar:**
- No uses múltiples botones primary en la misma vista
- No uses `cursor-pointer` (ya incluido por defecto)
- No uses transformaciones scale en hover (causan layout shift)

## 📄 Componente Text

### Componente Unificado

Ahora existe un **único componente Text** con variantes en lugar de componentes separados.

```typescript
import { Text } from '@/components/ui/Text';

// Variantes de encabezados
<Text textVariant="heading.h1">Título Principal</Text>
<Text textVariant="heading.h2">Subtítulo</Text>
<Text textVariant="heading.h3">Encabezado Sección</Text>

// Variantes de cuerpo
<Text textVariant="body.large">Texto grande</Text>
<Text textVariant="body.medium">Texto medio</Text>
<Text textVariant="body.small">Texto pequeño</Text>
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

## 🃏 Componente Card

### Variantes Disponibles

```typescript
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';

// 1. Default - Fondo blanco/slate-800
<Card variant="default">
  <Text textVariant="heading.h3">Cortes Modernos</Text>
  <Text textVariant="body.medium">Estilos actuales</Text>
</Card>

// 2. Primary - Fondo oscuro con texto claro
<Card variant="primary">
  <Text textVariant="heading.h3" className="text-white">
    Servicio Premium
  </Text>
  <Text textVariant="body.medium" className="text-slate-200">
    Experiencia de lujo
  </Text>
</Card>

// 3. Outlined - Solo borde
<Card variant="outlined">
  <Text textVariant="heading.h3">Promoción</Text>
</Card>

// 4. Elevated - Sombra más pronunciada
<Card variant="elevated">
  <Text textVariant="heading.h3">Destacado</Text>
</Card>

// 5. Interactive - Con cursor pointer y hover
<Card 
  variant="interactive" 
  onClick={handleClick}
  ariaLabel="Ver detalles del servicio"
>
  <Text textVariant="heading.h3">Click aquí</Text>
</Card>
```

### Props del Card

```typescript
interface CardProps {
  variant?: 'default' | 'primary' | 'outlined' | 'elevated' | 
            'interactive' | 'muted';
  onClick?: () => void;
  className?: string;
  as?: 'div' | 'article' | 'section';  // Semántica HTML
  ariaLabel?: string;
  children: ReactNode;
}
```

### Características

✅ **Sin layout shift** - No usa `hover:scale`
✅ **Transiciones suaves** - Shadow y border con 200-300ms
✅ **Navegación por teclado** - Enter/Space en cards interactivas
✅ **Dark mode completo** - Borders y backgrounds adaptativos

## 🔄 Componente Loading

### Estados de Carga Profesionales

```typescript
import { Loading, Skeleton } from '@/components/ui/Loading';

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

// Skeleton loaders
<Skeleton variant="text" width="200px" height="20px" />
<Skeleton variant="circular" width="40px" height="40px" />
<Skeleton variant="rectangular" width="100%" height="200px" />
```

## 🎯 Ejemplo Completo

```typescript
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';

export function ServiceCard() {
  return (
    <Card variant="elevated" className="space-y-4">
      <Text 
        textVariant="heading.h3" 
        className="text-slate-900 dark:text-white"
      >
        Corte Premium
      </Text>
      
      <Text 
        textVariant="body.medium" 
        className="text-slate-600 dark:text-slate-300"
      >
        Experiencia de lujo con los mejores estilistas
      </Text>
      
      <div className="flex gap-3">
        <Button variant="secondary">
          Reservar Ahora
        </Button>
        <Button variant="outline">
          Más Info
        </Button>
      </div>
    </Card>
  );
}
```
