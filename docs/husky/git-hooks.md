# Git Hooks con Husky

Este proyecto usa [Husky](https://typicode.github.io/husky/) para automatizar verificaciones de calidad antes de commit y push.

## Hooks Configurados

### 🔍 pre-commit
**Se ejecuta antes de cada commit**

- Ejecuta `pnpm check` (Biome lint + format)
- Verifica que el código cumpla con los estándares de estilo
- **Si falla:** El commit se cancela

**Qué verifica:**
- Errores de lint
- Formato del código
- Reglas de TypeScript

### 🧪 pre-push
**Se ejecuta antes de cada push**

- Ejecuta `pnpm test` (todos los tests con Vitest)
- Verifica que todos los tests pasen
- **Si falla:** El push se cancela

**Qué verifica:**
- Tests unitarios
- Tests de componentes
- Tests de integración

## Comandos Manuales

Puedes ejecutar las verificaciones manualmente:

```bash
# Verificar lint y formato
pnpm check

# Ejecutar tests
pnpm test

# Ejecutar tests en modo watch
pnpm test:watch

# Formatear código
pnpm format

# Solo lint
pnpm lint
```

## Bypass de Hooks (No Recomendado)

Si necesitas hacer commit/push sin ejecutar los hooks:

```bash
# Bypass pre-commit
git commit --no-verify -m "mensaje"

# Bypass pre-push
git push --no-verify
```

⚠️ **Advertencia:** Solo usa `--no-verify` en casos excepcionales. Los hooks existen para mantener la calidad del código.

## Solución de Problemas

### El hook no se ejecuta
```bash
# Reinstalar Husky
pnpm run prepare

# Verificar configuración
git config core.hooksPath
# Debería mostrar: .husky
```

### Errores de permisos en Linux/Mac
```bash
chmod +x .husky/pre-commit
chmod +x .husky/pre-push
```

### Tests fallan en pre-push
```bash
# Ejecutar tests manualmente para ver el error
pnpm test

# Si es un error real, arréglalo antes de push
# Si es un falso positivo, considera actualizar el test
```

## Integración con CI/CD

Los mismos comandos se usan en el CI/CD:
- `pnpm check` - En pull requests
- `pnpm test` - En pull requests y main branch
- `pnpm build` - Antes de deploy

Esto asegura que el código que pasa localmente también pasará en CI/CD.
