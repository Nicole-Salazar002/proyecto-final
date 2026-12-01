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
5. **Móvil primero:** toda pantalla se prueba a `375 px` de ancho; en escritorio se amplía la misma jerarquía, no se reemplaza por una interfaz distinta.
6. **Datos reales o nada:** nunca se inventan unidades, horarios, componentes, disponibilidad ni resultados de aprobación.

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

Todos los textos cumplen contraste de `4.5:1` o más sobre su fondo. El blanco sobre `--color-primario` (`#B81D24`) alcanza `6.49:1`. El estado nunca se comunica solo con color: siempre lleva texto y, cuando aplica, un icono con etiqueta accesible.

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

Interlineado `1.5`. **Ningún texto por debajo de 14 px.** Los números de unidad, horarios y códigos de orden siempre usan `--fuente-mono` para que se lean sin confundir `0` con `O` ni `1` con `l`.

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
- **Zonas táctiles:** mínimo `44 × 44 px`, con al menos `8 px` de separación entre controles.
- **Ancho de lectura:** máximo `72 ch` en párrafos y notas; el resto de la pantalla puede usar el ancho disponible.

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

### Inventario de componentes

| Componente | Dónde se usa | Regla que no se negocia |
| --- | --- | --- |
| `AppShell` | Todas las pantallas | Cabecera con marca, selector ES/EN y acceso al carrito; `main` con un solo `h1`. |
| `LanguageToggle` | Cabecera | Cambia todo el texto de la interfaz; conserva la pantalla y el carrito. |
| `AvailabilityFilter` | Catálogo | Fecha y hora de retiro/devolución en 24 h y bloques de 30 min; sin fechas válidas no se muestra disponibilidad. |
| `EquipmentCard` | Catálogo y resultados | Una tarjeta por modelo, no por unidad; muestra disponibilidad del rango y abre el selector de unidades. |
| `UnitSelector` | Detalle de equipo | Solo unidades libres para el rango; las ocupadas se ven deshabilitadas y con texto, no solo color. |
| `StatusBadge` | Reservas, inventario y panel | Texto exacto del estado + color + icono opcional; nunca solo color. |
| `CartBar` | Móvil | Barra fija con número de ítems y acción «Ver carrito»; no tapa el último elemento de la lista. |
| `CartItem` | Carrito | Muestra equipo/espacio, unidad, rango y notas; permite quitar con confirmación. |
| `InlineAlert` | Formularios y estados | Icono + título + explicación + acción siguiente; `role="alert"` solo para errores. |
| `EmptyState` | Listas vacías | Explica por qué no hay resultados y ofrece una acción concreta. |
| `ConfirmDialog` | Acciones destructivas | Título, consecuencia, cancelar y confirmar; foco atrapado y devuelto al cerrar. |
| `AdminOrdersTable` | Panel administrativo | Solicitante, ítems, horario, estado y acción; en móvil se convierte en tarjetas. |
| `OrderDetailPanel` | Panel administrativo | Perfil, historial, carrito editable y decisión sobre la orden completa. |

### Botones

- Altura mínima `44 px`; relleno horizontal `24 px`; radio `10 px`; texto `18 px`/700.
- **Primario:** fondo `--color-primario`, texto blanco. Solo uno por pantalla. Ejemplos: «Enviar solicitud», «Aprobar orden completa», «Iniciar sesión».
- **Secundario:** fondo `--color-superficie`, texto `--color-primario`, borde `2 px` `--color-primario`. Ejemplos: «Descargar comprobante PDF», «Editar carrito», «Cambiar fechas».
- **Destructivo:** fondo `--color-error-fondo`, texto `--color-error`. Ejemplos: «Rechazar orden», «Cancelar reserva». Siempre pide confirmación.
- **Terciario / enlace:** texto `--color-acento` con subrayado; nunca se usa para la acción principal.
- **Estados:** `hover` oscurece el fondo un 8 % sin introducir colores nuevos; `focus-visible` dibuja un contorno de `3 px` `--color-acento` con `2 px` de separación; `disabled` usa `--color-neutro-fondo` y `--color-texto-secundario`, con `cursor: not-allowed`; `loading` mantiene el ancho, deshabilita el botón y cambia el texto a «Enviando…» o «Guardando…».
- El texto del botón describe la acción («Aprobar orden completa»), no «OK» ni «Enviar».

