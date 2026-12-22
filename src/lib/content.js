// ─────────────────────────────────────────────
// Todo el contenido que viene del panel (Sanity), con respaldo local.
// ─────────────────────────────────────────────
import { sanityQuery, IMG } from './sanity.js';
import { proyectosRespaldo, clientesRespaldo } from '../data/respaldo.js';
import { opinionesRespaldo } from '../data/opiniones.js';
import { STARTER, NAV } from '../data/site.js';

const CLIENTE = `{ nombre, rubro, web, instagram, "logo": logo${IMG} }`;

export async function getProyectos() {
  const data = await sanityQuery(`*[_type == "proyecto" && defined(cliente)]
    | order(coalesce(orden, 9999) asc, fecha desc) {
      _id, titulo, tipo, servicios, destacado, descripcion, url, fecha,
      "cliente": cliente->${CLIENTE},
      "desktop": capturaDesktop${IMG},
      "mobile": capturaMobile${IMG},
      "video": video.asset->url,
      "poster": poster${IMG},
      "imagenes": imagenes[]${IMG}
    }`);
  return data && data.length ? data : proyectosRespaldo;
}

export async function getDestacados(max = 6) {
  const todos = await getProyectos();
  const destacados = todos.filter((p) => p.destacado);
  return (destacados.length ? destacados : todos).slice(0, max);
}

export async function getClientes() {
  const data = await sanityQuery(`*[_type == "cliente" && enFranja != false]
    | order(coalesce(orden, 9999) asc, nombre asc) ${CLIENTE}`);
  return data && data.length ? data : clientesRespaldo;
}

export async function getTestimonios() {
  const data = await sanityQuery(`*[_type == "testimonio"] | order(coalesce(orden, 9999) asc, _createdAt desc) {
    texto, nombre, cargo, origen, estrellas, link, "foto": foto${IMG}, "cliente": cliente->nombre
  }`);
  return data && data.length ? data : opinionesRespaldo;
}

export async function getPreguntas() {
  const data = await sanityQuery(`*[_type == "pregunta"] | order(coalesce(orden, 9999) asc) { pregunta, respuesta }`);
  return data ?? [];
}

export async function getAjustes() {
  const data = await sanityQuery(`*[_id == "ajustes"][0] { starterPrecio, starterLink }`);
  return {
    precio: data?.starterPrecio || STARTER.precio,
    mpLink: data?.starterLink || STARTER.mpLink,
  };
}

export async function getPosts() {
  const data = await sanityQuery(`*[_type == "post" && defined(slug.current)] | order(fecha desc) {
    titulo, "slug": slug.current, fecha, resumen, "portada": portada${IMG}
  }`);
  return data ?? [];
}

export async function getPost(slug) {
  return sanityQuery(
    `*[_type == "post" && slug.current == $slug][0] {
      titulo, "slug": slug.current, fecha, resumen, "portada": portada${IMG},
      cuerpo[]{ ..., _type == "image" => { "url": asset->url, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height, alt, epigrafe } }
    }`,
    { slug }
  );
}

// El blog aparece en el menú recién cuando hay 3 notas o más
export const MIN_NOTAS_BLOG = 3;

export async function getNav() {
  const posts = await getPosts();
  return posts.length >= MIN_NOTAS_BLOG ? [...NAV, { name: 'Blog', href: '/blog' }] : NAV;
}

export const formatFecha = (iso) =>
  iso
    ? new Date(`${iso}T12:00:00`).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';
