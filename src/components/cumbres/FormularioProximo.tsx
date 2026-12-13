import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react'
import { enviarLead } from '~/server/lead'
import { trackLead } from '~/lib/analytics'
import { sitio, urlWhatsapp } from '~/data/site'
import { Button } from '~/components/ui/button'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

type Estado = 'idle' | 'enviando' | 'ok' | 'error'

const CAMPO =
  'h-12 w-full rounded-xl border border-cumbres-linea bg-cumbres-papel/60 pl-10 pr-3.5 text-sm text-cumbres-tinta shadow-sm transition-all duration-200 placeholder:text-cumbres-tinta-suave/35 focus:border-verde focus:bg-white focus:outline-none focus:ring-4 focus:ring-verde/15'

const ETIQUETA =
  'mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-cumbres-tinta-suave/70'

/**
 * Formulario de contacto para el próximo proyecto.
 *
 * No es un formulario de reserva ni pide disponibilidad: solo capta el interés
 * de quien quiere que le avisen cuando abra la siguiente etapa.
 */
export function FormularioProximo() {
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [acepta, setAcepta] = useState(false)
  const [estado, setEstado] = useState<Estado>('idle')
  const [error, setError] = useState('')

  const reiniciar = () => {
    setEstado('idle')
    setError('')
    setNombre('')
    setTelefono('')
    setEmail('')
    setMensaje('')
    setAcepta(false)
  }

  const enviar = async (evento: React.FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    if (estado === 'enviando') return

    if (!acepta) {
      setError('Marca la casilla de autorización para que podamos contactarte.')
      setEstado('error')
      return
    }

    setEstado('enviando')
    setError('')

    const texto = mensaje.trim()

    try {
      const resultado = await enviarLead({
        data: {
          nombre: nombre.trim(),
          telefono: telefono.trim(),
          email: email.trim(),
          presupuesto: 'Próximo proyecto',
          proyecto: sitio.slug,
          mensaje: texto
            ? `Interés: próximo proyecto de Cumbres Residencial. ${texto}`
            : 'Interés: próximo proyecto de Cumbres Residencial.',
        },
      })

      if (resultado.ok) {
        trackLead({ nombre: nombre.trim(), proyecto: sitio.slug })
        setEstado('ok')
        return
      }

      setError(
        resultado.status
          ? `No pudimos registrar tus datos (error ${resultado.status}).`
          : 'No pudimos conectar con el servidor.',
      )
      setEstado('error')
    } catch {
      setError('No pudimos enviar el formulario. Revisa tu conexión e inténtalo de nuevo.')
      setEstado('error')
    }
  }

  const textoWhatsapp = [
    'Hola 👋, quiero información del próximo proyecto de Cumbres Residencial.',
    nombre ? `Soy ${nombre}.` : '',
    telefono ? `Mi teléfono es ${telefono}.` : '',
    mensaje ? `Mensaje: ${mensaje}.` : '',
  ]
    .filter(Boolean)
    .join(' ')

  if (estado === 'ok') {
    return (
      <div className="flex h-full flex-col justify-center rounded-[1.75rem] bg-white p-7 text-center shadow-2xl shadow-black/20 sm:p-9">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-verde/10 text-verde ring-8 ring-verde/5">
          <CheckCircle2 className="size-8" />
        </span>
        <p className="mt-5 font-display text-2xl font-extrabold text-cumbres-tinta">
          Gracias, {nombre.split(' ')[0] || 'gracias'}.
        </p>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-cumbres-tinta-suave/75">
          Guardamos tu interés. Te escribiremos cuando abra la próxima etapa de Cumbres
          Residencial.
        </p>
        <Button asChild variant="wa" className="mx-auto mt-6 w-full max-w-xs">
          <a href={urlWhatsapp(textoWhatsapp)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-4" />
            Escribir por WhatsApp
          </a>
        </Button>
        <button
          type="button"
          onClick={reiniciar}
          className="mx-auto mt-4 text-xs font-semibold text-cumbres-tinta-suave/55 underline decoration-cumbres-linea underline-offset-4 transition-colors hover:text-verde"
        >
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-[1.75rem] bg-white p-5 shadow-2xl shadow-black/20 sm:p-7">
      <p className="font-display text-lg font-extrabold text-cumbres-tinta">
        Déjanos tus datos
      </p>
      <p className="mt-1 text-sm text-cumbres-tinta-suave/70">
        Te contactamos cuando abra el próximo proyecto. Sin compromiso.
      </p>

      <form onSubmit={enviar} className="mt-5 space-y-4">
        <div>
          <label htmlFor="proximo-nombre" className={ETIQUETA}>
            <User className="size-3.5 text-verde" />
            Nombre completo
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-cumbres-tinta-suave/30" />
            <input
              id="proximo-nombre"
              required
              minLength={2}
              maxLength={120}
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
              placeholder="Tu nombre y apellido"
              autoComplete="name"
              className={CAMPO}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="proximo-telefono" className={ETIQUETA}>
              <Phone className="size-3.5 text-verde" />
              Teléfono
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-cumbres-tinta-suave/30" />
              <input
                id="proximo-telefono"
                required
                type="tel"
                inputMode="tel"
                pattern="[0-9+\-\(\) ]{7,20}"
                value={telefono}
                onChange={(evento) => setTelefono(evento.target.value)}
                placeholder="09X XXX XXXX"
                autoComplete="tel"
                className={CAMPO}
              />
            </div>
          </div>
          <div>
            <label htmlFor="proximo-email" className={ETIQUETA}>
              <Mail className="size-3.5 text-verde" />
              Correo
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-cumbres-tinta-suave/30" />
              <input
                id="proximo-email"
                required
                type="email"
                maxLength={160}
                value={email}
                onChange={(evento) => setEmail(evento.target.value)}
                placeholder="tu@correo.com"
                autoComplete="email"
                className={CAMPO}
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="proximo-mensaje" className={ETIQUETA}>
            <MessageSquare className="size-3.5 text-verde" />
            Mensaje (opcional)
          </label>
          <textarea
            id="proximo-mensaje"
            value={mensaje}
            onChange={(evento) => setMensaje(evento.target.value)}
            placeholder="Cuéntanos qué tipo de lote buscas"
            maxLength={900}
            rows={3}
            className={`${CAMPO} h-auto min-h-24 resize-none py-3 leading-relaxed`}
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-cumbres-tinta-suave/70">
          <input
            type="checkbox"
            required
            checked={acepta}
            onChange={(evento) => setAcepta(evento.target.checked)}
            className="mt-0.5 size-4 shrink-0 rounded border-cumbres-linea text-verde accent-verde focus:ring-verde/30"
          />
          <span>
            Autorizo a Cumbres Residencial a contactarme por este medio. Revisa la{' '}
            <a
              href="/politica-de-privacidad"
              className="font-semibold text-verde underline decoration-verde/40 underline-offset-2 hover:text-oro"
            >
              política de privacidad
            </a>
            .
          </span>
        </label>

        {estado === 'error' && (
          <div
            role="alert"
            className="rounded-xl border border-oro/30 bg-cumbres-violeta-suave p-3.5 text-sm text-cumbres-tinta"
          >
            <p className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-oro" />
              <span>{error}</span>
            </p>
            <Button asChild variant="wa" size="sm" className="mt-3 w-full">
              <a href={urlWhatsapp(textoWhatsapp)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-4" />
                Continuar por WhatsApp
              </a>
            </Button>
          </div>
        )}

        <Button
          type="submit"
          variant="violeta"
          size="lg"
          className="min-h-12 h-auto w-full whitespace-normal py-3 text-center text-base leading-snug"
          disabled={estado === 'enviando'}
        >
          {estado === 'enviando' ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Enviando…
            </>
          ) : (
            <>
              <Send className="size-4" />
              Quiero información del próximo proyecto
            </>
          )}
        </Button>

        <p className="text-center text-[11px] text-cumbres-tinta-suave/50">
          Tus datos se envían a {sitio.nombre}. Si el envío falla, puedes continuar por WhatsApp.
        </p>
      </form>
    </div>
  )
}
