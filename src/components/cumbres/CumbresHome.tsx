import { ContactoCumbres } from '~/components/cumbres/ContactoCumbres'
import { FaqCumbres } from '~/components/cumbres/FaqCumbres'
import { GaleriaCumbres } from '~/components/cumbres/GaleriaCumbres'
import { HeroCumbres } from '~/components/cumbres/HeroCumbres'
import { LotesCumbres } from '~/components/cumbres/LotesCumbres'
import { MasterplanCumbres } from '~/components/cumbres/MasterplanCumbres'
import { ProyectoCumbres } from '~/components/cumbres/ProyectoCumbres'
import { UbicacionCumbres } from '~/components/cumbres/UbicacionCumbres'

/**
 * Landing de Cumbres Residencial.
 *
 * Orden editorial: presentación → proyecto → masterplan → archivo de lotes →
 * galería → ubicación → preguntas → contacto para el próximo proyecto.
 */
export function CumbresHome() {
  return (
    <main className="overflow-x-hidden bg-cumbres-papel">
      <HeroCumbres />
      <ProyectoCumbres />
      <MasterplanCumbres />
      <LotesCumbres />
      <GaleriaCumbres />
      <UbicacionCumbres />
      <FaqCumbres />
      <ContactoCumbres />
    </main>
  )
}
