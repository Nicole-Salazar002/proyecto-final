# DESIGN.md — COCOA Reserva

Sistema de diseño y guía de estilo del frontend (`client/`). Léelo antes de crear o modificar cualquier pantalla o componente. Si una especificación del PRD contradice este archivo, manda el PRD y debe actualizarse este archivo en el mismo commit. Fuente visual: [docs/diseno/brand-board.html](docs/diseno/brand-board.html).

## Concepto

Una bodega audiovisual universitaria ágil, precisa y sin ambigüedades: reservar un equipo debe sentirse tan directo como elegir un horario disponible en el móvil.

**Palabras clave:** ágil · preciso · institucional.

**Usuarios y contexto:** estudiantes y profesores de COCOA que reservan equipos y espacios desde el teléfono móvil entre clases o durante rodajes; administradores (`Bodega COCOA` y `Luis Daniel`) que revisan solicitudes, editan carritos y aprueban órdenes desde la computadora de bodega o desde el celular.

## Principios

1. **Disponibilidad primero:** el filtro de fecha y hora preside el catálogo; el usuario solo elige sobre horarios y unidades realmente libres.
2. **Cero ambigüedad de estado:** una solicitud enviada nunca parece aprobada; cada estado tiene color, texto fijo y explicación clara.
3. **Un solo botón primario por pantalla:** la acción principal destaca en rojo institucional; las acciones secundarias o destructivas se jerarquizan sin competir.
4. **Cada estado tiene su respuesta:** cargando, lista vacía, error de validación y confirmación de envío están explícitamente diseñados.

## Color

Usa solo estas variables. No escribas códigos hexadecimales directamente en los componentes.

| Variable | Valor | Nombre | Uso |
| --- | --- | --- | --- |
| `--color-primario` | `#B81D24` | Rojo COCOA | Botón primario, acentos institucionales, unidad seleccionada |
| `--color-acento` | `#1D4ED8` | Azul institucional | Enlaces y foco del teclado (`3 px`). Nunca en botones |
| `--color-texto` | `#141416` | Negro Bodega | Encabezados principales, texto primario y barra de carrito |
| `--color-texto-secundario` | `#4B5563` | Gris técnico | Descripciones, componentes de kit, metadatos y etiquetas menores |
| `--color-fondo` | `#F8F9FA` | Gris estudio | Fondo general de página |
| `--color-superficie` | `#FFFFFF` | Blanco puro | Tarjetas de equipo/espacio, campos y paneles |
| `--color-borde` | `#E5E7EB` | — | Bordes decorativos y divisores |
| `--color-borde-campo` | `#6B7280` | — | Borde de los campos de formulario (`4.79:1`) |
| `--color-exito` | `#166534` | Verde | Estado «Aprobada», «Disponible» y mensajes de éxito |
| `--color-exito-fondo` | `#DCFCE7` | — | Fondo de éxito y disponible |
| `--color-info` | `#1E40AF` | Azul | Estado «En curso» y «Reservado» |
| `--color-info-fondo` | `#DBEAFE` | — | Fondo de estado activo |
| `--color-aviso` | `#8A4B00` | Ámbar | Estado «Pendiente de aprobación» y «En mantenimiento» |
| `--color-aviso-fondo` | `#FEF3C7` | — | Fondo de pendiente y mantenimiento |
| `--color-error` | `#991B1B` | Rojo alerta | Errores, bloqueo activo y estados «Rechazada», «Dañado», «Extraviado» |
| `--color-error-fondo` | `#FEE2E2` | — | Fondo de error y alerta crítica |
| `--color-neutro` | `#374151` | Gris neutro | Estados «Devuelta» y «Cancelada» |
| `--color-neutro-fondo` | `#F3F4F6` | — | Fondo neutro |

Todos los textos cumplen contraste de `4.5:1` o más sobre su fondo. El blanco sobre `--color-primario` (`#B81D24`) alcanza `6.49:1`.

## Tipografía

Fuentes de Google Fonts:

- `--fuente-titulos`: **Plus Jakarta Sans** 700 y 800.
- `--fuente-texto`: **Plus Jakarta Sans** 400, 600 y 700.
- `--fuente-mono`: **JetBrains Mono** 600 (exclusiva para horarios 24 h, códigos de inventario y números de unidad `#01`).

| Uso | Tamaño | Fuente |
| --- | --- | --- |
| Título de pantalla | 28 px | títulos 800 |
| Título de sección | 22 px | títulos 700 |
| Destacado, títulos de tarjeta y botones | 18 px | texto 700 |
| Texto general y campos de formulario | 16 px | texto 400 |
| Ayudas, fechas, horarios y etiquetas de estado (mínimo) | 14 px | texto 400 o 700 / mono 600 |

Interlineado `1.5`. **Ningún texto por debajo de 14 px.**

## Espacio y forma

| Variable | Valor | Uso típico |
| --- | --- | --- |
| `--espacio-1` | 4 px | Entre icono y texto |
| `--espacio-2` | 8 px | Entre etiqueta y campo |
| `--espacio-3` | 12 px | Relleno de botones, chips y etiquetas |
| `--espacio-4` | 16 px | Entre campos de un formulario y margen móvil |
| `--espacio-5` | 24 px | Relleno de tarjetas |
| `--espacio-6` | 32 px | Entre secciones |
| `--espacio-7` | 48 px | Margen de página en escritorio |

- **Radios:** `--radio-control` `10 px` (botones, chips de unidad y campos); `--radio-tarjeta` `16 px` (tarjetas); `--radio-etiqueta` `999 px` (etiquetas de estado).
- **Sombra única:** `--sombra-tarjeta` solo en tarjetas de equipo o espacio seleccionable, para diferenciarlas como ítems agregables al carrito.

## Tokens en CSS

Estas variables van en `client/src/styles/tokens.css` y se importan una sola vez en la entrada de la aplicación:

```css
:root {
  --color-primario: #b81d24;
  --color-acento: #1d4ed8;
  --color-texto: #141416;
  --color-texto-secundario: #4b5563;
  --color-fondo: #f8f9fa;
  --color-superficie: #ffffff;
  --color-borde: #e5e7eb;
  --color-borde-campo: #6b7280;

  --color-exito: #166534;
  --color-exito-fondo: #dcfce7;
  --color-info: #1e40af;
  --color-info-fondo: #dbeafe;
  --color-aviso: #8a4b00;
  --color-aviso-fondo: #fef3c7;
  --color-error: #991b1b;
  --color-error-fondo: #fee2e2;
  --color-neutro: #374151;
  --color-neutro-fondo: #f3f4f6;

  --fuente-titulos: "Plus Jakarta Sans", system-ui, sans-serif;
  --fuente-texto: "Plus Jakarta Sans", system-ui, sans-serif;
  --fuente-mono: "JetBrains Mono", monospace;

  --espacio-1: 4px;
  --espacio-2: 8px;
  --espacio-3: 12px;
  --espacio-4: 16px;
  --espacio-5: 24px;
  --espacio-6: 32px;
  --espacio-7: 48px;

  --radio-control: 10px;
  --radio-tarjeta: 16px;
  --radio-etiqueta: 999px;

  --sombra-tarjeta: 0 1px 2px rgb(20 20 22 / 0.08), 0 4px 12px rgb(20 20 22 / 0.06);
}