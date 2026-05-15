# Paleta de Color del Sistema

## Objetivo

Definir una paleta consistente para modo claro y modo oscuro a partir del gradiente actual del proyecto, evitando colores sueltos o decisiones visuales aisladas.

La idea profesional no es pensar primero en botones, iconos o tarjetas. La idea correcta es definir roles de color y luego asignarlos a cada componente.

---

## Dirección visual

El modo oscuro actual ya sugiere una identidad clara:

- Azul tinta como base
- Azul profundo como color de marca
- Cian tecnológico como acento luminoso
- Verde menta como apoyo puntual para estados y detalles

Eso da una estética moderna, limpia y más coherente que la mezcla anterior con morados.

---

## Colores base recomendados

### Núcleo de marca

| Rol | Nombre | Hex | Uso principal |
|---|---|---|---|
| Base oscura | Ink Blue | #07162D | Fondo principal oscuro |
| Marca | Deep Ocean | #003366 | Botones principales, enlaces, estados activos |
| Acento | Electric Cyan | #20C4E8 | Iconos activos, foco, highlights, info |
| Soporte | Mint Signal | #6EE7B7 | Success, detalles positivos, micro acentos |

### Neutros para modo claro

| Rol | Nombre | Hex | Uso principal |
|---|---|---|---|
| Fondo general | Cloud | #F6F8FB | Fondo global claro |
| Superficie | White | #FFFFFF | Cards, popovers, paneles |
| Borde suave | Mist Border | #D9E2EC | Bordes y divisores |
| Texto principal | Ink Text | #10233F | Texto fuerte en claro |
| Texto secundario | Slate Text | #526277 | Texto secundario y labels |

### Neutros para modo oscuro

| Rol | Nombre | Hex | Uso principal |
|---|---|---|---|
| Fondo general | Night Canvas | #07162D | Fondo base |
| Superficie | Midnight Surface | #0E223F | Cards, sidebar, dropdowns |
| Superficie elevada | Deep Layer | #153257 | Hover, paneles destacados |
| Borde oscuro | Night Border | #24486E | Bordes, separadores, inputs |
| Texto principal | Soft White | #F5F9FF | Texto sobre fondo oscuro |
| Texto secundario | Cool Mist | #B6C6D8 | Texto secundario |

---

## Gradiente maestro

Este gradiente puede seguir siendo la firma visual del modo oscuro:

```css
linear-gradient(45deg, #1a1a1a 0%, #003366 100%),
repeating-linear-gradient(
  45deg,
  rgba(32, 196, 232, 0.10) 0px,
  rgba(32, 196, 232, 0.10) 20px,
  rgba(110, 231, 183, 0.08) 20px,
  rgba(110, 231, 183, 0.08) 40px
),
radial-gradient(
  circle at 50% 50%,
  rgba(32, 196, 232, 0.22) 0%,
  rgba(76, 201, 240, 0.06) 100%
)
```

Ajuste importante:

- El verde del overlay conviene bajarlo a un tono más controlado que el verde puro.
- El cian debe verse como luz o energía, no como color de texto base.

---

## Cómo usar la paleta profesionalmente

## 1. Fondos

- Fondo general light: Cloud
- Fondo general dark: Night Canvas
- Superficies light: White
- Superficies dark: Midnight Surface
- No usar el color de marca como fondo base de toda la app
- El gradiente debe vivir en el fondo global, no dentro de todas las tarjetas

## 2. Texto

- Texto principal light: Ink Text
- Texto principal dark: Soft White
- Texto secundario light: Slate Text
- Texto secundario dark: Cool Mist
- No usar cian o verde para párrafos largos
- El texto de alto contraste debe seguir siendo blanco o casi blanco sobre fondos oscuros

## 3. Acciones primarias

- Botón principal: Deep Ocean
- Hover del botón principal: una variación más luminosa del azul, por ejemplo #0A4A78
- Texto sobre primary: blanco
- Solo una acción principal dominante por pantalla

## 4. Acentos e iconos

- Iconos activos: Electric Cyan
- Iconos inactivos en dark: Cool Mist
- Iconos inactivos en light: Slate Text
- Links destacados o indicadores visuales: Electric Cyan
- No usar varios acentos compitiendo en el mismo bloque

