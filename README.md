# Cartagena Tours

Sitio estático de captación de leads construido con Vue y Vite, listo para desplegar en Netlify.

## Desarrollo

```powershell
npm install
npm run dev
```

## Editar el catálogo

Actualiza `src/data/tours.js`. Antes de publicar, reemplaza `business.whatsapp`, `business.email`, `business.gaMeasurementId`, todas las imágenes temporales de Unsplash y los datos comerciales.

## Despliegue en Netlify

1. Sube esta carpeta a un repositorio Git y conéctalo en Netlify.
2. Netlify detectará `netlify.toml`: comando `npm run build`, publicación `dist`.
3. En **Forms**, confirma que aparece el formulario `contact` y crea una notificación por correo al buzón comercial.
4. Conecta el dominio propio, fuerza HTTPS y elige una única versión (`www` o sin `www`).
5. Reemplaza `REPLACE_WITH_DOMAIN` en `public/robots.txt`, `public/sitemap.xml` y las páginas legales con el dominio y la información legal reales; luego vuelve a desplegar.
6. Crea la propiedad GA4, pega el Measurement ID en `business.gaMeasurementId` y verifica los eventos `view_item`, `select_content`, `whatsapp_click` y `generate_lead`.

## Lista mínima de lanzamiento

- Número de WhatsApp real y correo receptor configurados.
- Precios, inclusiones, disponibilidad, fotos y licencias revisadas.
- Política de privacidad, cookies y términos aprobados por el responsable legal.
- Prueba real de formulario y recepción de notificación en Netlify.
- Dominio, sitemap y URL canónica reemplazados.