### Campos y formularios

- Etiqueta visible arriba, `14 px`/700, asociada con `for`/`id`. El placeholder nunca sustituye a la etiqueta.
- Altura mínima `44 px`; borde `1 px` `--color-borde-campo`; radio `10 px`; relleno `8 px 12 px`; texto `16 px`.
- Ayuda debajo del campo, `14 px`, `--color-texto-secundario`. Si el campo es obligatorio, la etiqueta dice «(obligatorio)»; no uses solo un asterisco.
- Error: borde `2 px` `--color-error`, mensaje `14 px` con icono, `aria-invalid="true"` y `aria-describedby` apuntando al mensaje. El mensaje explica cómo corregir.
- Foco: `3 px` `--color-acento` con `2 px` de separación; nunca se elimina el outline.
- Deshabilitado: fondo `--color-neutro-fondo`, texto `--color-texto-secundario` y explicación de por qué no se puede editar.
- Campos de fecha y hora: `input type="date"` y `input type="time"` o selectores equivalentes; muestra el formato `dd/mm/aaaa` y `HH:MM` en 24 h. No aceptes texto libre ambiguo.
- Notas: `textarea` con contador «0/500»; máximo 500 caracteres; opcional.
- Nunca uses solo el color para marcar un campo inválido; el mensaje y el icono también lo indican.

### Filtro de disponibilidad

- Dos controles: **Retiro** y **Devolución**, con fecha y hora en un solo flujo. En móvil se apilan; en escritorio van en una fila.
- Horarios en bloques de 30 minutos, formato 24 h. Retiro permitido de `08:30` a `17:00`; devolución hasta `17:20`; el último turno para iniciar o retirar es `17:00`.
- Deshabilita sábados, domingos y feriados configurados. Si el rango cruza un día no operativo, muestra «No hay retiro los sábados, domingos ni feriados» y no consultes disponibilidad.
- Entre la devolución de una unidad y la siguiente reserva hay `30 min` de margen técnico; el sistema no ofrece ese hueco.
- Si un ítem tiene horario extendido configurado (hasta las `04:00`), muestra la etiqueta «Horario extendido» y permite el rango excepcional; no lo ocultes.
- Mientras consulta, muestra «Cargando disponibilidad…»; si falla, muestra el error y un botón «Reintentar».
- El resumen del rango se muestra siempre: «Retiro: mar 24 nov 2026 · 09:00» / «Devolución: mar 24 nov 2026 · 16:30».

### Tarjetas de equipo y espacio

- Una tarjeta por **modelo** de equipo o por espacio, no por unidad. La tarjeta agrupa las unidades y muestra cuántas hay disponibles para el rango.
- Estructura: foto (si existe, `4:3`, `object-fit: cover`), título `18 px`/700, descripción `14 px`, metadatos y acción.
- Metadatos: «8 unidades · 3 disponibles», «Espacio físico · Solo profesores», «En mantenimiento», «Horario extendido».
- La tarjeta seleccionable lleva `--sombra-tarjeta`; la tarjeta en mantenimiento no lleva sombra, usa fondo `--color-fondo` y título en `--color-texto-secundario`.
- Si no hay foto, muestra un bloque neutro con el texto «Sin foto»; no uses una imagen de otro equipo.
- La acción principal de la tarjeta es «Ver unidades» o «Reservar espacio». En mantenimiento se deshabilita y se explica: «No disponible: en mantenimiento».
- Para espacios exclusivos de profesores, muestra la etiqueta «Solo profesores»; a un estudiante se le deshabilita la acción con «Disponible solo para profesores».
- No muestres precios, números de serie, fechas de compra ni identificadores internos.

