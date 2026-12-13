import {
  Car,
  Compass,
  MapPin,
  Mountain,
  Navigation,
  ShoppingBasket,
  Trees,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { getProyectoActivo } from '~/data/proyecto-activo'
import { sitio } from '~/data/site'
import { MapaGoogle } from '~/components/MapaGoogle'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { EncabezadoSeccion } from '~/components/cumbres/comunes'

const ICONOS: Record<string, LucideIcon> = {
  mercado: ShoppingBasket,
  escuela: Compass,
  via: Car,
  servicios: Compass,
  parque: Trees,
  vista: Mountain,
}

const FILAS = [
  { etiqueta: 'Sector', valor: 'Laigua' },
  { etiqueta: 'Ciudad', valor: 'Latacunga' },
  { etiqueta: 'Provincia', valor: 'Cotopaxi' },
  { etiqueta: 'País', valor: 'Ecuador' },
]

export function UbicacionCumbres() {
  const proyecto = getProyectoActivo()
  const consulta = encodeURIComponent(sitio.mapaQuery)
  const mapaDirecciones = `https://www.google.com/maps/dir/?api=1&destination=${consulta}`
  const mapaAbierto = `https://www.google.com/maps/search/?api=1&query=${consulta}`

  return (
    <section id="ubicacion" className="scroll-mt-24 bg-cumbres-papel py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          antetitulo="Ubicación"
          titulo="Laigua, Latacunga, Cotopaxi"
          texto="Cumbres Residencial se construyó en el sector Laigua, en Latacunga, provincia de Cotopaxi, Ecuador."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[1.75rem] border border-cumbres-linea bg-white p-2 shadow-[0_24px_70px_-50px_rgba(14,42,49,0.5)]">
              <MapaGoogle
                consulta={sitio.mapaQuery}
                titulo={`Mapa de ${sitio.nombre} en Laigua, Latacunga`}
                className="h-[360px] w-full rounded-[1.35rem] sm:h-[440px]"
                zoomInicial={13}
              />
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="violeta" className="group">
                <a href={mapaDirecciones} target="_blank" rel="noopener noreferrer">
                  <Navigation className="size-4" />
                  Cómo llegar
                </a>
              </Button>
              <Button asChild variant="contorno">
                <a href={mapaAbierto} target="_blank" rel="noopener noreferrer">
                  <MapPin className="size-4 text-verde" />
                  Abrir en Google Maps
                </a>
              </Button>
            </div>
            <p className="mt-2 text-xs text-cumbres-tinta-suave/55">
              Mapa interactivo · en móvil toca el mapa para activar el arrastre. Requiere conexión a
              internet.
            </p>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-cumbres-linea bg-white p-6 sm:p-8">
              <div>
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-verde/10 text-verde">
                  <MapPin className="size-6" />
                </span>
                <p className="mt-5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-verde">
                  Dirección del proyecto
                </p>
                <p className="mt-2 font-display text-2xl font-extrabold leading-tight text-cumbres-tinta">
                  Laigua
                  <span className="block text-verde">Latacunga · Cotopaxi</span>
                </p>
                <p className="mt-2 text-sm text-cumbres-tinta-suave/75">
                  Ecuador · Sector Laigua, en la ciudad de Latacunga.
                </p>
              </div>

              <dl className="mt-7 divide-y divide-cumbres-linea/80 border-y border-cumbres-linea/80">
                {FILAS.map((fila) => (
                  <div key={fila.etiqueta} className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-cumbres-tinta-suave/55">
                      {fila.etiqueta}
                    </dt>
                    <dd className="text-sm font-semibold text-cumbres-tinta">{fila.valor}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-cumbres-tinta-suave/60">
                El proyecto está entregado. Si buscas referencias para visitar la zona o conocer el
                próximo lanzamiento, escríbenos y coordinamos la información.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(proyecto.puntos ?? []).map((punto, indice) => {
            const Icono = ICONOS[punto.icono ?? ''] ?? MapPin
            return (
              <Reveal key={punto.titulo} delay={indice * 0.06}>
                <div className="h-full rounded-2xl border border-cumbres-linea bg-white p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-verde/10 text-verde">
                      <Icono className="size-4.5" />
                    </span>
                    {punto.minutos ? (
                      <span className="rounded-full bg-cumbres-papel px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-cumbres-tinta-suave/60">
                        {punto.minutos}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-cumbres-tinta">
                    {punto.titulo}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-cumbres-tinta-suave/70">
                    {punto.texto}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
