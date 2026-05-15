# Configuración de Biome

## ¿Qué es Biome?

Biome es una herramienta todo-en-uno para formatear, hacer linting y verificar código JavaScript, TypeScript, JSX, TSX, CSS y más. Es extremadamente rápida y reemplaza herramientas como ESLint y Prettier en este proyecto.

## Configuración Actual

### Archivo de Configuración

Ubicación: `biome.jsonc`

```jsonc
{
  "$schema": "https://biomejs.dev/schemas/2.3.6/schema.json",
  "vcs": {
    "enabled": true,
    "clientKind": "git",
    "useIgnoreFile": true
  },
  "files": {
    "ignoreUnknown": false
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "tab"
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  },
  "javascript": {
    "formatter": {
      "quoteStyle": "double",
      "semicolons": "always"
    }
  },
  "css": {
    "parser": {
      "cssModules": true,
      "allowWrongLineComments": true,
      "tailwindDirectives": true
    },
    "formatter": {
      "enabled": true
    },
    "linter": {
      "enabled": true
    }
  },
  "assist": {
    "enabled": true,
    "actions": {
      "source": {
        "organizeImports": "on"
      }
    }
  }
}
```

## Características Principales

### 1. Control de Versiones (VCS)

```jsonc
"vcs": {
  "enabled": true,
  "clientKind": "git",
  "useIgnoreFile": true
}
```

- **enabled**: Biome se integra con Git
- **clientKind**: Usa Git como sistema de control de versiones
- **useIgnoreFile**: Respeta `.gitignore` para ignorar archivos

### 2. Formateador

```jsonc
"formatter": {
  "enabled": true,
  "indentStyle": "tab"
}
```

#### Configuración JavaScript/TypeScript

- **Estilo de comillas**: Dobles (`"`)
- **Punto y coma**: Siempre (`;`)
- **Indentación**: Tabs

**Antes del formateo**:
```typescript
const greeting = 'Hello World'
function hello( ) {
console.log(greeting)
}
```

**Después del formateo**:
```typescript
const greeting = "Hello World";
function hello() {
	console.log(greeting);
}
```

### 3. Linter

```jsonc
"linter": {
  "enabled": true,
  "rules": {
    "recommended": true
  }
}
```

El linter detecta y corrige automáticamente:

- Variables no utilizadas
- Imports no utilizados
- Código inalcanzable
- Comparaciones con `==` en lugar de `===`
- Funciones sin return explícito
- Y más...

### 4. CSS y Tailwind

```jsonc
"css": {
  "parser": {
    "cssModules": true,
    "allowWrongLineComments": true,
    "tailwindDirectives": true
  }
}
```

Soporta:
- **CSS Modules**: Estilos con scope local
- **Directivas de Tailwind**: `@tailwind`, `@apply`, etc.
- **Comentarios flexibles**: Permite diferentes estilos de comentarios

### 5. Organización de Imports

```jsonc
"assist": {
  "enabled": true,
  "actions": {
    "source": {
      "organizeImports": "on"
    }
  }
}
```

Organiza automáticamente los imports:

**Antes**:
```typescript
import { useState } from "react";
import type { FC } from "react";
import { Button } from "../components/Button";
import { cn } from "@/lib/utils";
```

**Después**:
```typescript
import type { FC } from "react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../components/Button";
```

**Biome ordena las importaciones siguiendo estas reglas:**

1. Importaciones de módulos nativos de Node.js
2. Importaciones de paquetes externos (node_modules)
3. Importaciones internas del proyecto
4. Importaciones relativas

## Comandos Disponibles

### Scripts en package.json

```json
{
  "format": "pnpm exec biome format --write ./src",
  "lint": "pnpm exec biome lint --write ./src",
  "check": "pnpm exec biome check --write ./src"
}
```

### 1. Formatear Código

```bash
# Formatear todos los archivos en src/
pnpm run format

# Formatear archivo específico
pnpm exec biome format --write src/components/Button.tsx

# Verificar formato sin modificar
pnpm exec biome format src/
```

### 2. Linting

```bash
# Lint y corregir automáticamente
pnpm run lint

# Solo verificar sin corregir
pnpm exec biome lint src/

# Lint archivo específico
pnpm exec biome lint --write src/app/page.tsx
```

### 3. Check (Formato + Lint)

```bash
# Verificación completa (recomendado)
pnpm run check

# Check sin modificar archivos
pnpm exec biome check src/

# Check con información detallada
pnpm exec biome check --verbose src/
```

## Uso en el Editor

### VS Code

#### Extensión Recomendada

Instala la extensión oficial de Biome:

```
Name: Biome
Id: biomejs.biome
Publisher: Biome
```
*Se deja en los extensions para que sea recomendado por VS code*

#### Configuración de VS Code

Crea o actualiza `.vscode/settings.json`:

```json
{
  "editor.defaultFormatter": "biomejs.biome",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "quickfix.biome": "explicit",
    "source.organizeImports.biome": "explicit"
  },
  "[javascript]": {
    "editor.defaultFormatter": "biomejs.biome"
  },
  "[typescript]": {
    "editor.defaultFormatter": "biomejs.biome"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "biomejs.biome"
  },
  "[json]": {
    "editor.defaultFormatter": "biomejs.biome"
  },
  "[css]": {
    "editor.defaultFormatter": "biomejs.biome"
  }
}
```