### Selector de unidad

- Rejilla de 4 columnas en móvil y hasta 6 en escritorio; cada chip mide al menos `44 × 44 px`.
- Texto `#01`, `#02`… en `--fuente-mono` `14 px`/600.
- **Disponible:** fondo blanco, borde `--color-borde-campo`, texto `--color-texto`.
- **Seleccionada:** fondo `--color-primario`, texto blanco, borde `--color-primario`, icono de check y `aria-pressed="true"`; el texto visible sigue siendo `#02`.
- **Ocupada:** fondo `--color-neutro-fondo`, borde discontinuo, texto `--color-texto-secundario`, `disabled`, y texto accesible «Unidad #01 ocupada en este horario».
- **En mantenimiento:** fondo `--color-aviso-fondo`, texto `--color-aviso`, `disabled`, texto accesible «Unidad #01 en mantenimiento».
- No permitas seleccionar dos unidades de la misma unidad física; el carrito debe rechazar duplicados con un mensaje claro.

### Etiquetas de estado

Usa `--radio-etiqueta`, relleno `4 px 12 px`, texto `14 px`/700. El texto es exacto y no se abrevia.

**Reserva (6 estados):**

| Estado | Fondo | Texto | Cuándo |
| --- | --- | --- | --- |
| `Pendiente de aprobación` | `--color-aviso-fondo` | `--color-aviso` | La solicitud se envió y espera decisión del administrador. |
| `Aprobada` | `--color-exito-fondo` | `--color-exito` | El administrador aprobó la orden completa. |
| `En curso` | `--color-info-fondo` | `--color-info` | El equipo o espacio ya fue retirado y está en uso. |
| `Devuelta` | `--color-neutro-fondo` | `--color-neutro` | El ítem se devolvió y la orden se cerró. |
| `Rechazada` | `--color-error-fondo` | `--color-error` | El administrador rechazó la orden; muestra el motivo. |
| `Cancelada` | `--color-neutro-fondo` | `--color-neutro` | El usuario canceló o la orden se cerró por «No retirado». |

**Inventario visible al usuario (3 estados):**

| Estado | Fondo | Texto | Regla |
| --- | --- | --- | --- |
| `Disponible` | `--color-exito-fondo` | `--color-exito` | Se puede reservar en el rango consultado. |
| `Reservado` | `--color-info-fondo` | `--color-info` | Está bloqueado en ese rango; no se puede seleccionar. |
| `En mantenimiento` | `--color-aviso-fondo` | `--color-aviso` | Visible en el catálogo, pero no reservable. |

**Inventario solo para administración (2 estados):**

| Estado | Fondo | Texto | Regla |
| --- | --- | --- | --- |
| `Dañado` | `--color-error-fondo` | `--color-error` | Oculto para el usuario; no se puede reservar. |
| `Extraviado` | `--color-error-fondo` | `--color-error` | Oculto para el usuario; no se puede reservar. |

Nunca uses «Disponible» para una orden pendiente ni «Aprobada» para una solicitud sin decisión.

### Carrito

- **Barra móvil:** fija al pie, fondo `--color-texto`, texto blanco, altura mínima `64 px`, con «3 ítems» y botón «Ver carrito». No debe tapar el contenido: añade `padding-bottom` equivalente.
- **Página del carrito:** lista de `CartItem` con foto, nombre, unidad (`#02`), rango, notas y acción «Quitar». Cada ítem muestra su estado de disponibilidad; si dejó de estar disponible, se marca y se pide reemplazo antes de enviar.
- **Resumen:** cantidad de ítems y rango; no hay subtotales ni precios.
- **Persistencia:** aviso «Tu carrito se guarda por 1 hora»; al expirar, muestra «Tu carrito se liberó después de 1 hora de inactividad. Vuelve a agregar los ítems».
- **Acción primaria:** «Enviar solicitud», deshabilitada si hay ítems inválidos, si falta el rango o si el carrito está vacío. Al enviar, muestra el estado `Pendiente de aprobación` y la instrucción de esperar el correo.
- **Confirmación:** «Solicitud enviada como Pendiente de aprobación. Espera el correo de Bodega COCOA antes de retirar». No uses «Reserva confirmada» ni «Listo».
- **Vacío:** «Tu carrito está vacío. Explora el catálogo para agregar equipos o espacios» + botón «Ir al catálogo».

