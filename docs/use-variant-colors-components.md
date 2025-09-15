# Ejemplo de uso de los componentes con colores variantes

Se crearon tres componentes para reutilizar en las distintas partes de la aplicación. Se explica cómo usarlas o cambiarlas.
Los componentes son:

- Button.tsx
- Card.tsx
- TextDark.tsx
- TextLight.tsx
- HeadingDark.tsx
- HeadingLight.tsx

_Nota. Los último cuatro se crean para que puedan ser usados dentro de compontes claros o oscuros así tenga un buen contraste y no tengamos que modificar manualmente los componentes o escribir los colores siempre que lo llamemos_

# Ejemplo de uso del botón

```typescript
 <Button
    variant="primary"
    onClick={() => alert("¡Reserva tu corte!")}
    className="w-full cursor-pointer"
>
```
Los botones tendrá las siguientes variantes
1. primary
2. secondary
3. accent
3. outline
4. success
5. danger
6. ghost

Cada uno se puede usar dependiendo del tipo de acción o percepción que se le pueda dar a ese botón, por ejemplo si ago como para elimianr usamor el danger y si es algo como para accionar algo que confirma una accion y que esta tenga exito se puede usar el success

Además se puede extender los estilos con className, supongamos que además de los estilos que tenga el botón por default y por el variante que le pasamos podemos decirle que cuando pasemos el mause sea de tipo pointer, ejemplo

```typescript
 <Button
    variant="primary"
    onClick={() => alert("¡Reserva tu corte!")} {/*Siempre se le debe pasar una función*/}
    className="cursor-pointer"
>
```

_Como último cualqquier props que le pasemos y que esta no cumpla con los requisitos se marcará como error, entonces eso nos asegura de que no pasemos cualquier parámetro o props al componente. Esto funciona similarmente con los otros componentes_

# Los componentes que tiene versión dark y light
Estos componentes se crean así porque hay situaciones en donde están puestos dentro de otro componentes y que estas no se ve bien en contraste.
## Ejemplo
```typescript
<Card variant="primary"> {/*Backgrount azul fuerte*/}
    <HeadingLight {/*Color de texto es blanco*/}
        level={2} {/*Representa h1, h2, h3...*/}
    >
        Cortes Modernos
    </HeadingLight>
    <TextLight
        size="medium" {/*Tamaño del texto*/}
    >
        Estilos actuales y tendencias que se adaptan a tu personalidad.
    </TextLight>
</Card>
```
Por ejemplo, si esto lo ponemos como HeadingDark tendremos que el azul fuerte del card con las letras negras no se vea bien, pero por ejemplo si por ejemplo el Card sea de tipo transparente y que el fondo sea blanco y quermos usar el componente HeadingLight no se apreciará el color de las letras. Así nos facilita usar blanco o negro según el caso

_Esto sucede con el componente TextDark y TextLight_
