import { useState } from 'react'
import { ArrowDown, Check, MousePointerClick } from 'lucide-react'
import {
  BANDAS_LOTES,
  MASTERPLAN_ALTO,
  MASTERPLAN_ANCHO,
  buscarLote,
} from '~/data/cumbres'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { EncabezadoSeccion } from '~/components/cumbres/comunes'

/** Lotes que se ofrecen como atajo en el panel lateral. */
const DESTACADOS = [18, 17, 31, 1]

export function MasterplanCumbres() {
  const [seleccionado, setSeleccionado] = useState(18)
  const [resaltado, setResaltado] = useState<number | null>(null)
  const numeroActivo = resaltado ?? seleccionado
  const lote = buscarLote(numeroActivo) ?? buscarLote(18)!

  return (
    <section
      id="masterplan"
      className="relative scroll-mt-24 overflow-hidden bg-cumbres-teal-oscuro py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_420px_at_85%_0%,rgba(51,160,184,0.22),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            tono="oscuro"
            antetitulo="Masterplan"
            titulo="31 lotes, una sola lectura"
            texto="La aérea oficial del proyecto conserva los números de cada lote y su superficie. Pasa el cursor o toca un lote para revisar su ficha histórica."
          />
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-verde" />
              Los 31 lotes vendidos
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
              <MousePointerClick className="size-3.5 text-oro-claro" />
              Lotes interactivos
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <div className="min-w-0">
            <div className="rounded-[2rem] border border-white/15 bg-white/[0.04] p-2 shadow-2xl shadow-black/20">
              <div className="cumbres-scroll overflow-x-auto rounded-[1.5rem]">
                <div className="relative aspect-[1920/709] min-w-[880px] lg:min-w-0">
                  <img
                    src="/img/cumbres/masterplan-aereo.jpg"
                    alt="Masterplan aéreo de Cumbres Residencial con los 31 lotes numerados"
                    width={MASTERPLAN_ANCHO}
                    height={MASTERPLAN_ALTO}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <svg
                    viewBox={`0 0 ${MASTERPLAN_ANCHO} ${MASTERPLAN_ALTO}`}
                    className="absolute inset-0 h-full w-full"
                    aria-label="Lotes del masterplan de Cumbres Residencial"
                    role="group"
                  >
                    {BANDAS_LOTES.map((banda) => {
                      const activa = banda.numero === numeroActivo
                      return (
                        <rect
                          key={banda.numero}
                          x={banda.x0}
                          y={205}
                          width={Math.max(1, banda.x1 - banda.x0)}
                          height={250}
                          fill={activa ? '#ffffff' : '#ffffff'}
                          fillOpacity={activa ? 0.2 : 0.001}
                          stroke={activa ? '#ffffff' : 'transparent'}
                          strokeWidth={2}
                          rx={6}
                          tabIndex={0}
                          role="button"
                          aria-label={`Lote ${banda.numero}: ${formatoM2(banda.area)} m², vendido`}
                          className="cursor-pointer outline-none transition-[fill-opacity] duration-200 focus-visible:stroke-oro-claro"
                          onClick={() => setSeleccionado(banda.numero)}
                          onMouseEnter={() => setResaltado(banda.numero)}
                          onMouseLeave={() => setResaltado(null)}
                          onFocus={() => setResaltado(banda.numero)}
                          onBlur={() => setResaltado(null)}
                          onKeyDown={(evento) => {
                            if (evento.key === 'Enter' || evento.key === ' ') {
                              evento.preventDefault()
                              setSeleccionado(banda.numero)
                            }
                          }}
                        />
                      )
                    })}
                  </svg>

                  <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/25 bg-cumbres-teal-oscuro/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                    Aérea oficial · 31 lotes
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/50">
              Los números y las superficies están impresos en la imagen original del proyecto.
              Desliza horizontalmente en el móvil para recorrer la aérea completa.
            </p>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="rounded-[1.75rem] border border-white/15 bg-white/[0.06] p-6 backdrop-blur">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-oro-claro">
                Lote seleccionado
              </p>

              <div className="mt-2 flex items-end justify-between gap-3">
                <p data-testid="lote-seleccionado" className="font-display text-6xl font-extrabold leading-none text-white">
                  {String(lote.numero).padStart(2, '0')}
                </p>
                <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-verde/40 bg-verde/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-verde">
                  <Check className="size-3" strokeWidth={3} />
                  Vendido
                </span>
              </div>

              <p className="mt-3 font-display text-2xl font-bold text-white">
                {formatoM2(lote.area)} <span className="text-base font-semibold text-white/60">m²</span>
              </p>

              <dl className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/55">Precio de lista</dt>
                  <dd className="font-semibold text-white/85 line-through decoration-white/30">
                    {formatoMoneda(lote.precioLista)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/55">Precio con descuento</dt>
                  <dd className="font-display text-lg font-bold text-oro-claro">
                    {formatoMoneda(lote.precioDescuento)}
                  </dd>
                </div>
              </dl>

              <a
                href="#lotes"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-cumbres-tinta transition-colors duration-300 hover:bg-oro hover:text-white"
              >
                Ver en la tabla histórica
                <ArrowDown className="size-4" />
              </a>

              <p className="mt-3 text-center text-[10px] leading-relaxed text-white/40">
                Precios históricos de la lista oficial. El proyecto está 100 % vendido.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {DESTACADOS.map((numero) => {
                const item = buscarLote(numero)
                if (!item) return null
                const activo = numero === numeroActivo
                return (
                  <button
                    key={numero}
                    type="button"
                    onClick={() => setSeleccionado(numero)}
                    className={
                      activo
                        ? 'rounded-2xl border border-verde/60 bg-verde/15 px-4 py-3 text-left'
                        : 'rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-left transition-colors duration-300 hover:border-white/35 hover:bg-white/[0.09]'
                    }
                  >
                    <span className="block font-display text-lg font-bold leading-none text-white">
                      Lote {item.numero}
                    </span>
                    <span className="mt-1.5 block text-[11px] text-white/55">
                      {formatoM2(item.area)} m²
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
