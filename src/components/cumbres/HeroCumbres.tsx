import { ArrowRight, MapPin, Ruler, Trees } from 'lucide-react'
import { AREA_TOTAL, TOTAL_LOTES } from '~/data/cumbres'
import { assets } from '~/data/assets'
import { getProyectoActivo } from '~/data/proyecto-activo'
import { formatoM2 } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { DatoArchivo, SelloEntregado } from '~/components/cumbres/comunes'

/**
 * Hero de archivo: fondo claro, tipografía grande y una aérea enmarcada.
 * No hay slider ni llamada a la venta: el mensaje central es que el proyecto
 * se entregó completo.
 */
export function HeroCumbres() {
  const proyecto = getProyectoActivo()

  return (
    <section id="inicio" className="relative overflow-hidden bg-cumbres-papel pt-20">
      <div aria-hidden="true" className="cumbres-fondo pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 h-px bg-gradient-to-r from-transparent via-cumbres-linea to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 py-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-14 lg:py-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <img
                src={assets.logoHero}
                alt={`Logo de ${proyecto.nombre}`}
                width={64}
                height={64}
                className="size-14 shrink-0 object-contain sm:size-16"
              />
              <div>
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-verde">
                  Cumbres Residencial
                </p>
                <p className="mt-1 text-sm font-medium text-cumbres-tinta-suave">
                  Laigua · Latacunga · Cotopaxi
                </p>
              </div>
            </div>

            <h1 className="mt-7 font-display text-[clamp(2.9rem,6.2vw,5.2rem)] font-extrabold leading-[0.92] tracking-[-0.03em] text-cumbres-tinta">
              Cumbres
              <span className="block text-verde">Residencial</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-cumbres-tinta-suave sm:text-lg">
              {proyecto.heroSubtitulo}
            </p>

            <div className="mt-6">
              <SelloEntregado />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="violeta" size="lg" className="group">
                <a href="#proyecto">
                  Conoce el proyecto
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button asChild variant="contorno" size="lg">
                <a href="#lotes">
                  <Ruler className="size-4 text-verde" />
                  Ver lotes y precios
                </a>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-cumbres-tinta-suave">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-verde" />
                {proyecto.ubicacion}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Trees className="size-4 text-verde" />
                Áreas verdes y juegos infantiles
              </span>
            </div>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="relative mx-auto w-full max-w-[560px]">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.6rem] bg-gradient-to-br from-verde/20 via-transparent to-oro/15 blur-2xl"
              />

              <div className="relative rounded-[2rem] border border-white/80 bg-white p-2.5 shadow-[0_30px_80px_-40px_rgba(14,42,49,0.55)]">
                <div className="relative overflow-hidden rounded-[1.55rem] bg-cumbres-tinta">
                  <img
                    src="/img/cumbres/aerea-detalle-2.jpg"
                    alt="Vista aérea de los lotes 1 al 17 de Cumbres Residencial en Laigua, Latacunga"
                    width={960}
                    height={709}
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-cumbres-teal-oscuro/80 via-transparent to-cumbres-teal-oscuro/10"
                  />

                  <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/25 bg-cumbres-teal-oscuro/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                      Vista aérea · Laigua
                    </span>
                    <span className="rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-cumbres-tinta shadow-sm">
                      31 lotes
                    </span>
                  </div>

                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-display text-lg font-bold leading-tight text-white sm:text-xl">
                      La urbanización, terminada y habitada
                    </p>
                    <p className="mt-1 text-xs text-white/75">
                      Lotes numerados sobre la aérea del proyecto · de 300 a 632 m²
                    </p>
                  </div>
                </div>
              </div>

              {/* Ficha flotante con el render de la urbanización */}
              <div className="absolute -bottom-7 -right-4 hidden w-44 overflow-hidden rounded-2xl border border-white bg-white p-1.5 shadow-xl shadow-cumbres-tinta/15 sm:block lg:-right-7">
                <img
                  src="/img/cumbres/render-aereo.jpg"
                  alt="Render aéreo de Cumbres Residencial terminada"
                  width={768}
                  height={432}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <p className="px-2 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-cumbres-tinta-suave">
                  Proyecto entregado
                </p>
              </div>

              <span className="absolute -right-3 -top-3 hidden rounded-full bg-oro px-4 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-oro/30 sm:inline-flex">
                100 % vendido
              </span>
            </div>
          </Reveal>
        </div>

        {/* Franja de cifras del proyecto */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-cumbres-linea py-7 sm:grid-cols-4 sm:gap-x-8">
          <DatoArchivo valor={String(TOTAL_LOTES)} etiqueta="lotes entregados" />
          <DatoArchivo valor={`${formatoM2(AREA_TOTAL)} m²`} etiqueta="superficie total" />
          <DatoArchivo valor="300 – 632 m²" etiqueta="rango de superficies" />
          <DatoArchivo valor="100 %" etiqueta="vendido" />
        </div>
      </div>

    </section>
  )
}
