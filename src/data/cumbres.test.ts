import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { PROYECTOS, resolverSlug } from '../config/proyectos'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_PROMEDIO,
  AREA_TOTAL,
  BANDAS_LOTES,
  GALERIA,
  LOTES,
  LOTES_VENDIDOS,
  MASTERPLAN_ALTO,
  MASTERPLAN_ANCHO,
  TOTAL_LOTES,
  VALOR_DESCUENTO_TOTAL,
  VALOR_LISTA_TOTAL,
  buscarLote,
} from './cumbres'

const AREAS = [
  449.87, 300, 308.82, 357.89, 334.64, 305.73, 307.11, 308.74, 310.37, 312, 313.63, 314.16,
  316.63, 318.65, 318.48, 320.01, 587.52, 632.21, 318.71, 325.19, 318.3, 318.44, 318.58, 316.89,
  321.66, 325.23, 327.78, 334.68, 341.23, 345.56, 470.7,
]

const PRECIOS_LISTA = [
  31500, 21000, 21600, 25000, 23400, 21401, 21500, 21600, 21700, 21800, 22000, 22000, 22100,
  22300, 22400, 22800, 41100, 44300, 22500, 22600, 22300, 22300, 22300, 22300, 22800, 22800,
  23000, 23400, 23900, 24200, 33000,
]

const PRECIOS_DESCUENTO = [
  27000, 18000, 18400, 21500, 20100, 19300, 18400, 18500, 18800, 18700, 18900, 18900, 19000,
  19100, 19200, 19300, 35300, 38000, 19100, 19400, 19100, 19100, 19100, 19100, 19300, 19513,
  19700, 20100, 20500, 20700, 28242,
]

describe('lotes de Cumbres Residencial', () => {
  it('tiene 31 lotes, numerados del 1 al 31 y todos vendidos', () => {
    expect(TOTAL_LOTES).toBe(31)
    expect(LOTES.map((lote) => lote.numero)).toEqual(
      Array.from({ length: 31 }, (_, i) => i + 1),
    )
    expect(LOTES_VENDIDOS).toBe(31)
    for (const lote of LOTES) expect(lote.estado).toBe('Vendido')
  })

  it('conserva las superficies exactas de la lista oficial', () => {
    expect(LOTES.map((lote) => lote.area)).toEqual(AREAS)
    expect(AREA_MINIMA).toBe(300)
    expect(AREA_MAXIMA).toBe(632.21)
    expect(AREA_TOTAL).toBeCloseTo(10799.41, 2)
    expect(AREA_PROMEDIO).toBeCloseTo(348.37, 2)
  })

  it('conserva los precios de lista y con descuento', () => {
    expect(LOTES.map((lote) => lote.precioLista)).toEqual(PRECIOS_LISTA)
    expect(LOTES.map((lote) => lote.precioDescuento)).toEqual(PRECIOS_DESCUENTO)
    expect(VALOR_LISTA_TOTAL).toBe(756901)
    expect(VALOR_DESCUENTO_TOTAL).toBe(649355)
  })

  it('busca un lote por número y devuelve undefined si no existe', () => {
    expect(buscarLote(18)?.area).toBe(632.21)
    expect(buscarLote(1)?.precioDescuento).toBe(27000)
    expect(buscarLote(32)).toBeUndefined()
  })

  it('arma 31 bandas del masterplan dentro de la imagen de 1920 × 709', () => {
    expect(BANDAS_LOTES).toHaveLength(31)
    for (const banda of BANDAS_LOTES) {
      expect(banda.x1).toBeGreaterThan(banda.x0)
      expect(banda.x0).toBeGreaterThanOrEqual(0)
      expect(banda.x1).toBeLessThanOrEqual(MASTERPLAN_ANCHO)
      expect(MASTERPLAN_ALTO).toBe(709)
    }
    // Las bandas están ordenadas de izquierda a derecha y no se solapan.
    for (let i = 1; i < BANDAS_LOTES.length; i++) {
      expect(BANDAS_LOTES[i]!.x0).toBeGreaterThanOrEqual(BANDAS_LOTES[i - 1]!.x1)
    }
  })

  it('todas las fotos de la galería existen en public', () => {
    expect(GALERIA.length).toBeGreaterThanOrEqual(8)
    for (const foto of GALERIA) {
      const ruta = join(process.cwd(), 'public', foto.src.replace(/^\//, ''))
      expect(existsSync(ruta), `falta ${foto.src}`).toBe(true)
      expect(foto.alt.trim().length).toBeGreaterThan(5)
    }
  })
})

describe('configuración de la instancia Cumbres', () => {
  const proyecto = PROYECTOS.cumbres

  it('resuelve el dominio con y sin www', () => {
    expect(resolverSlug('cumbres.blis-corp.com')).toBe('cumbres')
    expect(resolverSlug('www.cumbres.blis-corp.com')).toBe('cumbres')
  })

  it('usa la marca, el estado y el contacto exactos', () => {
    expect(proyecto).toBeDefined()
    expect(proyecto.nombre).toBe('Cumbres Residencial')
    expect(proyecto.ubicacion).toBe('Laigua · Latacunga · Cotopaxi · Ecuador')
    expect(proyecto.estatus).toBe('Proyecto entregado · 100 % vendido')
    expect(proyecto.colores).toEqual({ primario: '#33A0B8', secundario: '#7C58B7' })
    expect(proyecto.telefonoWa).toBe('593983326533')
    expect(proyecto.telefonoMostrar).toBe('+593 98 3326 533')
    expect(proyecto.email).toBe('kevinvaldez@blis-corp.com')
    expect(proyecto.asesora?.nombre).toBe('Kevin Valdez')
  })

  it('no publica precio desde ni un formulario de reserva', () => {
    expect(proyecto.precioDesde).toBeUndefined()
    const copy = JSON.stringify(proyecto).toLowerCase()
    expect(copy).not.toContain('calculadora')
    expect(copy).not.toContain('financiamiento')
    expect(copy).not.toContain('reserva')
    expect(copy).not.toContain('disponibilidad')
  })

  it('apunta a las imágenes de public/img/cumbres', () => {
    expect(proyecto.hero).toBe('/img/cumbres/aerea-detalle-2.jpg')
    expect(proyecto.seo.imagen).toBe('/img/cumbres/og.jpg')
    expect(proyecto.logo).toContain('/img/cumbres/')
    for (const src of [proyecto.hero, proyecto.seo.imagen!, proyecto.logo]) {
      const ruta = join(process.cwd(), 'public', src.replace(/^\//, ''))
      expect(existsSync(ruta), `falta ${src}`).toBe(true)
    }
  })
})
