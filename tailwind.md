# 📚 Machete de Tailwind CSS para React

> Apuntes prácticos para **Macrosystem**. Tailwind CSS v4. Las medidas usan la escala predeterminada (por ejemplo, `4` equivale a `1rem = 16px` cuando la raíz es 16px).

## 📦 1. Flexbox: organizar elementos

Flexbox acomoda elementos en filas o columnas.

| Clase | ¿Qué hace? |
|---|---|
| `flex` | Activa Flexbox. |
| `flex-row` | Organiza horizontalmente. |
| `flex-col` | Organiza verticalmente. |
| `flex-wrap` | Permite saltar a otra línea. |
| `flex-1` | Permite crecer y encogerse para ocupar espacio. |
| `items-center` | Centra en el eje transversal. |
| `items-start` | Alinea al inicio del eje transversal. |
| `justify-center` | Centra en el eje principal. |
| `justify-between` | Distribuye con espacio entre elementos. |
| `justify-around` | Distribuye espacio alrededor. |
| `justify-evenly` | Distribuye espacios uniformes. |
| `gap-4` | Separación de 16px. |

```jsx
<div className="flex items-center justify-between gap-4">
  <h2>Mouse Gamer</h2>
  <button>Comprar</button>
</div>
```

**Útil para:** navbar, banners, botones y tarjetas.

## 🧱 2. Grid: organizar tarjetas

| Clase | ¿Qué hace? |
|---|---|
| `grid` | Activa Grid. |
| `grid-cols-1` | Una columna. |
| `grid-cols-2` | Dos columnas. |
| `grid-cols-3` | Tres columnas. |
| `grid-cols-4` | Cuatro columnas. |
| `col-span-2` | Ocupa dos columnas. |
| `gap-4` | Separación de 16px. |
| `gap-6` | Separación de 24px. |

```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <Producto />
  <Producto />
  <Producto />
</div>
```

En celular, una columna; desde `md`, tres.

## 📏 3. Margin: separación exterior

| Clase | Significado |
|---|---|
| `m-4` | Margen en todos los lados (16px). |
| `mt-4` | Arriba. |
| `mb-4` | Abajo. |
| `ml-4` | Izquierda. |
| `mr-4` | Derecha. |
| `mx-auto` | Márgenes horizontales automáticos; puede centrar un bloque de ancho limitado. |
| `my-8` | Margen vertical de 32px. |
| `m-0` | Sin margen. |
| `!mt-0` | Margen superior cero con `!important`. |

```jsx
<div className="mt-8 mb-4 mx-auto">
  <h2>Ofertas</h2>
</div>
```

**Caso real de Macrosystem:** el `m-8` en la primera sección del Footer agregaba margen exterior y dejaba una franja. Cambiarlo por `px-8 py-8` mantuvo el espacio *dentro* del degradado.

## 📐 4. Padding: separación interior

| Clase | Significado |
|---|---|
| `p-4` | 16px en todos los lados. |
| `p-8` | 32px en todos los lados. |
| `px-4` | 16px horizontalmente. |
| `py-10` | 40px verticalmente. |
| `pt-4` | Arriba. |
| `pb-4` | Abajo. |
| `pl-4` | Izquierda. |
| `pr-4` | Derecha. |

```jsx
<div className="bg-gray-900 p-6">
  <h2>Producto destacado</h2>
</div>
```

**Recordatorio:** `margin` separa por fuera; `padding` agrega espacio por dentro.

## 📏 5. Ancho y altura

| Clase | ¿Qué hace? |
|---|---|
| `w-full` | 100% del ancho disponible. |
| `w-1/2` | 50% del ancho. |
| `w-[85%]` | Ancho personalizado del 85%. |
| `max-w-5xl` | Ancho máximo de 64rem (1024px con raíz de 16px). |
| `h-full` | 100% de la altura de referencia, si está definida. |
| `h-screen` | Altura de la ventana. |
| `h-64` | Altura de 16rem (256px). |
| `h-auto` | Altura automática. |
| `min-h-[350px]` | Altura mínima de 350px. |
| `min-h-screen` | Altura mínima de la ventana. |

```jsx
<article className="w-[85%] max-w-5xl min-h-[350px] mx-auto">
  <h2>Oferta del día</h2>
</article>
```

