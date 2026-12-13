import { ArrowUpRight, Globe2, Mail, MapPin, Phone } from 'lucide-react'
import { getProyectoActivo } from '~/data/proyecto-activo'
import { mensajeInfo, sitio, urlWhatsapp } from '~/data/site'
import { Button } from '~/components/ui/button'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'
import { FormularioProximo } from '~/components/cumbres/FormularioProximo'
import { SelloEntregado } from '~/components/cumbres/comunes'

export function ContactoCumbres() {
  const proyecto = getProyectoActivo()

  return (
    <section
      id="contacto"
      className="relative scroll-mt-24 overflow-hidden bg-cumbres-teal-oscuro py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_10%_0%,rgba(51,160,184,0.28),transparent_65%),radial-gradient(700px_420px_at_95%_100%,rgba(124,88,183,0.28),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 size-72 -translate-y-1/2 rounded-full border border-white/5"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div>
            <SelloEntregado tono="oscuro" />
            <h2 className="mt-5 max-w-xl font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-white">
              ¿Quieres tu lote en nuestro próximo proyecto?
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
              Cumbres Residencial se vendió completo. Déjanos tus datos y te avisamos cuando abra la
              siguiente etapa, con ubicación, superficies y precios confirmados.
            </p>

            <div className="mt-8 rounded-[1.75rem] border border-white/15 bg-white/[0.06] p-6 backdrop-blur">
              <div className="flex items-center gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-verde to-oro font-display text-lg font-extrabold text-white shadow-lg shadow-black/20">
                  KV
                </span>
                <div>
                  <p className="font-display text-lg font-bold text-white">{sitio.asesora}</p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-oro-claro">
                    {sitio.cargoAsesora}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={urlWhatsapp(mensajeInfo())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:border-verde/50 hover:bg-white/[0.09]"
                >
                  <span className="flex items-center gap-3">
                    <WhatsAppIcon className="size-4 text-wa" />
                    <span>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">
                        WhatsApp
                      </span>
                      <span className="font-semibold text-white">{sitio.telefonoMostrar}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-white/40" />
                </a>

                <a
                  href={`tel:+${sitio.telefonoLlamadas}`}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:border-verde/50 hover:bg-white/[0.09]"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="size-4 text-verde" />
                    <span>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Teléfono
                      </span>
                      <span className="font-semibold text-white">{sitio.telefonoMostrar}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-white/40" />
                </a>

                {sitio.email ? (
                  <a
                    href={`mailto:${sitio.email}`}
                    className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:border-verde/50 hover:bg-white/[0.09]"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="size-4 text-verde" />
                      <span>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">
                          Correo
                        </span>
                        <span className="font-semibold text-white">{sitio.email}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-white/40" />
                  </a>
                ) : null}

                <a
                  href={sitio.web}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:border-verde/50 hover:bg-white/[0.09]"
                >
                  <span className="flex items-center gap-3">
                    <Globe2 className="size-4 text-verde" />
                    <span>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Web
                      </span>
                      <span className="font-semibold text-white">
                        {sitio.web.replace(/^https?:\/\//, '')}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-white/40" />
                </a>
              </div>

              <Button asChild variant="wa" className="mt-5 w-full">
                <a
                  href={urlWhatsapp(mensajeInfo())}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-4" />
                  Hablar por WhatsApp
                </a>
              </Button>
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-white/45">
              <MapPin className="mt-0.5 size-4 shrink-0 text-verde" />
              {proyecto.ubicacion}. Proyecto entregado y 100 % vendido.
            </p>
          </div>

          <FormularioProximo />
        </div>
      </div>
    </section>
  )
}
