# Pide tu Kit Verano Protegido – Botica Santa Rosa

Página para que los clientes pidan el kit desde el celular y envíen su pedido por WhatsApp.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página. Es el archivo que se abre. |
| `styles.css` | Colores, letras y tamaños. |
| `script.js` | Precios, contenido del kit, envíos y número de WhatsApp. |
| `README.md` | Esta guía. |

Los tres primeros archivos deben estar siempre en la misma carpeta.

## Cómo cambiar un precio

1. Guarda una copia de `script.js`, por si necesitas volver atrás.
2. Abre `script.js` con el Bloc de notas (Windows) o TextEdit (Mac).
3. Busca al inicio el bloque **DATOS EDITABLES**. Solo cambia lo que está ahí.
4. Cambia el número. Por ejemplo, para que el kit cueste S/ 84.50:

   Antes: `precioKit: 79.90,`

   Después: `precioKit: 84.50,`

5. Guarda el archivo con el mismo nombre.
6. Abre `index.html`, o recarga la página si ya estaba abierta, y revisa el precio.

**Al escribir precios:** usa punto y no coma (`84.50`), no escribas «S/» y no borres la coma del final de la línea.

## Qué puedes cambiar

| Dato | Dónde está | Valor actual |
|---|---|---|
| Precio del kit | `precioKit` | 79.90 |
| Precio por separado | `precioPorSeparado` | 86.30 |
| Contenido del kit | `contenido` | 4 productos |
| Envío a cada distrito | `envio`, junto al nombre del distrito | Surco 5, los demás 8 |
| Envío gratis desde | `gratisDesde` | 120, solo Surco |
| Número de WhatsApp | `whatsapp` | 51951367563 |
| Máximo de kits por pedido | `maximoKits` | 10 |

Los precios son de ejemplo. El ahorro, el subtotal, el envío y el total se calculan solos. Si el kit no sale más barato que comprar por separado, la línea del ahorro no aparece.

### Contenido del kit

Cada producto va en su línea, entre comillas y con una coma al final:

```js
"Gel de aloe vera x 200 g",
```

### Envíos

Para cambiar el costo, cambia el número después de `envio:`.

```js
{ nombre: "Barranco", envio: 8 },
```

Para dar envío gratis desde cierto monto, agrega `gratisDesde`:

```js
{ nombre: "Barranco", envio: 8, gratisDesde: 150 },
```

### Número de WhatsApp

Escribe 51 y luego el celular, sin espacios ni el signo +.

## Si la página deja de mostrar el kit

Casi siempre falta una coma o una comilla en `script.js`. Compáralo con tu copia, o vuelve a usar la copia.

## Si la página ya está publicada en internet

Después de cambiar un precio, sube otra vez `script.js` al servicio donde está publicada.