### Mensajes y estados de pantalla

- **Cargando:** texto «Cargando…» o esqueleto estático; `aria-busy="true"` en la región. No uses un spinner infinito como única señal.
- **Vacío:** explica la causa y ofrece la siguiente acción. Ejemplo: «No hay equipos disponibles en ese horario. Cambia las fechas para consultar otras opciones» + «Cambiar fechas».
- **Error de validación:** junto al campo, con icono y texto; resume los errores al inicio del formulario cuando haya más de uno.
- **Error de red:** «No pudimos cargar la información. Revisa tu conexión e inténtalo de nuevo» + «Reintentar».
- **Éxito:** confirma qué ocurrió y qué sigue. No desaparezca solo; el usuario debe poder leerlo.
- **Aviso:** para estados que requieren atención pero no bloquean, como «En mantenimiento» o «Pendiente de aprobación».
- **Confirmación destructiva:** «¿Rechazar la orden RES-0148? El solicitante recibirá el motivo por correo». Botones «Volver» y «Rechazar orden».

### Panel administrativo

- **Lista de solicitudes:** tabla en escritorio y tarjetas en móvil. Columnas: Solicitante, Ítems, Horario (24 h), Estado, Acción. Filtros por estado y búsqueda por nombre o código de orden.
- **Detalle:** muestra el perfil académico, historial de incidentes, indicador de confiabilidad y bloqueo activo si existe; debajo, el carrito con unidades y la posibilidad de quitar o reasignar.
- **Decisión:** «Aprobar orden completa» (primario) y «Rechazar orden» (destructivo). No existe aprobación ítem por ítem. Al rechazar, pide un motivo obligatorio y muéstralo en el historial.
- **Edición:** «Editar carrito» permite quitar o reasignar unidades; guarda cambios antes de aprobar. Si una unidad ya no está disponible, el administrador debe elegir otra o quitar el ítem.
- **Inventario:** tabla con código, nombre, categoría, unidad, estado y acciones. Los estados `Dañado` y `Extraviado` solo aparecen aquí. `En mantenimiento` se activa y se levanta manualmente.
- **Usuarios:** lista con nombre, correo institucional, semestre, materias, nivel de uso, incidentes, confiabilidad y bloqueo. Crear, editar y dar de baja; no hay auto-registro.
- **Reportes:** botón «Exportar reporte (.xlsx)» con el rango semestral; muestra el estado de generación y el error si falla.
- **Confirmaciones:** toda acción que cancele, rechace, bloquee o elimine pide confirmación con el nombre del solicitante y la consecuencia.

### Navegación y estructura

- **Cabecera:** marca «COCOA Reserva», selector «ES | EN», acceso a «Mis reservas» y carrito con contador. En móvil, el carrito puede ser un icono con texto accesible.
- **Rutas de estudiante:** `/login`, `/recuperar`, `/activar`, `/catalogo`, `/catalogo/:id`, `/carrito`, `/solicitud/enviada`, `/mis-reservas`, `/mis-reservas/:id`.
- **Rutas de administración:** `/admin/solicitudes`, `/admin/solicitudes/:id`, `/admin/inventario`, `/admin/usuarios`, `/admin/reportes`.
- **Un solo `h1` por pantalla.** Usa `header`, `nav`, `main`, `section` y `footer` con landmarks accesibles.
- **Enlace de salto:** «Saltar al contenido» como primer elemento enfocable.
- **Estados de ruta:** si el usuario no tiene sesión, redirige a `/login`; si no tiene permiso de administración, muestra «No tienes permiso para ver esta sección» y un enlace a su catálogo.

