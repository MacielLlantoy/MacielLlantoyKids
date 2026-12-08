# Maciel Llantoy Kids

Sitio web estático de catálogo con filtros, selección de variantes, carrito local y envío del pedido a WhatsApp.

## Vista previa local

Abre una terminal en esta carpeta y ejecuta:

```powershell
python -m http.server 4173
```

Después visita `http://127.0.0.1:4173`.

## Preparar el repositorio de GitHub

Sube todo el contenido de esta carpeta al nivel principal del repositorio y conserva `index.html` en la raíz, junto a `app.js`, `styles.css`, `styles-overrides.css` y la carpeta `assets/`. Es un sitio estático: no requiere instalar dependencias ni compilarlo antes de subirlo.

## Antes de publicar

- Confirma que el número del catálogo (+51 986 871 807) también sea el WhatsApp de atención. Si no, actualiza `SHOP.whatsapp` en `app.js`.
- Revisa los precios por cantidad, en especial cómo se calculan los pedidos de menos de 3 unidades y si se pueden combinar modelos.
- Completa precios unitarios, stock real por talla y color, fotos propias de carteritas, costos y cobertura de entrega, y políticas de cambios.
- La web prepara el pedido en WhatsApp. No procesa pagos en línea ni guarda pedidos en una base de datos.

## Archivos

- `index.html`: contenido de la tienda.
- `styles.css`: diseño adaptable a computadora y celular.
- `app.js`: filtros, variantes, carrito y flujo de WhatsApp.
- `assets/`: imágenes de catálogo, PDF y una ilustración de referencia para jeans.
