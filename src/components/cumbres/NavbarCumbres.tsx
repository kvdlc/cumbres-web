import { useEffect, useState } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { ChevronRight, Menu, Phone, X } from 'lucide-react'
import { mensajeInfo, sitio, urlWhatsapp } from '~/data/site'
import { assets } from '~/data/assets'
import { cn } from '~/lib/utils'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

const ENLACES = [
  { href: '#proyecto', label: 'El proyecto', numero: '01' },
  { href: '#masterplan', label: 'Masterplan', numero: '02' },
  { href: '#lotes', label: 'Lotes y precios', numero: '03' },
  { href: '#galeria', label: 'Galería', numero: '04' },
  { href: '#ubicacion', label: 'Ubicación', numero: '05' },
  { href: '#contacto', label: 'Contacto', numero: '06' },
]

/**
 * Navegación de Cumbres Residencial.
 *
 * A diferencia de la plantilla de Montebello (navbar transparente sobre un
 * hero oscuro), el hero de Cumbres es claro: la barra se mantiene blanca con
 * blur y texto tinta para conservar contraste en todo el scroll.
 */
export function NavbarCumbres() {
  const [abierto, setAbierto] = useState(false)
  const [conFondo, setConFondo] = useState(false)
  const [progreso, setProgreso] = useState(0)
  const [activo, setActivo] = useState('')
  const enInicio = useRouterState({ select: (estado) => estado.location.pathname === '/' })
  const prefijo = enInicio ? '' : '/'

  useEffect(() => {
    const alScrollear = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setConFondo(window.scrollY > 24)
      setProgreso(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    alScrollear()
    window.addEventListener('scroll', alScrollear, { passive: true })
    return () => window.removeEventListener('scroll', alScrollear)
  }, [])

  useEffect(() => {
    if (!enInicio) return
    const secciones = ENLACES.map((enlace) => document.querySelector(enlace.href)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) setActivo(`#${entrada.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    secciones.forEach((seccion) => observador.observe(seccion))
    return () => observador.disconnect()
  }, [enInicio])

  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [abierto])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        abierto
          ? 'border-b border-cumbres-linea/80 bg-cumbres-papel shadow-[0_10px_30px_-24px_rgba(14,42,49,0.55)]'
          : conFondo
            ? 'border-b border-cumbres-linea/80 bg-cumbres-papel/90 shadow-[0_10px_30px_-24px_rgba(14,42,49,0.55)] backdrop-blur-xl'
            : 'border-b border-transparent bg-cumbres-papel/60 backdrop-blur-md',
      )}
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-verde/10">
        <div
          className="h-full bg-gradient-to-r from-verde to-oro transition-[width] duration-150 ease-out"
          style={{ width: `${progreso}%` }}
        />
      </div>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href={`${prefijo}#inicio`}
          className="group flex min-w-0 items-center gap-2.5"
          onClick={() => setAbierto(false)}
          aria-label={`${sitio.nombre} — inicio`}
        >
          <img
            src={assets.logoHero}
            alt=""
            width={48}
            height={48}
            className="size-11 shrink-0 object-contain transition-transform duration-500 ease-out group-hover:scale-105 sm:size-12"
          />
          <span className="min-w-0">
            <span className="block truncate font-display text-[17px] font-extrabold leading-none tracking-tight text-cumbres-tinta sm:text-lg">
              Cumbres <span className="text-verde">Residencial</span>
            </span>
            <span className="mt-1 block truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-cumbres-tinta-suave/70">
              Laigua · Latacunga
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Secciones del proyecto">
          {ENLACES.filter((enlace) => enlace.href !== '#contacto').map((enlace) => {
            const esActivo = activo === enlace.href
            return (
              <a
                key={enlace.href}
                href={`${prefijo}${enlace.href}`}
                className={cn(
                  'relative rounded-full px-3 py-2 text-[13px] font-semibold transition-colors duration-200',
                  esActivo
                    ? 'text-verde'
                    : 'text-cumbres-tinta/75 hover:bg-white/70 hover:text-cumbres-tinta',
                )}
              >
                {enlace.label}
                {esActivo ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-verde"
                  />
                ) : null}
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={urlWhatsapp(mensajeInfo())}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-oro px-4 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-oro/20 transition-all duration-300 hover:bg-[#6a48a4] hover:shadow-oro/30 sm:inline-flex"
          >
            <WhatsAppIcon className="size-4" />
            Hablemos
          </a>

          <button
            type="button"
            onClick={() => setAbierto((valor) => !valor)}
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={abierto}
            className="inline-flex size-10 items-center justify-center rounded-full border border-cumbres-linea bg-white/70 text-cumbres-tinta transition-colors duration-200 hover:border-verde/40 hover:text-verde lg:hidden"
          >
            {abierto ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil a pantalla completa */}
      <div
        className={cn(
          'fixed inset-x-0 bottom-0 top-20 z-30 overflow-y-auto bg-cumbres-papel transition-all duration-300 lg:hidden',
          abierto ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <nav className="flex min-h-full flex-col px-6 pb-10 pt-6" aria-label="Menú móvil">
          <div className="flex flex-col">
            {ENLACES.map((enlace, indice) => (
              <a
                key={enlace.href}
                href={`${prefijo}${enlace.href}`}
                onClick={() => setAbierto(false)}
                style={{ transitionDelay: `${indice * 25}ms` }}
                className="flex items-center justify-between border-b border-cumbres-linea py-4"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-display text-[10px] font-bold tracking-[0.18em] text-verde/60">
                    {enlace.numero}
                  </span>
                  <span className="font-display text-2xl font-extrabold tracking-tight text-cumbres-tinta">
                    {enlace.label}
                  </span>
                </span>
                <ChevronRight className="size-5 text-verde/45" />
              </a>
            ))}
          </div>

          <div className="mt-auto space-y-4 pt-10">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-cumbres-tinta-suave/60">
              Proyecto entregado · 100 % vendido
            </p>
            <a
              href={urlWhatsapp(mensajeInfo())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setAbierto(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-oro px-5 py-4 text-sm font-bold text-white shadow-lg shadow-oro/25"
            >
              <WhatsAppIcon className="size-5" />
              Hablar con Kevin Valdez
            </a>
            <a
              href={`tel:+${sitio.telefonoLlamadas}`}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-cumbres-linea bg-white px-5 py-4 text-sm font-bold text-cumbres-tinta"
            >
              <Phone className="size-4 text-verde" />
              {sitio.telefonoMostrar}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
