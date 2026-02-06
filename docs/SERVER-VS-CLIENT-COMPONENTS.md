# 🎯 Guía: Server Components vs Client Components

**Fecha:** 5 de Febrero, 2026  
**Next.js:** 16.0.10 (App Router)

---

## 📋 Regla de Oro

> **Por defecto, TODO es Server Component en Next.js App Router**  
> Solo agrega `"use client"` cuando sea absolutamente necesario.

---

## ✅ Cuándo usar Server Components (Sin "use client")

### Componentes que DEBEN ser Server Components:

1. **Layouts raíz**
   - `src/app/[locale]/layout.tsx`
   - Carga de fuentes, metadatos, configuración global

2. **Componentes presentacionales puros**
   - `Button.tsx`, `Card.tsx`, `Text.tsx`, `Loading.tsx`
   - Solo reciben props, no tienen estado ni eventos

3. **Páginas que consultan datos**
   ```tsx
   // ✅ CORRECTO - Server Component
   export default async function ProductsPage() {
     const products = await fetchProducts(); // Fetch directo en servidor
     return <ProductList products={products} />;
   }
   ```

4. **Componentes que leen variables de entorno secretas**
   ```tsx
   // ✅ CORRECTO - Server Component
   async function DatabaseQuery() {
     const db = await connect(process.env.DATABASE_URL); // Seguro
     return <Results data={await db.query()} />;
   }
   ```

### Ventajas de Server Components:

- ✅ **Zero JavaScript** enviado al cliente
- ✅ **Acceso directo** a base de datos, filesystem, variables secretas
- ✅ **Mejor SEO** (renderizado en servidor)
- ✅ **Menor bundle size**
- ✅ **Mejor performance** (fetch, cache en servidor)

---

## 🔴 Cuándo usar Client Components (Con "use client")

### Componentes que DEBEN ser Client Components:

1. **Hooks de React**
   ```tsx
   // ❌ REQUIERE "use client"
   "use client";
   
   export function Counter() {
     const [count, setCount] = useState(0); // Hook
     return <button onClick={() => setCount(count + 1)}>{count}</button>;
   }
   ```

2. **Event Handlers**
   ```tsx
   // ❌ REQUIERE "use client"
   "use client";
   
   export function LoginForm() {
     const handleSubmit = (e) => { // Event handler
       e.preventDefault();
     };
     return <form onSubmit={handleSubmit}>...</form>;
   }
   ```

3. **Context Providers**
   ```tsx
   // ❌ REQUIERE "use client"
   "use client";
   
   export function ThemeProvider({ children }) {
     const [theme, setTheme] = useState('light');
     return <ThemeContext.Provider value={{theme, setTheme}}>
       {children}
     </ThemeContext.Provider>;
   }
   ```

4. **Acceso a Browser APIs**
   ```tsx
   // ❌ REQUIERE "use client"
   "use client";
   
   export function StorageReader() {
     useEffect(() => {
       const data = localStorage.getItem('key'); // Browser API
     }, []);
   }
   ```

5. **Librerías de terceros que usan hooks**
   ```tsx
   // ❌ REQUIERE "use client"
   "use client";
   
   import { useTranslations } from 'next-intl'; // Hook externo
   ```

---

## 🧩 Arquitectura de esta App

### Server Components (Sin "use client"):

```
src/app/[locale]/layout.tsx                    ✅ Server Component
src/components/ui/Button.tsx                   ✅ Server Component (puro)
src/components/ui/Card.tsx                     ✅ Server Component (puro)
src/components/ui/Text.tsx                     ✅ Server Component (puro)
src/components/ui/Loading.tsx                  ✅ Server Component (puro)
src/lib/auth/actions.ts                        ✅ Server Actions
```

### Client Components (Con "use client"):

```
src/app/[locale]/page.tsx                      🔴 Client (useState, useAuth)
src/app/[locale]/(secure)/dashboard/page.tsx   🔴 Client (useState, useEffect)
src/components/ui/ThemeToggle.tsx              🔴 Client (useState, localStorage)
src/components/ui/LanguajeSwitcher.tsx         🔴 Client (routing, eventos)
src/components/ui/alerts/Dismissing.tsx        🔴 Client (useState, timer)
src/components/layout/Header.tsx               🔴 Client (useState, navigation)
src/context/theme/provider.tsx                 🔴 Client (Context Provider)
src/context/app/provider.tsx                   🔴 Client (Context Provider)
src/hooks/useAuth.ts                           🔴 Client (custom hook)
```

---

## 🎯 Mejores Prácticas

### 1. **Componentes UI Puros = Server Components**

```tsx
// ✅ CORRECTO - No necesita "use client"
// Button.tsx
export function Button({ onClick, children }) {
  return <button onClick={onClick}>{children}</button>;
}

// El componente que USA Button tendrá "use client"
"use client";
export function LoginPage() {
  const handleClick = () => alert('Hi');
  return <Button onClick={handleClick}>Click</Button>; // onClick pasa desde client
}
```