## Datos y textos de interfaz

El PRD es la fuente de verdad para reglas y alcance. No inventes disponibilidad, datos de inventario, componentes de kits, nombres de espacios, fechas, resultados de aprobación ni información académica. Si un dato no está disponible, indícalo claramente o deja el campo fuera de la interfaz.

Para nombres e imágenes de productos del prototipo, usa la copia depurada de [docs/catalogo_demo_estudiantes/](docs/catalogo_demo_estudiantes/README.md). Es material de referencia visual: sus etiquetas de unidad son ejemplos y no representan inventario ni disponibilidad en tiempo real. No uses números de serie, identificadores internos, precios de compra ni fechas de adquisición.

### Formatos

| Dato | Formato | Ejemplo |
| --- | --- | --- |
| Fecha | Día abreviado, día y mes abreviado, año | `mar 24 nov 2026` |
| Fecha en inglés | Día abreviado, mes abreviado, día, año | `Tue, Nov 24, 2026` |
| Hora | 24 h, dos dígitos, guion medio | `09:00`, `16:30`, `09:00–16:30` |
| Unidad | Almohadilla + dos dígitos | `#01`, `#02` |
| Orden | Prefijo + cuatro dígitos | `RES-0148` |
| Rango | Retiro y devolución en la misma línea | `mar 24 nov 2026 · 09:00–16:30` |
| Cantidad | Número + sustantivo, singular o plural | `1 unidad`, `8 unidades`, `1 ítem`, `3 ítems` |
| Idioma | Español por defecto; inglés opcional | `ES | EN` |

No uses formatos de 12 horas, fechas `11/24/2026` ni abreviaturas ambiguas como `mar 24/11`. En inglés se mantiene la hora de 24 h para evitar confusiones.

### Textos exactos

| Contexto | Texto |
| --- | --- |
| Estado inicial | `Pendiente de aprobación` |
| Confirmación de envío | `Solicitud enviada como Pendiente de aprobación. Espera el correo de Bodega COCOA antes de retirar.` |
| Aprobación | `Orden aprobada. El solicitante recibió el comprobante por correo.` |
| Rechazo | `Indica el motivo del rechazo. El solicitante lo recibirá por correo.` |
| Cancelación | `Puedes cancelar sin penalización hasta 1 hora antes del retiro.` |
| Cancelación tardía | `Ya no puedes cancelar: faltan menos de 60 minutos para el retiro.` |
| Unidad ocupada | `Esta unidad ya está reservada en ese horario. Elige otra.` |
| Unidad en mantenimiento | `Esta unidad está en mantenimiento y no se puede reservar.` |
| Sin disponibilidad | `No hay equipos disponibles en ese horario. Cambia las fechas para consultar otras opciones.` |
| Carrito vacío | `Tu carrito está vacío. Explora el catálogo para agregar equipos o espacios.` |
| Carrito expirado | `Tu carrito se liberó después de 1 hora de inactividad. Vuelve a agregar los ítems.` |
| Error de red | `No pudimos cargar la información. Revisa tu conexión e inténtalo de nuevo.` |
| Sin permiso | `No tienes permiso para ver esta sección.` |
| Correo no institucional | `Usa tu correo institucional @estud.usfq.edu.ec o @usfq.edu.ec.` |
| Último retiro | `El último retiro en bodega es a las 17:00.` |
| Día no operativo | `No hay retiro los sábados, domingos ni feriados.` |
| Solo profesores | `Disponible solo para profesores.` |
| Mantenimiento | `En mantenimiento: visible en el catálogo, pero no reservable.` |
| No retirado | `No retirado` (motivo de cierre) |

### Correos transaccionales

Asunto y primera línea; el resto del correo usa el mismo tono y los mismos datos que la pantalla.