## 📱 6. Responsive (mobile first)

Las clases sin prefijo se aplican en todos los tamaños; las variantes se activan desde su ancho mínimo.

| Prefijo | Desde |
|---|---|
| Sin prefijo | Todos los tamaños |
| `sm:` | 640px |
| `md:` | 768px |
| `lg:` | 1024px |
| `xl:` | 1280px |
| `2xl:` | 1536px |

```jsx
<div className="flex flex-col md:flex-row">
  <div>Descripción</div>
  <div>Imagen</div>
</div>

<h2 className="text-xl md:text-3xl lg:text-5xl">Mouse Gamer RGB</h2>
```

## 🎨 7. Colores y fondos

| Clase | ¿Qué hace? |
|---|---|
| `bg-black` | Fondo negro. |
| `bg-white` | Fondo blanco. |
| `bg-gray-900` | Fondo gris oscuro. |
| `text-white` | Texto blanco. |
| `text-orange-500` | Texto naranja. |
| `bg-[#0a0f1e]` | Color hexadecimal personalizado. |
| `bg-transparent` | Fondo transparente. |
| `bg-linear-to-b` | Gradiente lineal de arriba hacia abajo en Tailwind v4. |

```jsx
<div className="bg-[#0a0f1e] text-white p-6">
  <h2>Macrosystem</h2>
</div>
```

## 🪟 8. Bordes, sombras y efecto glass

| Clase | Función |
|---|---|
| `rounded-lg` | Bordes redondeados. |
| `rounded-xl` | Bordes más redondeados. |
| `rounded-full` | Redondeado máximo. |
| `border` | Borde. |
| `border-gray-700` | Color del borde. |
| `shadow-lg` | Sombra grande. |
| `shadow-xl` | Sombra más pronunciada. |
| `backdrop-blur-md` | Difumina lo que hay detrás. |
| `bg-white/10` | Blanco con 10% de opacidad. |

```jsx
<div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6">
  <h2>Oferta especial</h2>
</div>
```

## 🖱️ 9. Hover y transiciones

| Clase | ¿Qué hace? |
|---|---|
| `hover:bg-orange-500` | Cambia el fondo al pasar el cursor. |
| `hover:text-white` | Cambia el texto. |
| `hover:scale-105` | Agranda ligeramente. |
| `transition` | Suaviza transiciones. |
| `duration-300` | Duración de 300ms. |
| `cursor-pointer` | Cursor de mano. |

```jsx
<button className="bg-orange-500 text-white px-6 py-3 rounded-lg transition duration-300 hover:bg-orange-400 hover:scale-105">
  Comprar
</button>
```

## 🧭 10. Navbar y menús desplegables

| Clase | Función |
|---|---|
| `relative` | Referencia para descendientes absolutos. |
| `absolute` | Posicionamiento absoluto. |
| `fixed` | Fijado a la ventana. |
| `sticky` | Se adhiere durante el scroll bajo ciertas condiciones. |
| `top-0` | Distancia superior cero. |
| `z-50` | Orden de apilamiento. |
| `hidden` | Oculta el elemento. |
| `block` | Muestra como bloque. |
| `group` | Marca un padre para variantes de grupo. |
| `group-hover:block` | Muestra cuando el padre tiene hover. |

```jsx
<div className="relative group">
  <button>Productos</button>
  <div className="absolute top-full left-0 hidden group-hover:block bg-gray-900 p-4 z-50">
    <p>Mouse</p>
    <p>Teclados</p>
    <p>Monitores</p>
  </div>
</div>
```

**Ojo:** este ejemplo muestra el efecto visual de hover. Para un menú usable con teclado y pantallas táctiles, manejá apertura/cierre mediante botón y estado de React.

## 🖼️ 11. Imágenes

| Clase | Función |
|---|---|
| `object-contain` | Muestra completa sin recortar. |
| `object-cover` | Llena el área y puede recortar. |
| `w-full` | Ancho del 100%. |
| `h-auto` | Conserva proporción. |
| `max-w-full` | Limita el ancho al disponible. |
| `rounded-lg` | Esquinas redondeadas. |