### 2. **Server Actions en vez de Client-Side Fetch**

```tsx
// ❌ MALO - Todo en cliente
"use client";
export function LoginForm() {
  const handleSubmit = async (formData) => {
    const res = await fetch('/api/login', { // Cliente → API Route → Backend
      method: 'POST',
      body: formData
    });
  };
}

// ✅ BUENO - Server Action
"use server";
export async function loginAction(formData) {
  const res = await fetch('http://backend/login', { // Servidor → Backend directo
    method: 'POST',
    body: formData
  });
}

// Cliente solo llama la acción
"use client";
import { loginAction } from './actions';
export function LoginForm() {
  return <form action={loginAction}>...</form>; // Automático
}
```

### 3. **Proxy para Auth en vez de Client Navigation Guards**

```tsx
// ❌ MALO - Layout con "use client" para verificar auth
"use client";
export default function SecureLayout({ children }) {
  const { isAuth } = useAuth(); // Client-side check
  if (!isAuth) redirect('/login');
  return children;
}

// ✅ BUENO - Proxy (Node.js Runtime, Next.js 16)
// src/proxy.ts
export default async function proxy(req) {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token')?.value;
  if (!token && isProtectedRoute) return NextResponse.redirect(new URL('/', req.nextUrl));
  return NextResponse.next();
}

// Layout ahora puede ser Server Component
export default function SecureLayout({ children }) {
  return children; // Sin verificación, proxy ya lo hizo
}
```

### 4. **Composition Pattern para mezclar Server y Client**

```tsx
// ✅ Server Component (layout)
export default async function ProductPage({ params }) {
  const product = await fetchProduct(params.id); // Server fetch
  
  return (
    <div>
      <ProductDetails data={product} /> {/* Server Component */}
      <AddToCartButton productId={product.id} /> {/* Client Component */}
    </div>
  );
}

// Client Component solo para interactividad
"use client";
function AddToCartButton({ productId }) {
  const [loading, setLoading] = useState(false);
  const handleClick = () => { /* ... */ };
  return <button onClick={handleClick}>Add to Cart</button>;
}
```

---

## 📊 Checklist de Optimización

Antes de añadir `"use client"`, verifica:

- ¿Necesito useState/useEffect/useContext?
- ¿Necesito event handlers (onClick, onChange)?
- ¿Necesito acceso a browser APIs (localStorage, window)?
- ¿Puedo mover la lógica interactiva a un componente hijo más pequeño?
- ¿Puedo usar Server Actions en vez de client-side fetch?

Si todas las respuestas son **NO**, mantén el componente como Server Component.

---

## 🔍 Debugging

### Ver qué componentes son Client vs Server:

```bash
# Build con análisis
pnpm build

# Revisa el output:
# ○ (Static)  = Server Component
# ● (SSG)     = Server Component con generación estática
# λ (Server)  = Server Component con renderizado dinámico
# ƒ (Dynamic) = Server Component dinámico
```

### En DevTools:

Los Client Components tienen React DevTools completos.  
Los Server Components aparecen como "Server Component" en el árbol.

---

## 📚 Recursos

- [Next.js Docs: Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Next.js Docs: Client Components](https://nextjs.org/docs/app/building-your-application/rendering/client-components)
- [Next.js Docs: Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [React Docs: Server Components](https://react.dev/reference/rsc/server-components)

---

## ✅ Cambios Aplicados en esta App

### Optimizaciones realizadas (5 de Febrero, 2026):

1. ✅ **Creado Server Actions** en `src/lib/auth/actions.ts`
   - `loginAction`, `logoutAction`, `getAuthStatus`, `refreshTokenAction`
   - Más seguras (httpOnly cookies)
   - Sin exposición de tokens en cliente

2. ✅ **Creado Proxy** en `src/proxy.ts`
   - Protección de rutas en Node.js runtime
   - Verificación optimista de auth antes de renderizar
   - Sigue patrón oficial de Next.js 16 (archivo `proxy.ts` con función `proxy()`)
   - Integrado con next-intl para internacionalización

3. ✅ **Optimizado Secure Layout**
   - Removido "use client" de `(secure)/layout.tsx`
   - Auth verificada por proxy (no necesita useAuth hook)
   - Ahora es Server Component

4. ✅ **Componentes UI sin "use client"**
   - `Button.tsx`, `Card.tsx`, `Text.tsx`, `Loading.tsx`
   - Pueden recibir onClick/eventos desde componentes cliente
   - Zero JavaScript si se usan en Server Components

---

**Mantenido por:** Equipo de Desarrollo  
**Última actualización:** 5 de Febrero, 2026