| Evento | Asunto | Primera línea |
| --- | --- | --- |
| Solicitud recibida | `Recibimos tu solicitud RES-0148` | `Tu solicitud está Pendiente de aprobación. Espera el correo de Bodega COCOA antes de retirar.` |
| Aprobación | `Tu reserva RES-0148 fue aprobada` | `La orden completa fue aprobada. Descarga tu comprobante y retira en bodega.` |
| Rechazo | `Tu reserva RES-0148 fue rechazada` | `El administrador rechazó la orden. Motivo: [motivo].` |
| Cancelación | `Tu reserva RES-0148 fue cancelada` | `La reserva se canceló y los ítems quedaron libres.` |
| Recordatorio de retiro | `Retira tu equipo en 10 minutos` | `Tu retiro está programado para las 09:00. Acude a Bodega COCOA.` |
| Retraso de devolución | `Devolución pendiente: 30 minutos de retraso` | `No registramos la devolución de RES-0148. Contacta a Bodega COCOA.` |
| Mantenimiento mensual | `Equipos en mantenimiento este mes` | `Estos equipos siguen en mantenimiento y no están disponibles para reserva.` |

### Traducciones ES/EN

| Español | English |
| --- | --- |
| Catálogo | Catalog |
| Mis reservas | My reservations |
| Carrito | Cart |
| Retiro | Pickup |
| Devolución | Return |
| Enviar solicitud | Submit request |
| Aprobar orden completa | Approve entire order |
| Rechazar orden | Reject order |
| Editar carrito | Edit cart |
| Descargar comprobante PDF | Download PDF receipt |
| Exportar reporte (.xlsx) | Export report (.xlsx) |
| Pendiente de aprobación | Pending approval |
| Aprobada | Approved |
| En curso | In progress |
| Devuelta | Returned |
| Rechazada | Rejected |
| Cancelada | Cancelled |
| Disponible | Available |
| Reservado | Reserved |
| En mantenimiento | Under maintenance |
| Dañado | Damaged |
| Extraviado | Lost |
| Solo profesores | Faculty only |
| Horario extendido | Extended hours |

Los nombres de estado, las acciones y los correos se traducen completos; no mezcles español e inglés en la misma pantalla. El selector cambia el atributo `lang` del documento y guarda la preferencia.

## Tono de voz

- **Directo y preciso:** explica qué ocurrió, cuál es el estado y qué puede hacer la persona.
- **Institucional y cordial:** trata al usuario con respeto, sin jerga técnica, regaños ni familiaridad excesiva.
- **Transparente:** una solicitud enviada está pendiente hasta que un administrador la apruebe.
- **Accionable:** acompaña errores y estados vacíos con un próximo paso claro.
- **Consistente:** escribe horarios en 24 horas, fechas sin ambigüedad y nombres de estado con la misma capitalización.

Usa «tú», frases cortas y voz activa. No uses signos de exclamación, mayúsculas sostenidas, «Error 403», «Oops», «Lo sentimos mucho» ni culpes al usuario. Los mensajes del administrador nombran la consecuencia de la acción.

| Así sí | Así no |
| --- | --- |
| `Solicitud enviada como Pendiente de aprobación. Espera el correo de Bodega COCOA antes de retirar.` | `¡Tu reserva está lista! Pasa por bodega cuando quieras.` |
| `Los retiros son de lunes a viernes entre 08:30 y 17:00 (formato 24 h).` | `Disponible de 8:30 a 5:00.` |
| `Puedes cancelar sin penalización hasta 1 hora antes del retiro.` | `Error 403: política de cancelación violada.` |
| `Esta unidad ya está reservada en ese horario. Elige otra.` | `Unidad no disponible.` |
| `No hay equipos disponibles en ese horario. Cambia las fechas para consultar otras opciones.` | `Sin resultados.` |

## Accesibilidad

