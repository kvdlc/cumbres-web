import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { assets } from '~/data/assets'
import { getProyectoActivo } from '~/data/proyecto-activo'
import { mensajeInfo, sitio, urlWhatsapp } from '~/data/site'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

const ENLACES = [
  { href: '#proyecto', label: 'El proyecto' },
  { href: '#masterplan', label: 'Masterplan' },
  { href: '#lotes', label: 'Lotes y precios' },
  { href: '#galeria', label: 'Galería' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contacto' },
]

export function FooterCumbres() {
  const proyecto = getProyectoActivo()
  const anio = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-cumbres-tinta text-white/70">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-verde via-oro to-verde"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_85%_0%,rgba(51,160,184,0.16),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.7fr_1fr]">
          <div>
            <img
              src={assets.logos.blanco}
              alt={`Logo de ${sitio.nombre}`}
              width={220}
              height={153}
              className="h-24 w-auto max-w-[210px] object-contain object-left"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {proyecto.descripcion}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-verde" />
              Proyecto entregado · 100 % vendido
            </p>
          </div>

          <nav aria-label="Enlaces del proyecto">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-oro-claro">
              El proyecto
            </p>
            <ul className="mt-4 space-y-2.5">
              {ENLACES.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    className="text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {enlace.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/politica-de-privacidad"
                  className="text-sm text-white/60 transition-colors duration-300 hover:text-white"
                >
                  Política de privacidad
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-oro-claro">
              Contacto
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <p className="flex items-start gap-3 text-white/60">
                <MapPin className="mt-0.5 size-4 shrink-0 text-verde" />
                {proyecto.ubicacion}
              </p>
              <a
                href={`tel:+${sitio.telefonoLlamadas}`}
                className="flex items-start gap-3 text-white/60 transition-colors hover:text-white"
              >
                <Phone className="mt-0.5 size-4 shrink-0 text-verde" />
                {sitio.telefonoMostrar}
              </a>
              {sitio.email ? (
                <a
                  href={`mailto:${sitio.email}`}
                  className="flex items-start gap-3 text-white/60 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-verde" />
                  {sitio.email}
                </a>
              ) : null}
              <a
                href={sitio.web}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/60 transition-colors hover:text-white"
              >
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-verde" />
                {sitio.web.replace(/^https?:\/\//, '')}
              </a>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/40">
                Asesor Comercial
              </p>
              <p className="mt-1 font-display text-base font-bold text-white">{sitio.asesora}</p>
              <a
                href={urlWhatsapp(mensajeInfo())}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-wa px-4 py-2.5 text-sm font-bold text-white transition-colors duration-300 hover:bg-wa/90"
              >
                <WhatsAppIcon className="size-4" />
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-[11px] text-white/35 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {anio} {sitio.nombre}. Todos los derechos reservados.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-2">
            <span>Laigua · Latacunga · Cotopaxi · Ecuador</span>
            <span aria-hidden="true">·</span>
            <a
              href={sitio.web}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white/70"
            >
              cumbres.blis-corp.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
