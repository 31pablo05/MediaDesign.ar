# Media Design — Estudio Digital Integral

Web del estudio [Media Design](https://media-design-ar.vercel.app) (Trelew, Patagonia): redes sociales, contenido, branding y desarrollo web.

## Stack
- [Astro](https://astro.build) + React Islands (solo Header y formulario de contacto)
- Tailwind CSS v4 (tokens de marca en `src/styles/global.css`)
- Fuentes autoalojadas en `public/fonts`
- Deploy en Vercel

## Dónde se cambia cada cosa
| Qué | Archivo |
|---|---|
| WhatsApp, Instagram, horario, URL, precio y link del Plan Starter | `src/data/site.js` |
| Trabajos del portfolio | `src/components/sections/Portfolio.astro` |
| Clientes de la franja | `src/components/sections/Marquee.astro` |
| Equipo y bios | `src/components/sections/About.astro` |
| Colores y tipografías | `src/styles/global.css` (`@theme`) |

## Comandos
| Comando | Acción |
|---|---|
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run build` | Build de producción en `./dist/` |
| `npm run preview` | Previsualiza el build |

## Variables de entorno (opcional)
- `PUBLIC_CONTACT_FORM_URL`: endpoint (ej. Formspree) para que el formulario envíe por mail. Sin esto, abre WhatsApp con el mensaje armado.