- **Objetivo:** WCAG 2.2 nivel AA en todas las pantallas y en los correos HTML.
- **Contraste:** texto normal `4.5:1`; texto grande `3:1`; bordes de controles y estados `3:1`. La paleta de este documento ya cumple; no introduzcas colores nuevos sin verificarlos.
- **Teclado:** todos los controles son operables con `Tab`, `Shift+Tab`, `Enter`, `Espacio` y flechas cuando corresponda. El orden de foco sigue el orden visual. Nunca elimines el foco visible.
- **Foco:** contorno `3 px` `--color-acento` con `2 px` de separación; en fondos oscuros usa el mismo azul con un halo blanco de `2 px` si hace falta.
- **Semántica:** usa `header`, `nav`, `main`, `section`, `footer`, `button`, `a`, `label`, `fieldset` y `table` con `caption` y `th scope`. Un enlace navega; un botón ejecuta una acción. No uses `div` con `onclick`.
- **Formularios:** etiqueta visible y asociada; `autocomplete` correcto; `aria-invalid` y `aria-describedby` en errores; resumen de errores al inicio cuando haya más de uno; mensajes que explican cómo corregir.
- **Imágenes:** `alt` describe el equipo o espacio; si la imagen es decorativa, `alt=""`. Los iconos decorativos llevan `aria-hidden="true"`; los iconos con acción llevan nombre accesible.
- **Estado dinámico:** el contador del carrito y los cambios de estado usan `aria-live="polite"`; los errores críticos usan `role="alert"`. No anuncies cada tecla.
- **Modales:** `role="dialog"`, `aria-modal="true"`, título asociado con `aria-labelledby`; foco atrapado, `Esc` cierra, el foco vuelve al elemento que abrió.
- **Tablas:** en móvil se convierten en tarjetas con etiquetas visibles; no ocultes columnas sin ofrecer la misma información.
- **Zonas táctiles:** mínimo `44 × 44 px`, separación de `8 px`; no dependas de `hover`.
- **Texto:** mínimo `14 px`, interlineado `1.5`, reflow a `320 px` sin desplazamiento horizontal, zoom al `200 %` sin pérdida de contenido.
- **Movimiento:** respeta `prefers-reduced-motion`; no uses animaciones para comunicar información. Si hay una transición, debe poder desactivarse.
- **Idioma:** `lang="es"` por defecto y `lang="en"` al cambiar; el selector tiene nombre accesible en ambos idiomas.
- **PDF:** el comprobante debe tener texto seleccionable, orden de lectura correcto y los mismos datos que la pantalla; no lo entregues como imagen escaneada.

## No hacemos

- No añadimos frameworks de UI/CSS (por ejemplo Tailwind, Bootstrap o MUI), degradados, animaciones decorativas ni sombras adicionales a la definida para tarjetas seleccionables.
- No inventamos datos, disponibilidad, componentes de kits, reglas ni resultados; no mostramos una solicitud pendiente como aprobada.
- No ofrecemos auto-registro público ni usamos correos personales para cuentas institucionales.
- No comunicamos estados o errores solo con color, iconos o códigos técnicos; no usamos texto menor de `14 px` ni horarios de 12 horas.
- No usamos emojis ni dependencias de iconos externas; si se necesita un icono, usa un SVG en línea accesible o decorativo según corresponda.
- No aprobamos ítems por separado: la decisión es sobre la orden completa. El administrador puede editar el carrito antes de decidir, pero no aprobar una parte y dejar otra pendiente.
- No ocultamos los equipos en mantenimiento: son visibles y no reservables. `Dañado` y `Extraviado` solo se muestran en administración.
- No mostramos precios, pagos, números de serie, fechas de compra ni identificadores internos.
- No prometemos una reserva confirmada antes de la aprobación ni enviamos al usuario a bodega sin el correo de aprobación.
- No usamos 12 horas, fechas ambiguas, placeholders como etiquetas, ni texto que solo se entienda por el color.
- No hacemos aplicaciones nativas, chatbot/WhatsApp, integración directa con Guardias, sincronización con Banner/D2L, despliegue en TI de la USFQ ni renovaciones automáticas; todo eso está fuera del alcance del PRD.
- No ejecutamos acciones destructivas sin confirmación ni sin explicar la consecuencia.
- No dejamos una pantalla sin estado de carga, vacío o error; tampoco una lista sin acción siguiente.
