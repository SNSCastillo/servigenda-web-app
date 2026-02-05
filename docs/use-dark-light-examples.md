# Guía de Dark Mode y Variantes de Color

> **Actualizado:** Febrero 2026 - Sistema de diseño profesional con custom properties

## 📖 Sistema de Colores

### Custom Properties Disponibles

El proyecto usa **custom properties CSS** para colores consistentes:

```css
/* En globals.css */
--color-primary: #0F172A;        /* Negro profundo */
--color-secondary: #D97706;      /* Dorado premium */
--color-accent: #F97316;         /* Naranja quemado */
--color-text-primary: #0F172A;
--color-text-secondary: #475569;
--color-background: #FFFFFF;
```

### Uso en Componentes

```typescript
// Usar clases directas (recomendado)
<div className="bg-primary text-white">
  Fondo negro con texto blanco
</div>

// Usar clases de Tailwind con dark mode
<div className="bg-white dark:bg-slate-900">
  Fondo adaptable al tema
</div>
```

## 🌓 Dark Mode Implementation

### Información General

Cuando uses cualquier elemento HTML o componente, añade el prefijo `dark:` seguido de la clase de color para el modo oscuro.

### Ejemplos Básicos

#### Backgrounds

```typescript
// Fondo blanco en light, gris oscuro en dark
<div className="bg-white dark:bg-slate-800">
  <p>Fondo adaptable</p>
</div>

// Usando custom properties
<div className="bg-background dark:bg-background-dark">
  <p>Usando variables del sistema</p>
</div>
```

#### Texto

```typescript
// Texto que se adapta al tema
<p className="text-slate-900 dark:text-slate-50">
  Texto con buen contraste en ambos modos
</p>

// Texto secundario
<p className="text-slate-600 dark:text-slate-300">
  Texto menos prominente
</p>
```

#### Borders

```typescript
// Bordes visibles en ambos modos
<div className="border border-slate-200 dark:border-slate-700">
  Borde adaptable
</div>
```

## 🎨 Estados Hover con Dark Mode

Los hover estados también funcionan con `dark:`:

```typescript
// Hover con dark mode
<button className="bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700">
  Hover en light (gris claro) y dark (gris oscuro)
</button>

// Texto con hover
<a className="text-primary hover:text-secondary dark:text-slate-300 dark:hover:text-secondary">
  Link con hover dorado en ambos modos
</a>
```

## ✅ Mejores Prácticas

### ✓ Hacer

```typescript
// Siempre definir dark mode para elementos visibles
<Card className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
  <Text className="text-slate-900 dark:text-white">Título</Text>
  <Text className="text-slate-600 dark:text-slate-300">Descripción</Text>
</Card>

// Usar contraste mínimo 4.5:1 (WCAG 2.1 AA)
<p className="text-slate-900 dark:text-slate-50">
  Buen contraste garantizado
</p>

// Probar ambos modos durante desarrollo
<Button variant="primary">
  Componentes ya incluyen dark mode
</Button>
```

### ✗ Evitar

```typescript
// ❌ No definir solo light mode
<div className="bg-white text-black">
  Se verá mal en dark mode
</div>

// ❌ No usar colores con bajo contraste
<p className="text-slate-400">
  Contraste insuficiente en light mode
</p>

// ❌ No mezclar sistemas de colores
<div className="bg-blue-500 dark:bg-red-500">
  Inconsistente con el sistema de diseño
</div>
```

## 🎯 Ejemplos Completos

### Card Responsive con Dark Mode

```typescript
<Card variant="elevated" className="p-6 space-y-4">
  <Text 
    textVariant="heading.h3"
    className="text-slate-900 dark:text-white"
  >
    Servicio Premium
  </Text>
  
  <Text 
    textVariant="body.medium"
    className="text-slate-600 dark:text-slate-300"
  >
    Descripción del servicio con buen contraste
  </Text>
  
  <div className="flex gap-3">
    <Button variant="secondary">
      Reservar
    </Button>
    <Button variant="outline">
      Más Info
    </Button>
  </div>
</Card>
```

### Formulario con Dark Mode

```typescript
<form className="space-y-4">
  <div>
    <label 
      htmlFor="email"
      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
    >
      Email
    </label>
    <input
      id="email"
      type="email"
      className="w-full px-4 py-2 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:border-secondary focus:ring-2 focus:ring-secondary"
      placeholder="tu@email.com"
    />
  </div>
  
  <Button type="submit" variant="secondary" className="w-full">
    Enviar
  </Button>
</form>
```

## 🔍 Verificación de Contraste

### Herramientas Recomendadas

- **Chrome DevTools**: Lighthouse audit para accesibilidad
- **WebAIM**: https://webaim.org/resources/contrastchecker/
- **Contrast Ratio**: https://contrast-ratio.com/

### Ratios Mínimos (WCAG 2.1 AA)

- **Texto normal**: 4.5:1
- **Texto grande (18px+ o 14px+ bold)**: 3:1
- **Elementos UI**: 3:1

## 📚 Colores del Sistema

### Paleta Completa

```typescript
// Backgrounds
bg-primary           // Negro profundo
bg-secondary         // Dorado premium
bg-accent            // Naranja quemado
bg-white            // Blanco / Slate-900 en dark
bg-slate-50         // Fondo secundario light
bg-slate-800        // Fondo secundario dark

// Texto
text-slate-900 dark:text-slate-50    // Primario
text-slate-600 dark:text-slate-300   // Secundario
text-slate-500 dark:text-slate-400   // Muted

// Estados
bg-emerald-600      // Success
bg-red-600          // Error
bg-amber-600        // Warning
bg-sky-600          // Info

// Bordes
border-slate-200 dark:border-slate-700    // Default
border-slate-300 dark:border-slate-600    // Secondary
```

