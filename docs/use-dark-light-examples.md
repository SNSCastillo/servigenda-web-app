# Ejemplo de uso de las variantes de colores en componentes

## Información general
Cuando se esté creando un componente o cualquier elemento html que se use, se debe colocar un prefijo "dark:" seguido de la clase de color ya sea background, color, border, etc. Esto servirá para que cuando se active el modo oscuro en cualquier parte de la aplicación estas se tomen en cuenta.

## 📖 Ejemplo de uso
<p>Supongamos que estamos creandno un div y que en modo claro queremos que tenga de fondo blanco y cuando esté en modo oscuro tenga un fondo tipo gris fuerte</p>

```typescript
<div className="min-h-screen transition-colors duration-300 bg-white dark:bg-gray-800>
    <p>Fondo blanco en modo claro y negro en modo oscuro</p>
</div>
```

## Esto funciona si por ejemplo queremos los hover tengan esa funcionalidad

```typescript
<div className="min-h-screen transition-colors duration-300 bg-white dark:bg-gray-800 hover:bg-red-500 dark:hover-bg-blue-500>
    <p>Aqui el hiver sin modo oscuro será rojo y si está activo el modo oscuro será azul el hover</p>
</div>
```

