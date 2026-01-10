
## Convenciones Next.js
- Usar siempre la última versión estable de Next.js (App Router).
- pnpm para todo: pnpm install, pnpm add, pnpm dlx, pnpm dev, pnpm build.
- TypeScript obligatorio y en modo estricto (`strict: true` en tsconfig).
- Tailwind CSS como única solución de estilos.
- Iconos de react-icons, importación explícita (no barrels).
- ESM y sintaxis moderna del navegador.
- No añadir dependencias hasta que sean necesarias.

## Creación de proyectos
- Si hay que crear un proyecto nuevo, usar:
  pnpm create next-app@latest <project_name> --ts --tailwind --eslint --app
- Configurar TypeScript en modo estricto desde el inicio.
- Mantener la estructura recomendada por Next.js (src/app, src/components, src/lib, etc).

## Organización
- Componentes pequeños, con una sola responsabilidad.
- Preferir composición y reutilización frente a configuraciones complejas.
- Evitar abstracciones prematuras.
- Código compartido en carpetas claras: src/components, src/lib, src/utils, src/context, src/types.
- Usar layouts y templates de App Router para estructurar vistas.

## Reglas de TypeScript
- Evitar any y unknown.
- Preferir inferencia de tipos siempre que sea posible.
- Si los tipos no están claros, parar y aclarar antes de continuar.
- Usar tipos y props explícitos en componentes y hooks.

## UI y estilos
- Tailwind CSS como única solución de estilos.
- No duplicar clases si se puede extraer un componente.
- Priorizar legibilidad y accesibilidad (HTML semántico, roles ARIA, foco gestionado).
- Usar componentes funcionales y server components cuando aplique.

## Testing y calidad
- Usar Vitest y Testing Library para pruebas unitarias y de integración en componentes React.
- Revisar los workflows de CI en .github/workflows.
- Ejecutar los tests con:
  pnpm test o pnpm turbo run test --filter <project_name>
- Para Vitest:
  pnpm vitest run -t "<nombre del test>"
- Los tests deben estar en archivos *.test.tsx dentro de src/.
- Configurar setup en src/test/setup.ts e importar jest-dom.
- Tras mover archivos o cambiar imports, ejecutar:
  pnpm lint
- No se acepta código con errores de tipos, lint o tests fallidos.
- Añadir o actualizar tests cuando se cambie comportamiento, aunque no se pida explícitamente.

## Rendimiento y decisiones técnicas
- Medir bundle y tiempos de carga con las herramientas de Next.js (`next build`, `next analyze`).
- Si algo parece lento, añadir instrumentación antes de optimizar.
- Validar primero en pequeño antes de escalar cambios a todo el proyecto.
- Usar imágenes optimizadas y lazy loading (`next/image`).

## Commits y Pull Requests
- Título del PR: [<project_name>] Descripción clara y concisa.
- PRs pequeños y enfocados.
- Antes de commitear:
  pnpm lint
  pnpm test
- Explicar qué ha cambiado, por qué y cómo se ha verificado.
- Si se introduce una nueva restricción ("nunca X", "siempre Y"), documentarla en este archivo.

## Comportamiento del agente
- Si una petición no está clara, hacer preguntas concretas antes de ejecutar.
- Tareas simples y bien definidas se ejecutan directamente.
- Cambios complejos (refactors, nuevas features, decisiones de arquitectura) requieren confirmar entendimiento antes de actuar.
- No asumir requisitos implícitos. Si falta información, se pide.