#### Atajos de Teclado

- **Formatear documento**: `Shift + Alt + F`
- **Organizar imports**: `Shift + Alt + O`

## Reglas de Linting

### Reglas Recomendadas Habilitadas

El proyecto usa el preset `"recommended": true`, que incluye:

#### Correctness (Corrección)
- No usar variables antes de declararlas
- No declarar variables duplicadas
- No usar código inalcanzable
- Detectar comparaciones siempre falsas/verdaderas

#### Style (Estilo)
- Usar `const` en lugar de `let` cuando sea posible
- Preferir template literals sobre concatenación
- Usar arrow functions de manera consistente

#### Suspicious (Sospechoso)
- Detectar console.log olvidados
- Comparaciones confusas
- Código duplicado sospechoso

#### Performance (Rendimiento)
- Evitar operaciones costosas innecesarias
- Detectar re-renders innecesarios en React

### Personalizar Reglas

Para modificar reglas, edita `biome.jsonc`:

```jsonc
{
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true,
      "suspicious": {
        "noConsoleLog": "warn"  // Permitir console.log con warning
      },
      "style": {
        "useConst": "error",
        "useTemplate": "warn"
      }
    }
  }
}
```

Niveles de severidad:
- `"off"`: Deshabilitar regla
- `"warn"`: Advertencia (no bloquea)
- `"error"`: Error (bloquea en CI/Husky)

## Ignorar Archivos

### Usando .gitignore

Biome respeta automáticamente `.gitignore` porque está configurado:

```jsonc
"vcs": {
  "useIgnoreFile": true
}
```

### Ignorar en el Código

#### Ignorar línea siguiente
```typescript
// biome-ignore lint/suspicious/noConsoleLog: Debugging temporal
console.log("Debug info");
```

#### Ignorar archivo completo
```typescript
/* biome-ignore lint/all */
// Todo el archivo será ignorado
```

#### Ignorar bloque
```typescript
// biome-ignore lint/style/useConst: Necesita ser let
let value = 0;
```

## Integración con Husky

Biome se ejecuta automáticamente antes de cada commit gracias a Husky:

**.husky/pre-commit**:
```bash
pnpm run check
```

Esto asegura que:
1. Todo el código esté formateado consistentemente
2. No haya errores de linting
3. Los imports estén organizados

Ver [Documentación de Husky](./husky/configuracion-husky.md) para más detalles.

## CI/CD

### GitHub Actions Ejemplo

```yaml
name: Code Quality

on: [push, pull_request]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
        with:
          version: 8
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Run Biome check
        run: pnpm run check
      
      - name: Check TypeScript
        run: pnpm exec tsc --noEmit
```

## Migración desde ESLint/Prettier

Si migras desde ESLint y Prettier:

1. **Desinstalar dependencias antiguas**:
```bash
pnpm remove eslint prettier eslint-config-next eslint-config-prettier
```

2. **Eliminar archivos de configuración**:
```bash
rm .eslintrc.json .prettierrc .prettierignore
```

3. **Actualizar scripts en package.json**:
```json
{
  "lint": "biome lint --write ./src",
  "format": "biome format --write ./src",
  "check": "biome check --write ./src"
}
```

4. **Ejecutar Biome por primera vez**:
```bash
pnpm run check
```

### Biome no formatea mi archivo

**Causas comunes**:
1. El archivo está en `.gitignore`
2. El archivo tiene errores de sintaxis
3. El tipo de archivo no está soportado

**Solución**:
```bash
# Verificar si Biome reconoce el archivo
pnpm exec biome format --verbose src/tu-archivo.tsx
```

### Errores que no se auto-corrigen

Algunos errores requieren corrección manual:

```bash
# Ver detalles del error
pnpm exec biome lint --verbose src/
```

### Conflictos con la extensión de VS Code

1. Verifica que solo Biome esté como formateador predeterminado
2. Desactiva otras extensiones de formato (Prettier, ESLint)
3. Recarga VS Code: `Ctrl + Shift + P` → "Reload Window"

## Mejores Prácticas

### 1. Ejecuta Check Antes de Commit

```bash
pnpm run check
```

### 2. Formatea al Guardar

Habilita `formatOnSave` en VS Code para mantener código limpio constantemente.

### 3. Revisa Warnings

No ignores los warnings sin razón. Indica código que puede mejorar.

### 4. Mantén Consistencia

No deshabilites reglas a menos que haya una razón válida documentada.

### 5. Actualiza Regularmente

```bash
pnpm update @biomejs/biome
```

## Referencias

- [Documentación oficial de Biome](https://biomejs.dev/es/guides/getting-started/)
- [Reglas de Linting](https://biomejs.dev/linter/)
- [Guía de Migración desde ESLint](https://biomejs.dev/guides/migrate-eslint-prettier/#_top)
- [VS Code Extension](https://marketplace.visualstudio.com/items?itemName=biomejs.biome)
