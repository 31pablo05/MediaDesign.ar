# Guía · Panel Sanity para la web de Media Design

Con el panel cargan y actualizan trabajos, clientes, testimonios, preguntas frecuentes, el precio del Plan Starter y el blog, sin tocar código. Al tocar **Publicar**, la web se actualiza sola en 1 o 2 minutos.

> Mientras Sanity no esté configurado, la web sigue funcionando con los trabajos actuales (datos de respaldo en `src/data/respaldo.js`). Cuando carguen el primer trabajo en el panel, la web pasa a mostrar los del panel.

---

## Paso 1 · Subir los archivos (5 min)

En la terminal, desde la carpeta del proyecto (con el zip `mediadesign-web-seo-sanity.zip` en Descargas):

```powershell
Expand-Archive -Path "$HOME\Downloads\mediadesign-web-seo-sanity.zip" -DestinationPath . -Force
git rm public/sitemap.xml public/nosotros/equipo-mediadesign.png src/components/layout/Header.jsx
git add -A
git commit -m "seo + dominio mediadesign.com.ar + panel sanity"
git push origin main
```

La web queda online con todo lo nuevo, todavía con los trabajos de respaldo.

## Paso 2 · Crear el proyecto en Sanity (5 min)

1. Entrá a **sanity.io**, tocá **Get started** y registrate con el mail del estudio (podés usar Google).
2. En **sanity.io/manage**, tocá **Create new project**. Nombre: `Media Design`. Plan: **Free**.
3. Cuando te pregunte por el dataset, dejá `production` y que sea **público**.
4. Copiá el **Project ID** (8 letras y números, arriba de todo en el proyecto).
5. En el proyecto, andá a **API → CORS origins → Add CORS origin**:
   - URL: `http://localhost:3333`
   - Tildá **Allow credentials** y guardá.

## Paso 3 · Poner el panel online (10 min)

Necesitás **Node 22.12 o más nuevo** (fijate con `node -v`; si es más viejo, instalá la versión LTS de nodejs.org).

1. Abrí `studio/env.js` y reemplazá `TU_PROJECT_ID` por tu Project ID (entre comillas).
2. En la terminal:
   ```powershell
   cd studio
   npm install
   npm run dev
   ```
3. Abrí `http://localhost:3333`, iniciá sesión y fijate que aparezca el panel.
4. Cortá con `Ctrl + C` y publicalo:
   ```powershell
   npm run deploy
   ```
   Si te pide un nombre, poné `mediadesign`. El panel queda en **https://mediadesign.sanity.studio** (si el nombre está tomado, elegí otro).
5. Para sumar a Yamila: **sanity.io/manage → Members → Invite members**, con su mail y rol **Administrator** (o Editor).
6. Volvé a la raíz con `cd ..`, y hacé commit y push del cambio en `env.js`.

## Paso 4 · Conectar la web con el panel (5 min)

1. En **Vercel → tu proyecto → Settings → Environment Variables** agregá:
   - `PUBLIC_SANITY_PROJECT_ID` = tu Project ID
   - `PUBLIC_SANITY_DATASET` = `production`
2. Andá a **Deployments**, tocá los tres puntos del último deploy y elegí **Redeploy**.
3. Para trabajar en tu compu: copiá `.env.example` como `.env` en la raíz y completá las mismas dos variables.

## Paso 5 · Que la web se actualice sola al publicar (5 min)

1. **Vercel → Settings → Git → Deploy Hooks**: nombre `Sanity`, rama `main`, **Create Hook**. Copiá la URL.
2. **sanity.io/manage → tu proyecto → API → Webhooks → Create webhook**:
   - Name: `Redeploy Vercel`
   - URL: la del Deploy Hook
   - Dataset: `production`
   - Trigger on: **Create**, **Update** y **Delete**
   - Filter: `_type in ["proyecto", "cliente", "testimonio", "pregunta", "ajustes", "post"]`
   - HTTP method: **POST**
   - Dejá **Drafts** sin tildar y guardá.

Listo: cada vez que publiquen algo, Vercel vuelve a armar la web (1 o 2 minutos).

## Paso 6 · Cargar el contenido (en este orden)

1. **Ajustes de la web**: precio y link de MercadoPago del Plan Starter.
2. **Clientes**: nombre, rubro y logo. "Mostrar en la franja" los suma a la sección "Marcas con las que trabajamos". Sin logo, se ve el nombre.
3. **Trabajos**: tildá **Destacado en la home** en los 6 que quieran mostrar primero. El resto aparece en `/trabajos`.
4. **Preguntas frecuentes**: la sección aparece en cuanto cargan la primera.
5. **Testimonios**: elegí si es una opinión de Google o directa del cliente, copiala textual y poné sus estrellas. Mientras no haya ninguna, la sección invita a dejar la primera en Google.
6. **Blog**: el link "Blog" aparece en el menú cuando hay 3 notas o más.

> Tip: carguen varios trabajos antes del primer Publicar. Desde que hay uno en el panel, la web deja de usar los de respaldo.

---

## Medidas recomendadas

| Qué | Medida | Formato | Peso ideal |
|---|---|---|---|
| **Web · captura desktop** | 1440 px de ancho, página completa (alto libre, menos de 8000 px) | JPG o PNG | menos de 3 MB |
| **Web · captura mobile** | 390 px de ancho (o 780 px en alta), página completa | JPG o PNG | menos de 2 MB |
| **Reel / video** | Vertical 9:16, 720×1280 o 1080×1920, de 15 a 45 segundos | MP4 (H.264) | menos de 8 MB (máx. 15 MB) |
| **Portada del reel** | 1080×1920 (9:16) | JPG | menos de 500 KB |
| **Placas feed** | 1080×1350 (4:5) | JPG o PNG | menos de 1 MB |
| **Historias** | 1080×1920 (9:16) | JPG o PNG | menos de 1 MB |
| **Placas cuadradas** | 1080×1080 | JPG o PNG | menos de 1 MB |
| **Logo de cliente** | Mínimo 400 px de ancho, fondo transparente, versión para fondo claro | SVG o PNG | menos de 200 KB |
| **Foto de testimonio** | Cuadrada, mínimo 400×400 | JPG | menos de 300 KB |
| **Portada de nota del blog** | 1600×900 (16:9) | JPG | menos de 1 MB |

**Cómo sacar las capturas de página completa (Chrome, gratis):**
1. Abrí la web del cliente y apretá `F12`.
2. **Desktop:** con la ventana a 1440 px de ancho, apretá `Ctrl + Shift + P`, escribí `full size` y elegí **Capture full size screenshot**.
3. **Mobile:** tocá el ícono de celular (`Ctrl + Shift + M`), elegí **iPhone 12 Pro** y repetí el paso 2.

**Cómo achicar un reel:** en CapCut exportá en **720p, 30 fps**. Si igual pesa más de 8 MB, pasalo por HandBrake con el preset **Fast 720p30**.

El panel optimiza las imágenes solo (las sirve en el tamaño justo y en WebP), así que suban la placa original; no hace falta comprimirla a mano.

---

## Textos para revisar

- `src/data/servicios.js`: lo que dice cada ventana de "Qué incluye".
- `src/data/problemas.js`: la sección "¿Qué te está pasando?".

Están escritos a partir de lo que ofrecen; ajústenlos a lo que realmente incluye cada servicio.

## Opcional · Estadísticas de visitas

En **Vercel → Analytics → Enable**, después agregá la variable `PUBLIC_VERCEL_ANALYTICS` = `1` y hacé Redeploy.
