# DESIGN.md — COCOA Reserva

Sistema de diseño y guía de estilo del frontend (`client/`). Léelo antes de crear o modificar cualquier pantalla o componente. Si una especificación del PRD contradice este archivo, manda el PRD y debe actualizarse este archivo en el mismo commit. Fuente visual: [docs/prd/diseno/brand-board.html](docs/prd/diseno/brand-board.html).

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
```

## Componentes

- **Botones:** altura mínima de `44 px`, texto de acción específico y un solo botón primario por pantalla. Usa el rojo institucional solo para la acción principal; las acciones destructivas se distinguen claramente y piden confirmación cuando puedan cancelar una operación o afectar datos.
- **Campos:** etiqueta visible asociada al control, borde de `--color-borde-campo` y ayuda junto al campo cuando haga falta. Los errores aparecen en texto, explican cómo corregirlos y no dependen solo del color.
- **Filtros de disponibilidad:** permiten elegir fecha y hora de retiro y devolución en formato de 24 horas, con intervalos de 30 minutos. Indican los límites horarios y actualizan la lista según la disponibilidad real.
- **Tarjetas de equipo y espacio:** muestran nombre/modelo, foto disponible, descripción breve, disponibilidad para el rango elegido y, cuando corresponda, componentes del kit y selector de unidades numeradas. La sombra única se reserva para elementos seleccionables.
- **Selector de unidad:** presenta el número de cada unidad; las no disponibles se muestran deshabilitadas y las seleccionadas tienen una señal visual y textual que no depende únicamente del color.
- **Carrito:** resume cada equipo, unidad o espacio y el rango reservado; permite revisar y quitar elementos antes de enviar. Las notas o el motivo de reserva se muestran como texto del usuario, no como etiquetas de estado.
- **Estados y mensajes:** usa las etiquetas de estado definidas abajo con su texto exacto. Los estados de carga, lista vacía, error, envío y confirmación tienen mensajes explícitos y una acción siguiente cuando aplique.
- **Panel administrativo:** organiza solicitudes en una lista o tabla con solicitante, ítems, horario y estado. Mantiene visibles las acciones de revisar, editar, aprobar o rechazar la orden completa, sin presentar una solicitud pendiente como aprobada.

## Datos y textos de interfaz

El PRD es la fuente de verdad para reglas y alcance. No inventes disponibilidad, datos de inventario, componentes de kits, nombres de espacios, fechas, resultados de aprobación ni información académica. Si un dato no está disponible, indícalo claramente o deja el campo fuera de la interfaz.

Para nombres e imágenes de productos del prototipo, usa la copia depurada de [docs/catalogo_demo_estudiantes/](docs/catalogo_demo_estudiantes/README.md). Es material de referencia visual: sus etiquetas de unidad son ejemplos y no representan inventario ni disponibilidad en tiempo real. No uses números de serie, identificadores internos, precios de compra ni fechas de adquisición.

| Dato | Presentación |
| --- | --- |
| Equipo o espacio | Nombre y descripción; una o dos fotografías si existen |
| Kit | Componentes conocidos, en lista legible |
| Unidad numerada | Número con formato `#01`, `#02`; JetBrains Mono |
| Reserva | Rango de retiro y devolución en formato de 24 horas; notas del solicitante cuando existan |
| Disponibilidad | Solo unidades libres para el rango seleccionado; los elementos en mantenimiento son visibles, pero no reservables |
| Estado de solicitud | Uno de los seis estados exactos: `Pendiente de aprobación`, `Aprobada`, `En curso`, `Devuelta`, `Rechazada` o `Cancelada` |
| Horarios operativos | Lunes a viernes; retiro entre `08:30` y `17:00`. Señala cualquier excepción configurada sin ocultarla |

Usa español claro por defecto y conserva el selector de idioma español/inglés en la interfaz. Mantén consistentes los mismos nombres de estados en catálogo, detalle, correo y panel administrativo. Los datos personales y académicos solo se muestran a quien los necesita para completar su tarea.

## Tono de voz

- **Directo y preciso:** explica qué ocurrió, cuál es el estado y qué puede hacer la persona.
- **Institucional y cordial:** trata al usuario con respeto, sin jerga técnica, regaños ni familiaridad excesiva.
- **Transparente:** una solicitud enviada está pendiente hasta que un administrador la apruebe.
- **Accionable:** acompaña errores y estados vacíos con un próximo paso claro.
- **Consistente:** escribe horarios en 24 horas, fechas sin ambigüedad y nombres de estado con la misma capitalización.

Ejemplos:

- Sí: «Solicitud enviada como Pendiente de aprobación. Espera el correo de Bodega COCOA antes de retirar».
- Sí: «No hay unidades disponibles en ese horario. Cambia las fechas para consultar otras opciones».
- No: «¡Tu reserva está lista! Pasa por bodega cuando quieras» (la solicitud podría seguir pendiente).
- No: «Error 403» (no explica el problema ni cómo resolverlo).

## Accesibilidad

- Cumple contraste mínimo de `4.5:1` para texto y no uses el color como único medio para comunicar estados, errores o selección.
- Todo control es operable con teclado y muestra foco visible de `3 px`; conserva el orden lógico de navegación.
- Usa HTML semántico, etiquetas asociadas a sus campos, nombres accesibles para controles y texto alternativo descriptivo para imágenes informativas. Los iconos decorativos se ocultan a tecnologías de asistencia.
- Anuncia cambios importantes de estado y errores de formulario de manera accesible; vincula cada mensaje de error con su campo.
- Mantén objetivos táctiles de al menos `44 × 44 px`, texto de al menos `14 px` y diseño adaptable sin desplazamiento horizontal de la página en móvil.
- Respeta la preferencia del sistema para reducir movimiento; evita depender de animaciones para comunicar información.

## No hacemos

- No añadimos frameworks de UI/CSS (por ejemplo Tailwind, Bootstrap o MUI), degradados, animaciones decorativas ni sombras adicionales a la definida para tarjetas seleccionables.
- No inventamos datos, disponibilidad, componentes de kits, reglas ni resultados; no mostramos una solicitud pendiente como aprobada.
- No ofrecemos auto-registro público ni usamos correos personales para cuentas institucionales.
- No comunicamos estados o errores solo con color, iconos o códigos técnicos; no usamos texto menor de `14 px` ni horarios de 12 horas.
- No usamos emojis ni dependencias de iconos externas; si se necesita un icono, usa un SVG en línea accesible o decorativo según corresponda.