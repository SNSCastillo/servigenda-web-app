# Sistema de Barbería - Frontend

Un sistema moderno de gestión para barberías desarrollado con [Next.js](https://nextjs.org) y [Tailwind CSS](https://tailwindcss.com).

## Características

- 🎨 Interfaz moderna y responsiva con Tailwind CSS
- ⚡ Rendimiento optimizado con Next.js 15
- 🔧 TypeScript para un desarrollo robusto
- 📱 Diseño responsive para todos los dispositivos

## Requisitos Previos

- Node.js 18+ 
- npm, yarn, pnpm o bun

## Instalación

1. Clona el repositorio
2. Instala las dependencias:

```bash
npm install
```

## Desarrollo

Para ejecutar el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter de código

## Tecnologías Utilizadas

- **Frontend Framework:** Next.js 15.3.4
- **React:** 19.0.0
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript 5
- **Node Types:** @types/node, @types/react, @types/react-dom

## Estructura del Proyecto

```
frontend-barber/
├── src/
│   └── app/
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
├── public/
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## Próximas Funcionalidades

- 📅 Sistema de citas y reservas
- 👥 Gestión de clientes
- ✂️ Catálogo de servicios
- 💰 Sistema de facturación
- 📊 Dashboard de administración

## Contribución

1. Fork el proyecto
2. Crea una rama para tu funcionalidad (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto es privado y está desarrollado para uso interno del sistema de barbería.
