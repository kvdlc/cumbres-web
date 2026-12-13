import { Expand } from 'lucide-react'
import { GALERIA } from '~/data/cumbres'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '~/components/ui/dialog'
import { EncabezadoSeccion } from '~/components/cumbres/comunes'

export function GaleriaCumbres() {
  return (
    <section id="galeria" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <EncabezadoSeccion
            antetitulo="Galería"
            titulo="El archivo del proyecto"
            texto="La aérea, el render de la urbanización, la topografía y las piezas del folder oficial de Cumbres Residencial."
          />
          <p className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-cumbres-tinta-suave/60">
            {GALERIA.length} piezas · archivo oficial
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALERIA.map((foto) => (
            <Dialog key={foto.src}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="group block w-full overflow-hidden rounded-3xl border border-cumbres-linea bg-cumbres-papel text-left shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-verde/35 hover:shadow-2xl hover:shadow-cumbres-tinta/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde focus-visible:ring-offset-2"
                  aria-label={`Ampliar: ${foto.titulo}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-cumbres-papel">
                    <img
                      src={foto.src}
                      alt={foto.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-white/40 bg-cumbres-teal-oscuro/55 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Expand className="size-4" />
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="font-display text-base font-bold leading-tight text-cumbres-tinta">
                      {foto.titulo}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-cumbres-tinta-suave/70">
                      {foto.descripcion}
                    </p>
                  </div>
                </button>
              </DialogTrigger>

              <DialogContent className="max-w-5xl p-4 sm:p-5">
                <DialogTitle className="pr-8 text-cumbres-tinta">{foto.titulo}</DialogTitle>
                <DialogDescription className="pr-8">{foto.descripcion}</DialogDescription>
                <div className="mt-4 overflow-hidden rounded-2xl bg-cumbres-tinta">
                  <img
                    src={foto.src}
                    alt={foto.alt}
                    className="mx-auto max-h-[72vh] w-auto max-w-full object-contain"
                  />
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-cumbres-tinta-suave/55">
          Archivo oficial de Cumbres Residencial. La galería está preparada para incorporar nuevas
          fotos del proyecto a medida que estén disponibles.
        </p>
      </div>
    </section>
  )
}
