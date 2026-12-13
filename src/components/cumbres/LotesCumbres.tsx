import { Check, FileImage, Info } from 'lucide-react'
import {
  AHORRO_TOTAL,
  AREA_TOTAL,
  LOTES,
  TOTAL_LOTES,
  VALOR_DESCUENTO_TOTAL,
  VALOR_LISTA_TOTAL,
} from '~/data/cumbres'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { Button } from '~/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '~/components/ui/dialog'
import { DatoArchivo, EncabezadoSeccion } from '~/components/cumbres/comunes'

export function LotesCumbres() {
  return (
    <section id="lotes" className="scroll-mt-24 bg-cumbres-papel py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            antetitulo="Lotes y precios históricos"
            titulo={
              <>
                Los {TOTAL_LOTES} lotes,
                <br className="hidden sm:block" /> uno por uno
              </>
            }
            texto="La lista oficial del proyecto, con la superficie exacta de cada lote y su precio de lista y con descuento. Hoy todos figuran como vendidos."
          />

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="contorno" size="lg" className="w-full shrink-0 sm:w-auto">
                <FileImage className="size-4 text-verde" />
                Ver lista original
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogTitle>Lista de precios histórica</DialogTitle>
              <DialogDescription>
                Documento original de Cumbres Residencial con los 31 lotes y sus precios.
              </DialogDescription>
              <div className="mt-4 max-h-[75vh] overflow-y-auto rounded-xl border border-cumbres-linea bg-cumbres-papel p-2">
                <img
                  src="/img/cumbres/lista-precios.jpg"
                  alt="Lista de precios histórica de Cumbres Residencial con los 31 lotes"
                  width={406}
                  height={1280}
                  className="mx-auto h-auto w-full max-w-md rounded-lg"
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-cumbres-linea bg-white p-5">
            <DatoArchivo valor={String(TOTAL_LOTES)} etiqueta="lotes en total" />
          </div>
          <div className="rounded-2xl border border-cumbres-linea bg-white p-5">
            <DatoArchivo valor={formatoM2(AREA_TOTAL)} etiqueta="m² de superficie" />
          </div>
          <div className="rounded-2xl border border-cumbres-linea bg-white p-5">
            <DatoArchivo
              valor={formatoMoneda(VALOR_DESCUENTO_TOTAL)}
              etiqueta="suma con descuento"
            />
          </div>
          <div className="rounded-2xl border border-cumbres-linea bg-white p-5">
            <DatoArchivo valor={formatoMoneda(AHORRO_TOTAL)} etiqueta="diferencia vs. lista" />
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-cumbres-linea bg-white shadow-[0_20px_60px_-45px_rgba(14,42,49,0.45)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cumbres-linea px-5 py-4">
            <p className="font-display text-sm font-bold text-cumbres-tinta">
              Lista de precios · 31 lotes
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-verde/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-verde">
              <Check className="size-3" strokeWidth={3} />
              100 % vendido
            </span>
          </div>

          <div className="cumbres-scroll overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Superficie y precios históricos de los 31 lotes de Cumbres Residencial
              </caption>
              <thead className="sticky top-0 z-10 bg-cumbres-tinta text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] sm:px-5">
                    Lote
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-right text-[10px] font-bold uppercase tracking-[0.12em]">
                    Superficie
                  </th>
                  <th
                    scope="col"
                    className="hidden px-3 py-3.5 text-right text-[10px] font-bold uppercase tracking-[0.12em] md:table-cell"
                  >
                    Precio lista
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-right text-[10px] font-bold uppercase tracking-[0.12em]">
                    Con descuento
                  </th>
                  <th
                    scope="col"
                    className="hidden px-4 py-3.5 text-right text-[10px] font-bold uppercase tracking-[0.12em] sm:table-cell sm:px-5"
                  >
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cumbres-linea/80">
                {LOTES.map((lote, indice) => (
                  <tr
                    key={lote.numero}
                    className={`cumbres-fila transition-colors duration-200 ${
                      indice % 2 === 1 ? 'bg-cumbres-papel/45' : 'bg-white'
                    }`}
                  >
                    <th scope="row" className="px-4 py-3 font-normal sm:px-5">
                      <span className="inline-flex items-center gap-2.5">
                        <span className="flex size-7 items-center justify-center rounded-full bg-cumbres-teal-suave font-display text-[11px] font-bold text-verde">
                          {lote.numero}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-sm font-semibold text-cumbres-tinta">
                            <span className="hidden sm:inline">Lote </span>
                            {String(lote.numero).padStart(2, '0')}
                          </span>
                          <span className="mt-0.5 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.08em] text-verde sm:hidden">
                            <Check className="size-2.5" strokeWidth={3} />
                            Vendido
                          </span>
                        </span>
                      </span>
                    </th>
                    <td className="whitespace-nowrap px-3 py-3 text-right tabular-nums text-cumbres-tinta-suave">
                      {formatoM2(lote.area)} m²
                    </td>
                    <td className="hidden whitespace-nowrap px-3 py-3 text-right tabular-nums text-cumbres-tinta-suave/60 line-through decoration-cumbres-tinta-suave/25 md:table-cell">
                      {formatoMoneda(lote.precioLista)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-right font-semibold tabular-nums text-cumbres-tinta">
                      {formatoMoneda(lote.precioDescuento)}
                    </td>
                    <td className="hidden px-4 py-3 text-right sm:table-cell sm:px-5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-verde/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-verde">
                        <Check className="size-2.5" strokeWidth={3} />
                        Vendido
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-oro/25 bg-cumbres-violeta-suave/60 p-5 sm:flex-row sm:items-start">
          <Info className="mt-0.5 size-5 shrink-0 text-oro" />
          <div>
            <p className="text-sm font-semibold text-cumbres-tinta">
              Lista histórica, no disponibilidad actual
            </p>
            <p className="mt-1 text-sm leading-relaxed text-cumbres-tinta-suave/80">
              Los 31 lotes de Cumbres Residencial están vendidos. La suma de la lista es{' '}
              {formatoMoneda(VALOR_LISTA_TOTAL)} y con descuento {formatoMoneda(VALOR_DESCUENTO_TOTAL)}.
              Si buscas un lote para tu próxima etapa, escríbenos y te contamos cuándo abre el
              próximo proyecto.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
