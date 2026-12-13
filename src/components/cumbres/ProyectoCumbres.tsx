import { ArrowRight, Footprints, Mountain, Trees } from 'lucide-react'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PROMEDIO,
  AREA_TOTAL,
  TOTAL_LOTES,
} from '~/data/cumbres'
import { getProyectoActivo } from '~/data/proyecto-activo'
import { formatoM2 } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { DatoArchivo, EncabezadoSeccion, ListaChecks } from '~/components/cumbres/comunes'

const AMENIDADES = [
  {
    icono: Trees,
    titulo: 'Área verde con juegos infantiles',
    texto:
      'Un espacio común para las familias, con juegos infantiles dentro de la urbanización.',
  },
  {
    icono: Footprints,
    titulo: 'Camineras',
    texto:
      'Caminerías internas que recorren el proyecto y conectan los lotes con los accesos.',
  },
  {
    icono: Mountain,
    titulo: 'Entorno natural de montaña',
    texto:
      'El paisaje andino de Laigua: aire puro, vegetación y vista a las montañas de Cotopaxi.',
  },
]

export function ProyectoCumbres() {
  const proyecto = getProyectoActivo()

  return (
    <section id="proyecto" className="relative scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal>
            <EncabezadoSeccion
              antetitulo="El proyecto"
              titulo={
                <>
                  Un proyecto que
                  <br className="hidden sm:block" /> ya es realidad
                </>
              }
              texto={proyecto.descripcion}
            />

            <div className="mt-7">
              <ListaChecks
                items={[
                  `${TOTAL_LOTES} lotes en una sola urbanización`,
                  `Superficies de ${formatoM2(AREA_MINIMA)} a ${formatoM2(AREA_MAXIMA)} m²`,
                  'Áreas verdes con juegos infantiles y camineras',
                  'Entorno natural de montaña en Laigua, Latacunga',
                ]}
              />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="teal" size="lg" className="group">
                <a href="#masterplan">
                  Ver el masterplan
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button asChild variant="contorno" size="lg">
                <a href="#galeria">Explorar la galería</a>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-5 border-t border-cumbres-linea pt-7 sm:grid-cols-4 lg:grid-cols-2">
              <DatoArchivo valor={String(TOTAL_LOTES)} etiqueta="lotes entregados" />
              <DatoArchivo valor={`${formatoM2(AREA_TOTAL)} m²`} etiqueta="superficie total" />
              <DatoArchivo
                valor={`${formatoM2(AREA_PROMEDIO)} m²`}
                etiqueta="superficie promedio"
              />
              <DatoArchivo valor="100 %" etiqueta="vendido" />
            </div>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
              <figure className="relative col-span-1 h-[240px] overflow-hidden rounded-[1.75rem] bg-cumbres-tinta sm:col-span-3 sm:h-[420px]">
                <img
                  src="/img/cumbres/render-aereo.jpg"
                  alt="Render aéreo de la urbanización Cumbres Residencial terminada"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-cumbres-teal-oscuro/85 via-transparent to-transparent"
                />
                <figcaption className="absolute inset-x-4 bottom-4">
                  <p className="font-display text-base font-bold leading-tight text-white sm:text-lg">
                    La urbanización entregada
                  </p>
                  <p className="mt-1 text-[11px] text-white/70">
                    Vías, áreas verdes y lotes consolidados
                  </p>
                </figcaption>
              </figure>

              <figure className="relative col-span-1 h-[200px] overflow-hidden rounded-[1.75rem] bg-cumbres-tinta sm:col-span-2 sm:h-[420px]">
                <img
                  src="/img/cumbres/topografia.jpg"
                  alt="Equipo técnico realizando el levantamiento topográfico de Cumbres Residencial"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-cumbres-teal-oscuro/85 via-transparent to-transparent"
                />
                <figcaption className="absolute inset-x-4 bottom-4">
                  <p className="font-display text-sm font-bold leading-tight text-white sm:text-base">
                    Topografía y replanteo
                  </p>
                  <p className="mt-1 text-[11px] text-white/70">Archivo del proyecto</p>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {AMENIDADES.map((amenidad, indice) => (
            <Reveal key={amenidad.titulo} delay={indice * 0.08}>
              <div className="group h-full rounded-3xl border border-cumbres-linea bg-cumbres-papel/60 p-6 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-verde/35 hover:bg-white hover:shadow-xl hover:shadow-cumbres-tinta/5">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-verde/10 text-verde transition-colors duration-500 group-hover:bg-verde group-hover:text-white">
                  <amenidad.icono className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-cumbres-tinta">
                  {amenidad.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cumbres-tinta-suave/80">
                  {amenidad.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