## 5. Estados

- Success: Mint Signal
- Error: #DC2626
- Warning: #F59E0B
- Info: Electric Cyan
- El verde menta debe reservarse a éxito y feedback positivo, no a navegación principal

## 6. Bordes y foco

- Light border: Mist Border
- Dark border: Night Border
- Focus ring: Electric Cyan
- Selección activa: base azul con refuerzo de cian

---

## Regla práctica por componente

| Componente | Light | Dark |
|---|---|---|
| Fondo app | Cloud | Night Canvas + gradiente |
| Card | White | Midnight Surface |
| Card hover | #F8FBFF | Deep Layer |
| Texto principal | Ink Text | Soft White |
| Texto secundario | Slate Text | Cool Mist |
| Botón principal | Deep Ocean | Deep Ocean |
| Botón secundario | White con borde suave | Deep Layer |
| Icono activo | Deep Ocean o Electric Cyan | Electric Cyan |
| Icono inactivo | Slate Text | Cool Mist |
| Borde input | Mist Border | Night Border |
| Focus ring | Electric Cyan | Electric Cyan |

---

## Tokens recomendados

Si quieres mantener consistencia, conviene nombrar tokens por rol:

```css
:root {
  --color-bg-canvas: #F6F8FB;
  --color-bg-surface: #FFFFFF;
  --color-bg-elevated: #EEF4FA;
  --color-text-primary: #10233F;
  --color-text-secondary: #526277;
  --color-border: #D9E2EC;
  --color-primary: #003366;
  --color-primary-hover: #0A4A78;
  --color-accent: #20C4E8;
  --color-success: #6EE7B7;
  --color-warning: #F59E0B;
  --color-danger: #DC2626;
  --color-info: #20C4E8;
}

.dark {
  --color-bg-canvas: #07162D;
  --color-bg-surface: #0E223F;
  --color-bg-elevated: #153257;
  --color-text-primary: #F5F9FF;
  --color-text-secondary: #B6C6D8;
  --color-border: #24486E;
  --color-primary: #20C4E8;
  --color-primary-hover: #54D5F0;
  --color-accent: #6EE7B7;
  --color-success: #6EE7B7;
  --color-warning: #F59E0B;
  --color-danger: #F87171;
  --color-info: #20C4E8;
}
```

Nota:

- En light mode, el primary puede seguir siendo Deep Ocean.
- En dark mode, puedes elegir entre mantener Deep Ocean o usar Electric Cyan como primary visual. Si quieres una app más sobria, mantén Deep Ocean. Si quieres una app más tecnológica, usa Electric Cyan para acciones activas y foco.

---

## Reglas de consistencia

- No usar hex directamente dentro de componentes salvo casos excepcionales.
- No mezclar azul, morado, naranja y verde como acentos primarios a la vez.
- Un fondo oscuro pide texto claro y un solo acento dominante.
- El acento no debe reemplazar al color de texto.
- Los iconos deben seguir la misma jerarquía visual que los textos.
- El sidebar, header y cards deben compartir la misma familia cromática, aunque cambie la intensidad.

---

## Recomendación para este proyecto

La opción más consistente para BarberApp ahora mismo sería esta:

- Base general dark: #07162D
- Surface dark: #0E223F
- Primary principal: #003366
- Accent interactivo: #20C4E8
- Success y micro detalles: #6EE7B7
- Texto sobre dark: #F5F9FF
- Texto secundario sobre dark: #B6C6D8

Y en light mode:

- Fondo general: #F6F8FB
- Surface: #FFFFFF
- Primary: #003366
- Accent: #20C4E8
- Texto principal: #10233F
- Texto secundario: #526277
- Bordes: #D9E2EC

Eso te da una identidad limpia, profesional y tecnológica, derivada del gradiente en lugar de competir con él.

---

## Próximo paso recomendado

Cuando quieras llevar esto al código, el orden correcto sería:

1. Definir tokens finales en globals.css
2. Mapear sidebar, cards, botones e iconos a esos tokens
3. Eliminar colores viejos que ya no representen la nueva dirección visual
4. Revisar contraste y estados hover para light y dark
