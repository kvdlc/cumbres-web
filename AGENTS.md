# Cumbres Residencial — web de archivo

Sitio del proyecto **Cumbres Residencial** (Laigua · Latacunga · Cotopaxi · Ecuador), construido
sobre la plantilla probada de `proyectos` (**TanStack Start + React 19 + Vite + Tailwind v4**).

Cumbres es un proyecto **entregado y 100 % vendido**: la web es de prestigio y archivo, no de
venta. No tiene calculadora de financiamiento, disponibilidad, selector de lotes ni formulario de
reserva. El contacto existe únicamente para el **próximo proyecto**.

## Comandos

```bash
npm install
npm run dev        # desarrollo en http://localhost:3000
npm run build      # vite build + tsc --noEmit
npm run start      # sirve .output/server/index.mjs
npm run preview    # preview del build
npm run typecheck
npm run test       # vitest: 93 tests
npm run lint
```

Node >= 20.19. La instancia se construye con `VITE_PROYECTO=cumbres` (`.env` local y Coolify).

## Mapa del código

| Archivo | Rol |
|---|---|
| `src/config/proyectos.ts` | Entradas `Proyecto` (Montebello queda como referencia de plantilla) y resolución por dominio. |
| `src/data/cumbres.ts` | **Fuente de verdad de Cumbres**: 31 lotes, áreas exactas, precios históricos, totales, bandas del masterplan y galería. |
| `src/data/proyecto-activo.ts` | Singleton del proyecto activo. |
| `src/data/site.ts` | Getters de contacto/marca que consumen los componentes. |
| `src/components/cumbres/` | Toda la landing de Cumbres. |
| `src/components/cumbres/CumbresHome.tsx` | Orden de secciones. |
| `src/components/cumbres/NavbarCumbres.tsx` / `FooterCumbres.tsx` | Navegación clara y footer oscuro. |
| `src/components/cumbres/MasterplanCumbres.tsx` | Aérea con 31 bandas interactivas + ficha histórica. |
| `src/components/cumbres/LotesCumbres.tsx` | Tabla de los 31 lotes con precios de lista/descuento y estado. |
| `src/components/cumbres/GaleriaCumbres.tsx` | Grilla 4:3 con visor (Radix Dialog). |
| `src/components/cumbres/FormularioProximo.tsx` | Contacto para el próximo proyecto (server function de leads). |
| `src/routes/index.tsx` | Si el slug es `cumbres`, renderiza `CumbresHome`; si no, la landing de la plantilla. |
| `src/routes/__root.tsx` | Navbar/footer por proyecto, SEO, tokens y JSON-LD `Residence` para Cumbres. |
| `src/routes/politica-de-privacidad.tsx` | Política LOPDP adaptada al archivo y al próximo proyecto. |
| `public/img/cumbres/` | Logos, aérea, recortes, render, topografía, folder y OG. |
| `public/manifest.webmanifest`, `sitemap.xml`, `robots.txt`, `sw.js` | Metadatos de la instancia `cumbres.blis-corp.com`. |
| `capturas/` | Capturas de la home desktop/móvil y de cada sección. |

## Datos del proyecto

- **31 lotes**, superficies de **300 a 632,21 m²** (total 10.799,41 m², promedio 348,37 m²).
- Lista histórica: **$756.901** de precio de lista y **$649.355** con descuento.
- **100 % vendido**: los 31 lotes figuran como `Vendido`.
- Amenidades: **área verde con juegos infantiles**, **camineras** y **entorno natural de montaña**.
- Contacto: **Kevin Valdez · Asesor Comercial · +593 98 3326 533 · kevinvaldez@blis-corp.com ·
  cumbres.blis-corp.com**.

La tabla de `src/data/cumbres.ts` es la única fuente de áreas y precios. Si se corrige un dato, se
actualiza esa fila y los totales, la tabla, el masterplan y los tests se recalculan/validan solos.

### Masterplan

`masterplan-aereo.jpg` (1920 × 709) es la aérea oficial con los números y las superficies
impresos. Las **bandas interactivas** se calculan en `BANDAS_LOTES` a partir de la posición
horizontal del rótulo de cada lote (detectada sobre la imagen): el lote 31 queda a la izquierda y
el 1 a la derecha. Cada banda es un `<rect>` transparente con `role="button"`, foco de teclado y
clic que actualiza la ficha del panel derecho. `src/data/cumbres.test.ts` valida 31 bandas, orden
izquierdo→derecho, sin solapes y dentro de la imagen.

En móvil la aérea se desplaza horizontalmente (`min-w-[880px]` dentro de un contenedor con
`overflow-x-auto` y `min-w-0` en la columna). No se debe quitar `min-w-0` o la grilla se ensancha.

## Marca y diseño

- Teal **`#33A0B8`** (primario) y violeta **`#7C58B7`** (secundario). Fondo papel **`#F7F6F2`**,
  tinta **`#0E2A31`**.
