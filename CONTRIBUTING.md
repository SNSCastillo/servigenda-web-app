# Guía de Contribución - Sistema de Barbería

¡Gracias por tu interés en contribuir al proyecto BarberApp! Este documento te ayudará a entender cómo puedes participar en el desarrollo.

## 🚀 Configuración del Entorno

### Requisitos Previos

- **Node.js** v22.21.0 o superior
- **pnpm** v10+ (gestor de paquetes)
- **PostgreSQL** postgres:16.2 (para el backend)
- **Docker** (opcional, para contenedores)
- **Git** para control de versiones

### Instalación Inicial

#### 1. Clonar el Repositorio

```bash
git clone <url-del-repositorio>
cd sistema-barberia
```
#### 2. Configurar el Backend

```bash
cd backend-barber
pnpm install

# Configurar variables de entorno
cp env/.env.example .env

# Iniciar base de datos con Docker
pnpm run docker:up

# Ejecutar migraciones si es necesario
# pnpm run migration:run
```

#### 3. Configurar el Frontend

```bash
cd ../frontend-barber
pnpm install

# Copiar archivo de configuración
cp .env.example .env.local
```
#### 📂 Estructura del Proyecto

```
sistema-barberia/
├── backend-barber/          # API REST con NestJS
│   ├── src/
│   │   ├── modules/        # Módulos de negocio
│   │   ├── common/         # Código compartido
│   │   └── main.ts         # Punto de entrada
│   └── docker/             # Configuración Docker
│
└── frontend-barber/         # Aplicación web con Next.js 16
    ├── src/
    │   ├── app/            # Pages & routing (App Router)
    │   ├── components/     # Componentes React
    │   └── lib/            # Utilidades
    └── public/             # Archivos estáticos
```

#### 📝 Estándares de Código
Herramientas de Calidad
Utilizamos Biome para linting y formateo en ambos proyectos:

- Formateo automático: Se ejecuta antes de cada commit
- Linting: Detecta problemas de código
- Husky: Hooks de Git configurados
- Convenciones de Código

**TypeScript**
Usar interfaces para definir estructuras de datos
Evitar el uso de any, preferir tipos específicos
Nombrar interfaces con prefijo I cuando sea apropiado
Usar enums para valores constantes relacionados


**NestJS (Backend)**
- Usar decoradores de NestJS apropiadamente
- DTOs para validación de entrada con class-validator
- Servicios para lógica de negocio
- Controladores solo para routing
- Usar inyección de dependencias

**Next.js (Frontend)**
- Componentes funcionales con hooks
- Server Components por defecto en Next.js 16
- Client Components solo cuando sea necesario ('use client')
- Usar Tailwind CSS v4 para estilos
- Internacionalización con next-intl

**Nombres de Archivos**
Componentes React: PascalCase (UserProfile.tsx)
Utilidades/Hooks: camelCase (useAuth.ts)
Módulos NestJS: kebab-case (user-management.module.ts)
DTOs: PascalCase con sufijo (CreateUserDto.ts)

#### 🌿 Flujo de Trabajo con Git
**Branches**
1. main: Rama principal, código en producción
2. development: Rama de desarrollo, integración continua
3. feature/*: Nuevas funcionalidades (feature/user-authentication)
4. fix/*: Correcciones de bugs (fix/login-validation)
5. hotfix/*: Correcciones urgentes en producción

#### Commits Convencionales
[Seguimos Conventional Commits:](https://www.conventionalcommits.org/en/v1.0.0/)

```bash
<tipo>(<scope>): <descripción>

[cuerpo opcional]

[footer opcional]
```

**Tipos permitidos:**
feat: Nueva funcionalidad
fix: Corrección de bugs
docs: Cambios en documentación
style: Cambios de formato (no afectan el código)
refactor: Refactorización de código
test: Añadir o modificar tests
chore: Tareas de mantenimiento

Ejemplo:
- feat(auth): agregar autenticación con JWT
- fix(appointments): corregir validación de fechas
- docs(readme): actualizar guía de instalación
- refactor(users): simplificar lógica de registro

### 📬 Contacto y Soporte
Si tienes preguntas o necesitas ayuda:

Abre un issue en GitHub
Revisa la documentación existente
Consulta con el equipo de desarrollo
-----
¡Gracias por contribuir a BarberApp! 💈✨
