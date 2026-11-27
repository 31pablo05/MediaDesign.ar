# Rediseño Media Design — dirección C (Bento pop) + toques de A

Descomprimí en la raíz del repo y reemplazá todo (respeta las carpetas).

## Borrar (ya no se usan)
- src/components/ui/ServiceCard.astro
- src/components/ui/Button.astro
- src/components/ui/GlitchText.jsx
- public/trabajos/19.png, 20.png, 21.png, 22.png, 23.png
- public/trabajos/videoinsti.mp4 (26 MB → reemplazado por reel-institucional.mp4 de 1,6 MB)
- public/trabajos/vetealacimawebdesktop.PNG
- public/nosotros/pablo1.png, pablo2.png, yami2.png (ahora van en .webp)
- public/pcmedia.png, public/logo2.jpeg, public/logosinfondo.png

## Completar
- src/data/site.js → STARTER.precio y STARTER.mpLink (sin link, el botón pide el plan por WhatsApp)
- src/components/sections/Portfolio.astro → campo `url` de cada trabajo (si lo llenás, la tarjeta pasa a ser link)
- Opcional: variable PUBLIC_CONTACT_FORM_URL en Vercel (Formspree) para que el formulario mande mail; sin eso, abre WhatsApp con el mensaje armado.
