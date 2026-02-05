# Configuración de Husky

## ¿Qué es Husky?

Husky es una herramienta que permite ejecutar scripts automáticamente en diferentes momentos del flujo de trabajo de Git (hooks). En este proyecto, lo utilizamos para asegurar la calidad del código antes de hacer commits.

## Configuración Actual

### Scripts Configurados

#### Pre-commit Hook

Ubicación: `.husky/pre-commit`

```bash
pnpm run check
```

Este hook se ejecuta **antes de cada commit** y realiza las siguientes acciones:

1. **Formateo de código**: Aplica formato consistente usando Biome
2. **Linting**: Verifica y corrige problemas de código
3. **Organización de imports**: Ordena automáticamente los imports

Si alguna de estas verificaciones falla, **el commit se cancelará** y deberás corregir los errores antes de intentar nuevamente.

## Comandos Disponibles

### Verificación Manual

Puedes ejecutar las mismas verificaciones manualmente antes de hacer commit:

```bash
pnpm run check
```

Este comando ejecuta:
- `biome check --write ./src`

### Comandos Individuales

Si prefieres ejecutar las verificaciones por separado:

```bash
# Solo formateo
pnpm run format

# Solo linting
pnpm run lint

# Verificación completa (formato + lint)
pnpm run check
```

## Antes de Hacer un Commit

### Checklist Pre-commit

- [ ] Asegúrate de que tu código compila sin errores
- [ ] Verifica que no haya errores de TypeScript
- [ ] Ejecuta `pnpm run check` para verificar formato y lint
- [ ] Revisa los archivos modificados con `git status`
- [ ] Escribe un mensaje de commit descriptivo

### Buenas Prácticas

1. **Commits pequeños**: Haz commits frecuentes con cambios específicos
2. **Mensajes claros**: Usa mensajes descriptivos que expliquen qué y por qué
3. **Verifica antes**: Ejecuta `pnpm run check` antes de `git add`
4. **Revisa los cambios**: Usa `git diff` para revisar qué estás commiteando

## ✅ Hooks Configurados

### Pre-commit Hook

**Ubicación:** `.husky/pre-commit`

**Se ejecuta:** Antes de cada commit

**Acciones:**
- 🔍 Ejecuta `pnpm check` (Biome lint + format)
- ❌ Cancela el commit si hay errores

### Pre-push Hook  

**Ubicación:** `.husky/pre-push`

**Se ejecuta:** Antes de cada push

**Acciones:**
- 🧪 Ejecuta `pnpm test` (todos los tests con Vitest)
- ❌ Cancela el push si los tests fallan

### Configuración Actual de Tests

El proyecto tiene **Vitest** configurado con tests funcionando:

```json
"test": "vitest run",
"test:watch": "vitest",
"test:ui": "vitest --ui"
```

**Tests actuales:**
- ✅ Button.test.tsx - 9 tests pasando
- ✅ Covertura de accesibilidad
- ✅ Validación de variantes
- ✅ Estados disabled y aria-labels

### Agregar Tests al Pre-commit

Cuando tengas tests configurados, puedes agregarlos al pre-commit hook:

#### Opción 1: Modificar `.husky/pre-commit`

```bash
#!/bin/sh

# Ejecutar tests
pnpm run test

# Ejecutar verificación de código
pnpm run check
```

#### Opción 2: Crear Script en `.config/husky/`

Puedes crear scripts más elaborados en `.config/husky/`:

**`.config/husky/pre-commit-full.sh`**:
```bash
#!/bin/sh

echo "🔍 Ejecutando verificaciones pre-commit..."

# Ejecutar tests
echo "🧪 Ejecutando tests..."
pnpm run test
if [ $? -ne 0 ]; then
  echo "❌ Tests fallaron. Corrige los errores antes de hacer commit."
  exit 1
fi

# Ejecutar linting y formato
echo "📝 Verificando código con biome..."
pnpm run check
if [ $? -ne 0 ]; then
  echo "❌ Error en verificación de código. Corrige los errores antes de hacer commit."
  exit 1
fi

# Verificar tipos de TypeScript
echo "🔷 Verificando tipos de TypeScript..."
pnpm exec tsc --noEmit
if [ $? -ne 0 ]; then
  echo "❌ Errores de TypeScript. Corrige los errores antes de hacer commit."
  exit 1
fi

echo "✅ Todas las verificaciones pasaron correctamente!"
exit 0
```

Luego actualizar `.husky/pre-commit`:
```bash
./.config/husky/pre-commit-full.sh
```

### Solo Tests en Archivos Modificados

Para optimizar el tiempo, puedes ejecutar tests solo en archivos modificados:

```bash
#!/bin/sh

# Obtener archivos modificados
CHANGED_FILES=$(git diff --cached --name-only --diff-filter=ACM | grep -E '\.(ts|tsx)$')

if [ -n "$CHANGED_FILES" ]; then
  echo "🧪 Ejecutando tests en archivos modificados..."
  pnpm run test -- $CHANGED_FILES
fi
```

## Solución de Problemas

### El commit fue rechazado

Si Husky rechaza tu commit:

1. **Lee el mensaje de error**: Indica qué verificación falló
2. **Corrige los errores**: Edita los archivos según los mensajes
3. **Ejecuta `pnpm run check` nuevamente**: Verifica que todo esté correcto
4. **Intenta el commit de nuevo**: `git commit -m "tu mensaje"`

### Saltarse Husky (NO RECOMENDADO)

En casos excepcionales, puedes saltarte los hooks:

```bash
git commit --no-verify -m "mensaje"
```

⚠️ **Advertencia**: Esto puede introducir código con problemas en el repositorio.


## Scripts Personalizados

### Estructura de `.config/husky/`

Puedes crear scripts personalizados en esta carpeta:

```
.config/husky/
├── init.sh              # Script de inicialización
├── pre-commit-full.sh   # Pre-commit completo con tests
├── pre-push.sh          # Verificaciones antes de push
└── commit-msg.sh        # Validación de mensajes de commit
```

### Ejemplo: Pre-push Hook

**`.config/husky/pre-push.sh`**:
```bash
#!/bin/sh

echo "🚀 Verificaciones pre-push..."

# Ejecutar build
echo "🏗️  Verificando build..."
pnpm run build
if [ $? -ne 0 ]; then
  echo "❌ Build falló. No se puede hacer push."
  exit 1
fi

# Ejecutar todos los tests
echo "🧪 Ejecutando suite completa de tests..."
pnpm run test
if [ $? -ne 0 ]; then
  echo "❌ Tests fallaron. No se puede hacer push."
  exit 1
fi

echo "✅ Listo para push!"
exit 0
```

**`.husky/pre-push`**:
```bash
./.config/husky/pre-push.sh
```

## Inicialización del Proyecto

Si clonas el proyecto, Husky se configura automáticamente al ejecutar:

```bash
pnpm install
```

Esto ejecuta el script `prepare` definido en `package.json`:
```json
"prepare": "husky"
```

## Referencias

- [Documentación oficial de Husky](https://typicode.github.io/husky/es/)
- [Github](https://github.com/typicode/husky)
- [Git Hooks](https://typicode.github.io/husky/es/how-to.html#agregar-un-nuevo-gancho-hook)
