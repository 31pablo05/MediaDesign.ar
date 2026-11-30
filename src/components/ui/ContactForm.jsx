import { useState } from 'react';
import { waLink } from '../../data/site.js';

// Si en Vercel cargás PUBLIC_CONTACT_FORM_URL (ej: Formspree), el form envía ahí.
// Si no, arma el mensaje y abre WhatsApp. Nunca queda "roto".
const FORM_ENDPOINT = import.meta.env.PUBLIC_CONTACT_FORM_URL;

const SERVICIOS = [
  'Redes sociales',
  'Contenido (fotos, video, reels)',
  'Branding y diseño gráfico',
  'Web / landing / tienda online',
  'Plan Starter',
  'Todavía no sé, quiero asesoramiento',
];

const inicial = { nombre: '', email: '', servicio: SERVICIOS[0], mensaje: '' };

const fieldClass =
  'w-full rounded-xl border-2 border-ink/15 bg-paper px-4 py-3.5 text-base text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-navy';

export default function ContactForm() {
  const [form, setForm] = useState(inicial);
  const [errors, setErrors] = useState({});
  const [estado, setEstado] = useState('idle'); // idle | sending | sent | error

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = 'Contanos tu nombre.';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Revisá el email.';
    }
    if (!form.mensaje.trim()) e.mensaje = 'Escribinos qué necesitás.';
    return e;
  };

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(({ [field]: _, ...rest }) => rest);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    if (!FORM_ENDPOINT) {
      const texto =
        `Hola Media Design! Soy ${form.nombre}.\n` +
        `Me interesa: ${form.servicio}.\n\n${form.mensaje}` +
        (form.email ? `\n\nMi email: ${form.email}` : '');
      window.open(waLink(texto), '_blank', 'noopener');
      setEstado('sent');
      setForm(inicial);
      return;
    }

    setEstado('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.nombre,
          email: form.email,
          service: form.servicio,
          message: form.mensaje,
          _subject: `Nuevo contacto — ${form.servicio}`,
        }),
      });
      if (!res.ok) throw new Error();
      setEstado('sent');
      setForm(inicial);
    } catch {
      setEstado('error');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-3xl bg-white p-6 shadow-[0_30px_60px_-40px_rgba(11,11,15,.45)] md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-bold">
          Nombre
          <input
            type="text"
            name="nombre"
            autoComplete="name"
            placeholder="Tu nombre"
            value={form.nombre}
            onChange={(e) => handleChange('nombre', e.target.value)}
            aria-invalid={Boolean(errors.nombre)}
            className={fieldClass}
          />
          {errors.nombre && <span className="text-[13px] font-semibold text-[#b0007a]">{errors.nombre}</span>}
        </label>

        <label className="flex flex-col gap-2 text-sm font-bold">
          <span>
            Email <span className="font-medium text-muted">(opcional)</span>
          </span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="tu@email.com"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={fieldClass}
          />
          {errors.email && <span className="text-[13px] font-semibold text-[#b0007a]">{errors.email}</span>}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm font-bold">
        ¿Qué necesitás?
        <select
          name="servicio"
          value={form.servicio}
          onChange={(e) => handleChange('servicio', e.target.value)}
          className={fieldClass}
        >
          {SERVICIOS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm font-bold">
        Mensaje
        <textarea
          name="mensaje"
          rows={4}
          placeholder="Contanos sobre tu negocio y tu idea…"
          value={form.mensaje}
          onChange={(e) => handleChange('mensaje', e.target.value)}
          aria-invalid={Boolean(errors.mensaje)}
          className={`${fieldClass} resize-y`}
        />
        {errors.mensaje && <span className="text-[13px] font-semibold text-[#b0007a]">{errors.mensaje}</span>}
      </label>

      <button
        type="submit"
        disabled={estado === 'sending'}
        className="rounded-full bg-ink px-6 py-4 text-base font-bold text-paper transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {estado === 'sending' ? 'Enviando…' : FORM_ENDPOINT ? 'Enviar mensaje' : 'Enviar por WhatsApp'}
      </button>

      <p aria-live="polite" className="text-center text-sm font-semibold empty:hidden">
        {estado === 'sent' && '¡Listo! Te respondemos en menos de 24 horas.'}
        {estado === 'error' && 'No se pudo enviar. Escribinos por WhatsApp o Instagram.'}
      </p>
    </form>
  );
}