- Los tokens de la plantilla (`--color-verde`, `--color-oro`, etc.) se derivan de esos dos colores
  en `src/lib/colores.ts` y se inyectan en `<html>` desde `__root.tsx`.
- Tokens propios de Cumbres en `src/styles.css`: `cumbres-papel`, `cumbres-tinta`,
  `cumbres-teal-suave`, `cumbres-violeta-suave`, `cumbres-teal-oscuro`, `cumbres-linea`.
- Tipografía: Archivo (display) + Inter (texto), ya incluidas con `@fontsource-variable`.
- Botones: variantes `violeta` (CTA), `teal`, `contorno` y `tinta` en `ui/button.tsx`.

## Secciones de la home

`Hero → El proyecto → Masterplan → Lotes y precios históricos → Galería → Ubicación → FAQ →
Contacto (próximo proyecto) → Footer`.

- **Hero**: logo, “Cumbres Residencial · Laigua, Latacunga”, sello *Proyecto entregado · 100 %
  vendido* y recorte de la aérea (`aerea-detalle-2.jpg`) con ficha del render.
- **El proyecto**: 31 lotes, superficies, totales, amenidades y fotos del render/topografía.
- **Masterplan**: aérea completa + 31 hotspots + ficha histórica del lote.
- **Lotes y precios**: tabla con nº, m², precio de lista, precio con descuento y estado `Vendido`;
  botón para abrir la lista original escaneada (`lista-precios.jpg`).
- **Galería**: 8 piezas con visor. Para sumar una foto, cópiala en `public/img/cumbres/` y agrega
  su entrada a `GALERIA`; no hay que tocar el componente.
- **Ubicación**: embed de Google Maps de Laigua, Latacunga, tarjeta de dirección y accesos.
- **FAQ**: 9 preguntas (estado, lotes, superficies, precios históricos, próximo proyecto).
- **Contacto**: CTA “¿Quieres tu lote en nuestro próximo proyecto?” con WhatsApp, correo y
  formulario (nombre, teléfono, correo, mensaje y consentimiento). Envía el lead con
  `proyecto: 'cumbres'` y `presupuesto: 'Próximo proyecto'`; no es una reserva.

## SEO y estáticos

- Título: `Cumbres Residencial · Proyecto entregado en Latacunga`.
- Canonical: `https://cumbres.blis-corp.com` (config `dominio: 'cumbres.blis-corp.com'`).
- OG/Twitter con `public/img/cumbres/og.jpg` (1200 × 630).
- JSON-LD `Residence` con dirección (Laigua, Latacunga, Cotopaxi, EC), geo, teléfono, email,
  amenidades y `FAQPage`; **sin `offers`** porque está vendido.
- `manifest.webmanifest` con tema `#33A0B8`, fondo `#F7F6F2` e iconos de Cumbres.
- `sitemap.xml` solo con `/`; `robots.txt` apunta a `https://cumbres.blis-corp.com/sitemap.xml`.
- `sw.js` usa la caché `cumbres-1` y precarga los iconos y la aérea del hero.

## Leads

`src/components/cumbres/FormularioProximo.tsx` usa la server function `enviarLead`
(`src/server/lead.ts`), que hace `POST https://blis-corp.com/api/leads` desde el servidor. Si
`LEADS_INTERNAL_TOKEN` está definido, agrega `x-internal-token` para omitir Turnstile; el token
vive en `.env` local y en Coolify, **nunca** en el repo. El teléfono se normaliza a `593...` en el
servidor. Si la API falla, el formulario muestra el fallback de WhatsApp.

## Verificación hecha

- `npm run build` ✅ (Vite + Nitro + `tsc --noEmit`).
- `npm test` ✅ **93 tests** (7 archivos), incluidos 10 de `src/data/cumbres.test.ts`.
- Sin desborde horizontal a 1440 y 390 px (`scrollWidth === clientWidth`), sin errores de consola.
- Las 31 bandas del masterplan abren su lote correcto (probado 31/31 en Chromium).
- Capturas: `capturas/home-desktop.png`, `capturas/home-movil.png`,
  `capturas/hero-desktop.png`, `capturas/hero-movil.png` y las secciones `capturas/sec-*.png`.

## Pendientes / notas

1. **No desplegar desde aquí**: el despliegue en Coolify lo hace el responsable del proyecto.
2. Las fotos reales del proyecto faltan; la galería ya está preparada para sumarlas. Hoy usa la
   aérea, el render, la topografía y piezas del folder.
3. Confirmar coordenadas exactas del lote si se quiere afinar el pin del mapa; hoy el embed usa
   `Laigua, Latacunga, Cotopaxi, Ecuador` y el JSON-LD usa coordenadas de Latacunga.
4. `public/img/montebello/` y la entrada `montebello` se conservan como referencia de la
   plantilla; la instancia activa es `cumbres`.
5. No se hizo `git init`, commit, push ni deploy.