```jsx
<img
  src={Mouse}
  alt="Mouse Gamer RGB"
  className="w-full max-w-sm h-auto object-contain"
/>
```

## 🛠️ 12. Errores comunes

| Problema | Revisar |
|---|---|
| Franjas entre secciones | `mt-*`, `mb-*`, `m-*` y fondo del padre. |
| Mucha separación | `gap-*`, `p-*`, `m-*`. |
| Imagen demasiado grande | `w-*`, `max-w-*`. |
| Banner demasiado bajo | `h-*`, `min-h-*`. |
| Desbordamiento horizontal | Anchos fijos, márgenes, mínimos y contenido ancho. |
| Menú recortado | `overflow-hidden` en ancestros, posición y `z-index`. |
| Elementos amontonados | `flex-wrap`, `gap-*`, responsive. |
| Fondo que no cubre espacios | Márgenes externos y fondo del contenedor. |

**Aprendizaje de Macrosystem:** no pongas `overflow-x: hidden` en `*` para tapar problemas: puede recortar menús desplegables. Identificá el elemento que desborda.

## 🚀 13. Tarjeta de producto completa

```jsx
const Producto = () => {
  return (
    <div className="w-full max-w-sm mx-auto bg-gray-900 text-white rounded-xl shadow-lg p-6">
      <img src="/mouse.png" alt="Mouse Gamer" className="w-full h-48 object-contain" />
      <h2 className="text-2xl font-bold mt-4">Mouse Gamer RGB</h2>
      <p className="text-gray-400 mt-2">Mouse con iluminación RGB.</p>
      <button className="mt-6 bg-orange-500 px-6 py-3 rounded-lg transition duration-300 hover:bg-orange-400">
        Comprar
      </button>
    </div>
  );
};

export default Producto;
```

## 💜 14. Clases usadas en OfertaDia

```jsx
<div className="fondo-tecnologico w-full py-10 px-4">
  <article className="!mt-0 !mb-0 !mx-auto !w-[85%] max-w-5xl min-h-[350px] flex flex-col items-center justify-center sm:flex-row sm:justify-between sm:items-center sm:px-12">
    {/* Contenido */}
  </article>
</div>
```

| Clase | ¿Para qué la usamos? |
|---|---|
| `w-full` | Fondo a todo el ancho. |
| `py-10` | Espacio interior arriba y abajo. |
| `px-4` | Espacio interior a los lados. |
| `!mt-0` | Anula el margen superior con prioridad. |
| `!mb-0` | Anula el margen inferior con prioridad. |
| `!mx-auto` | Centra horizontalmente con prioridad. |
| `!w-[85%]` | Ancho del 85% con prioridad. |
| `max-w-5xl` | Limita el ancho máximo. |
| `min-h-[350px]` | Altura mínima. |
| `flex` | Activa Flexbox. |
| `flex-col` | Columna por defecto. |
| `items-center` | Centra en eje transversal. |
| `justify-center` | Centra en eje principal. |
| `sm:flex-row` | Fila desde 640px. |
| `sm:justify-between` | Espacio entre elementos desde 640px. |
| `sm:px-12` | Padding horizontal desde 640px. |

> **Importante:** `!` fuerza `!important`, pero es mejor corregir reglas CSS conflictivas cuando sea posible. En este proyecto, `article { margin-top: 90px; }` afectaba al banner.

## 📚 Documentación oficial

- [Clases utilitarias](https://tailwindcss.com/docs/styling-with-utility-classes)
- [Responsive](https://tailwindcss.com/docs/responsive-design)
- [Márgenes](https://tailwindcss.com/docs/margin)
- [Padding](https://tailwindcss.com/docs/padding)
- [Flex](https://tailwindcss.com/docs/flex)
- [Grid](https://tailwindcss.com/docs/grid-template-columns)

## 📂 Organización sugerida de apuntes

```text
Apuntes/
├── Git/
├── React/
└── Tailwind/
    ├── Tailwind-Cheatsheet.md
    ├── Flexbox.md
    ├── Grid.md
    ├── Espaciados.md
    ├── Responsive.md
    └── Errores-Comunes.md
```

**Idea clave:** guardá no solo las clases, sino también los errores que resolviste en tu proyecto. Esos ejemplos te van a servir muchísimo más adelante.
