/**
 * Datos históricos de Cumbres Residencial.
 *
 * El proyecto está **entregado y 100 % vendido**, así que esta información es
 * un archivo comercial: no hay disponibilidad, reservas ni financiamiento.
 * Las áreas y los precios son los de la lista oficial del proyecto; no se
 * recalculan ni se redondean en la tabla.
 *
 * Para actualizar la ficha de un lote, edita su fila en `LOTES`. Los totales,
 * la tabla, el masterplan y las tarjetas de resumen se recalculan solos.
 */
export interface LoteCumbres {
  numero: number
  /** Superficie exacta en m² según la lista de precios del proyecto. */
  area: number
  /** Precio de lista en USD, antes del descuento comercial. */
  precioLista: number
  /** Precio con descuento en USD, tal como figura en la lista histórica. */
  precioDescuento: number
  /** Hoy todos los lotes están vendidos. */
  estado: 'Vendido'
}

export const LOTES: LoteCumbres[] = [
  { numero: 1, area: 449.87, precioLista: 31500, precioDescuento: 27000, estado: 'Vendido' },
  { numero: 2, area: 300, precioLista: 21000, precioDescuento: 18000, estado: 'Vendido' },
  { numero: 3, area: 308.82, precioLista: 21600, precioDescuento: 18400, estado: 'Vendido' },
  { numero: 4, area: 357.89, precioLista: 25000, precioDescuento: 21500, estado: 'Vendido' },
  { numero: 5, area: 334.64, precioLista: 23400, precioDescuento: 20100, estado: 'Vendido' },
  { numero: 6, area: 305.73, precioLista: 21401, precioDescuento: 19300, estado: 'Vendido' },
  { numero: 7, area: 307.11, precioLista: 21500, precioDescuento: 18400, estado: 'Vendido' },
  { numero: 8, area: 308.74, precioLista: 21600, precioDescuento: 18500, estado: 'Vendido' },
  { numero: 9, area: 310.37, precioLista: 21700, precioDescuento: 18800, estado: 'Vendido' },
  { numero: 10, area: 312, precioLista: 21800, precioDescuento: 18700, estado: 'Vendido' },
  { numero: 11, area: 313.63, precioLista: 22000, precioDescuento: 18900, estado: 'Vendido' },
  { numero: 12, area: 314.16, precioLista: 22000, precioDescuento: 18900, estado: 'Vendido' },
  { numero: 13, area: 316.63, precioLista: 22100, precioDescuento: 19000, estado: 'Vendido' },
  { numero: 14, area: 318.65, precioLista: 22300, precioDescuento: 19100, estado: 'Vendido' },
  { numero: 15, area: 318.48, precioLista: 22400, precioDescuento: 19200, estado: 'Vendido' },
  { numero: 16, area: 320.01, precioLista: 22800, precioDescuento: 19300, estado: 'Vendido' },
  { numero: 17, area: 587.52, precioLista: 41100, precioDescuento: 35300, estado: 'Vendido' },
  { numero: 18, area: 632.21, precioLista: 44300, precioDescuento: 38000, estado: 'Vendido' },
  { numero: 19, area: 318.71, precioLista: 22500, precioDescuento: 19100, estado: 'Vendido' },
  { numero: 20, area: 325.19, precioLista: 22600, precioDescuento: 19400, estado: 'Vendido' },
  { numero: 21, area: 318.3, precioLista: 22300, precioDescuento: 19100, estado: 'Vendido' },
  { numero: 22, area: 318.44, precioLista: 22300, precioDescuento: 19100, estado: 'Vendido' },
  { numero: 23, area: 318.58, precioLista: 22300, precioDescuento: 19100, estado: 'Vendido' },
  { numero: 24, area: 316.89, precioLista: 22300, precioDescuento: 19100, estado: 'Vendido' },
  { numero: 25, area: 321.66, precioLista: 22800, precioDescuento: 19300, estado: 'Vendido' },
  { numero: 26, area: 325.23, precioLista: 22800, precioDescuento: 19513, estado: 'Vendido' },
  { numero: 27, area: 327.78, precioLista: 23000, precioDescuento: 19700, estado: 'Vendido' },
  { numero: 28, area: 334.68, precioLista: 23400, precioDescuento: 20100, estado: 'Vendido' },
  { numero: 29, area: 341.23, precioLista: 23900, precioDescuento: 20500, estado: 'Vendido' },
  { numero: 30, area: 345.56, precioLista: 24200, precioDescuento: 20700, estado: 'Vendido' },
  { numero: 31, area: 470.7, precioLista: 33000, precioDescuento: 28242, estado: 'Vendido' },
]

export const TOTAL_LOTES = LOTES.length
export const LOTES_VENDIDOS = LOTES.filter((lote) => lote.estado === 'Vendido').length
export const AREA_MINIMA = Math.min(...LOTES.map((lote) => lote.area))
export const AREA_MAXIMA = Math.max(...LOTES.map((lote) => lote.area))
export const AREA_TOTAL = LOTES.reduce((total, lote) => total + lote.area, 0)
export const AREA_PROMEDIO = AREA_TOTAL / TOTAL_LOTES
export const VALOR_LISTA_TOTAL = LOTES.reduce((total, lote) => total + lote.precioLista, 0)
export const VALOR_DESCUENTO_TOTAL = LOTES.reduce(
  (total, lote) => total + lote.precioDescuento,
  0,
)
export const AHORRO_TOTAL = VALOR_LISTA_TOTAL - VALOR_DESCUENTO_TOTAL

