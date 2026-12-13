import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { Minus, Plus } from 'lucide-react'
import { getProyectoActivo } from '~/data/proyecto-activo'
import { mensajeInfo, urlWhatsapp } from '~/data/site'
import { Reveal } from '~/components/ui/reveal'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'
import { EncabezadoSeccion } from '~/components/cumbres/comunes'

export function FaqCumbres() {
  const preguntas = getProyectoActivo().faq ?? []

  return (
    <section id="faq" className="scroll-mt-24 bg-cumbres-papel py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <EncabezadoSeccion
              antetitulo="Preguntas frecuentes"
              titulo="Lo que suele preguntarse"
              texto="El estado del proyecto, los lotes, las superficies y cómo contactar al equipo comercial."
            />

            <div className="mt-8 rounded-3xl border border-cumbres-linea bg-white p-5">
              <p className="font-display text-sm font-bold text-cumbres-tinta">
                ¿No encuentras tu respuesta?
              </p>
              <p className="mt-1 text-sm leading-relaxed text-cumbres-tinta-suave/70">
                Escríbele directamente a Kevin Valdez y te responde el equipo comercial.
              </p>
              <a
                href={urlWhatsapp(mensajeInfo())}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-oro px-4 py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#6a48a4]"
              >
                <WhatsAppIcon className="size-4" />
                Escribir por WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <AccordionPrimitive.Root type="single" collapsible className="border-t border-cumbres-linea">
              {preguntas.map((pregunta, indice) => (
                <AccordionPrimitive.Item
                  key={pregunta.q}
                  value={`faq-${indice}`}
                  className="group border-b border-cumbres-linea"
                >
                  <AccordionPrimitive.Header className="flex">
                    <AccordionPrimitive.Trigger className="flex w-full items-start justify-between gap-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-verde">
                      <span className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-display text-[11px] font-bold tracking-[0.12em] text-verde/50"
                        >
                          {String(indice + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-base font-semibold leading-snug text-cumbres-tinta transition-colors duration-300 group-data-[state=open]:text-verde sm:text-lg">
                          {pregunta.q}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-cumbres-linea bg-white text-verde transition-colors duration-300 group-hover:border-verde/40 group-data-[state=open]:border-verde group-data-[state=open]:bg-verde group-data-[state=open]:text-white"
                      >
                        <Plus className="absolute size-4 transition-all duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0" />
                        <Minus className="absolute size-4 rotate-90 opacity-0 transition-all duration-300 group-data-[state=open]:rotate-0 group-data-[state=open]:opacity-100" />
                      </span>
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>

                  <AccordionPrimitive.Content className="ps-collapsible overflow-hidden">
                    <p className="pb-5 pl-8 pr-12 text-sm leading-relaxed text-cumbres-tinta-suave/80">
                      {pregunta.a}
                    </p>
                  </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
              ))}
            </AccordionPrimitive.Root>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
