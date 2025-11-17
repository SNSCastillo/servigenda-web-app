#!/bin/sh

# Script de pre-commit para Husky
# Se ejecuta antes de cada commit

echo "🔍 Ejecutando verificaciones pre-commit..."

# Ejecutar linting
echo "📝 Verificando código con lint..."
pnpm lint-staged

# Si el comando anterior falla, el commit se cancela
if [ $? -ne 0 ]; then
  echo "❌ Error en lint. Corrige los errores antes de hacer commit."
  exit 1
fi

echo "✅ Todas las verificaciones pasaron correctamente!"
exit 0