/** Busca un lote por número. Devuelve `undefined` si no existe. */
export function buscarLote(numero: number): LoteCumbres | undefined {
  return LOTES.find((lote) => lote.numero === numero)
}

/**
 * Posición horizontal (en píxeles de `masterplan-aereo.jpg`, 1920 × 709) del
 * rótulo de cada lote. Se obtuvo detectando los números blancos impresos en la
 * imagen aérea. El lote 31 queda a la izquierda y el 1 a la derecha.
 */
const CENTROS: Record<number, number> = {
  31: 105,
  30: 163,
  29: 211,
  28: 259,
  27: 307,
  26: 355,
  25: 401,
  24: 451,
  23: 497,
  22: 546,
  21: 595,
  20: 643,
  19: 691,
  18: 761,
  17: 946,
  16: 1011,
  15: 1060,
  14: 1105,
  13: 1151,
  12: 1202,
  11: 1248,
  10: 1295,
  9: 1343,
  8: 1392,
  7: 1437,
  6: 1484,
  5: 1534,
  4: 1580,
  3: 1626,
  2: 1680,
  1: 1755,
}

export interface BandaLote {
  numero: number
  /** Borde izquierdo de la banda, en píxeles de la aérea. */
  x0: number
  /** Borde derecho de la banda, en píxeles de la aérea. */
  x1: number
  area: number
}

/**
 * Bandas clicables del masterplan. Cada lote ocupa el tramo entre los puntos
 * medios de los rótulos vecinos. La primera y la última banda se cierran a los
 * bordes útiles de la imagen (20 y 1900 px).
 */
export const BANDAS_LOTES: BandaLote[] = (() => {
  const ordenados = [...LOTES]
    .sort((a, b) => CENTROS[a.numero] - CENTROS[b.numero])
    .map((lote) => ({ numero: lote.numero, centro: CENTROS[lote.numero], area: lote.area }))

  return ordenados.map((lote, i) => {
    const anterior = ordenados[i - 1]
    const siguiente = ordenados[i + 1]
    return {
      numero: lote.numero,
      area: lote.area,
      x0: anterior ? Math.round((anterior.centro + lote.centro) / 2) : 20,
      x1: siguiente ? Math.round((lote.centro + siguiente.centro) / 2) : 1900,
    }
  })
})()

/** Ancho y alto reales de `public/img/cumbres/masterplan-aereo.jpg`. */
export const MASTERPLAN_ANCHO = 1920
export const MASTERPLAN_ALTO = 709

export interface FotoCumbres {
  src: string
  titulo: string
  descripcion: string
  alt: string
  /** Clases de la tarjeta en la grilla de la galería. */
  clase?: string
}

/**
 * Galería del proyecto.
 *
 * Las fotos reales del proyecto todavía no están todas disponibles: hoy se
 * muestran la aérea, el render, la topografía y las piezas del folder. Para
 * agregar una foto, cópiala en `public/img/cumbres/` y suma una entrada aquí;
 * el visor, los textos alternativos y el contador se actualizan solos.
 */
export const GALERIA: FotoCumbres[] = [
  {
    src: '/img/cumbres/masterplan-aereo.jpg',
    titulo: 'Masterplan aéreo',
    descripcion:
      'Vista completa de la urbanización con los 31 lotes numerados y sus superficies impresas.',
    alt: 'Vista aérea de Cumbres Residencial con los 31 lotes numerados',
    clase: 'sm:col-span-2 lg:col-span-2',
  },
  {
    src: '/img/cumbres/render-aereo.jpg',
    titulo: 'La urbanización entregada',
    descripcion:
      'Render aéreo del proyecto terminado: vías, áreas verdes y el entorno de montaña de Laigua.',
    alt: 'Render aéreo de la urbanización Cumbres Residencial terminada',
  },
  {
    src: '/img/cumbres/topografia.jpg',
    titulo: 'Topografía y replanteo',
    descripcion:
      'Trabajo de campo del equipo técnico para el replanteo de los lotes sobre el terreno.',
    alt: 'Equipo técnico realizando el levantamiento topográfico en Cumbres Residencial',
  },
  {
    src: '/img/cumbres/aerea-detalle-2.jpg',
    titulo: 'Detalle de lotes 1 al 17',
    descripcion: 'La franja oriental del proyecto, junto a la vía de acceso y el bosque.',
    alt: 'Detalle aéreo de los lotes 1 al 17 de Cumbres Residencial',
  },
  {
    src: '/img/cumbres/aerea-detalle-1.jpg',
    titulo: 'Detalle de lotes 18 al 31',
    descripcion: 'La franja occidental, con los lotes de mayor superficie y el área verde.',
    alt: 'Detalle aéreo de los lotes 18 al 31 de Cumbres Residencial',
  },
  {
    src: '/img/cumbres/folder-1.jpg',
    titulo: 'Identidad del proyecto',
    descripcion: 'Portada del folder oficial de Cumbres Residencial.',
    alt: 'Portada del folder de Cumbres Residencial',
  },
  {
    src: '/img/cumbres/tarjeta-1.jpg',
    titulo: 'Tarjeta de marca',
    descripcion: 'Pieza de presentación con el logotipo y el dominio oficial del proyecto.',
    alt: 'Tarjeta de presentación de Cumbres Residencial',
  },
  {
    src: '/img/cumbres/folder-2.jpg',
    titulo: 'Ficha histórica',
    descripcion: 'Pieza comercial del lanzamiento, con el masterplan y los datos del proyecto.',
    alt: 'Ficha comercial histórica de Cumbres Residencial',
  },
]
