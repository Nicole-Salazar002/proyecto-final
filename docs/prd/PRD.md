# PRD — COCOA Reserva

- **Versión:** 1.1 · 30 de noviembre de 2026
- **Equipo:** Ricardo Quezada, Nicole Salazar
- **Cliente:** Bodega COCOA — Colegio de Comunicación y Artes Contemporáneas, USFQ (Santiago y Luis Daniel)
- **Fuentes:** 5 resúmenes de entrevistas iniciales (D2L) y sesión de preguntas y respuestas en clase con Santiago (noviembre 2026)

## 1. Problema y objetivo

La plataforma web actual de préstamos audiovisuales de COCOA (`EZ Rent Out`) presenta fallas críticas de operación: al intentar agregar más de un artículo, el carrito se borra automáticamente; los estudiantes sufren reinicios de cuenta y problemas para iniciar sesión o recuperar su contraseña; no existen notificaciones automáticas por correo ni claridad sobre si una solicitud fue aprobada o sigue pendiente; y la verificación de disponibilidad por fechas en kits resulta confusa. Como consecuencia, Santiago atiende hasta 10 solicitudes manuales por hora de forma presencial o por mensajes, además de gestionar reservas de profesores mediante cuentas genéricas sin campo de notas.

**Objetivo:** que los estudiantes y profesores habilitados de COCOA reserven múltiples equipos y espacios en una sola orden según disponibilidad horaria real desde su teléfono móvil, y que los administradores gestionen el inventario, editen y aprueben solicitudes en tiempo real con notificaciones automáticas por correo institucional, comprobantes PDF y reportes semestrales en Excel.

## 2. Usuarios

| Perfil | Quién es | Qué necesita hacer |
| --- | --- | --- |
| Usuario (Estudiante / Profesor) | Miembro activo de COCOA con cuenta institucional habilitada; reserva principalmente desde el teléfono móvil entre clases | Filtrar equipos y espacios por rango de fechas y horas, armar un carrito multi-ítem seleccionando unidades específicas, consultar el estado real de sus reservas, cancelar con anticipación, descargar su comprobante aprobado y alternar el idioma entre español e inglés |
| Administrador (`Bodega COCOA` y `Luis Daniel`) | Personal encargado de la bodega y jefatura de área (mínimo 2 cuentas); trabaja desde computadora en bodega y revisa órdenes desde el móvil | Crear y administrar cuentas institucionales, revisar el perfil académico e historial de incidentes del solicitante, editar ítems del carrito y aprobar o rechazar órdenes completas, gestionar el inventario y estados operativos, generar comprobantes PDF y exportar reportes semestrales en Excel |

## 3. Alcance del MVP

### 3.1 Qué estará listo el 2 de diciembre de 2026

La revisión funcional intermedia con el cliente demuestra el flujo completo de una reserva y su gestión manual. Este es el corte comprometido:

| Entregable | 2 dic 2026 | Entrega final (dic 2026) |
| --- | --- | --- |
| Inicio de sesión institucional, activación y recuperación de clave | Sí | Sí |
| Catálogo con filtro por fecha y hora, disponibilidad real y tarjetas agrupadas por modelo | Sí | Sí |
| Selección de unidades numeradas y espacios, incluidos los exclusivos de profesores | Sí | Sí |
| Carrito multi-ítem con notas y persistencia de 1 hora | Sí | Sí |
| Envío de solicitud con estado explícito `Pendiente de aprobación` | Sí | Sí |
| Panel administrativo para revisar el perfil, editar el carrito y aprobar o rechazar la orden completa | Sí | Sí |
| Correos transaccionales por cambio de estado (envío, aprobación, rechazo y cancelación) | Sí, disparados por la acción manual del administrador | Sí, automáticos |
| Selector de idioma español/inglés | Sí | Sí |
| Gestión básica de inventario y usuarios (altas, edición, estados y registro de incidentes) | Sí | Sí, completa |
| Bloqueo manual de 2 semanas por devolución tardía | Sí | Sí, con vencimiento automático a los 14 días |
| Recordatorios programados: 10 minutos antes del retiro, alerta a los 30 minutos de retraso y recordatorio mensual de mantenimiento | No | Sí |
| Comprobante PDF por orden aprobada | No | Sí |
| Reporte semestral en Excel (`.xlsx`) | No | Sí |
| Administración avanzada de usuarios e inventario (historial completo, reportes y depuración) | No | Sí |

**Fuera del corte del 2 de diciembre:** los procesos programados, el comprobante PDF, el reporte Excel y la administración avanzada se completan para la entrega final. El flujo de reserva y la aprobación manual se consideran terminados solo cuando funcionan de punta a punta en móvil y escritorio.

Los puntos siguientes describen el MVP completo; la tabla anterior indica qué parte se demuestra en la revisión intermedia.

1. Iniciar sesión exclusivamente con correo institucional (`@estud.usfq.edu.ec` o `@usfq.edu.ec`) y contraseña, con flujo de activación y recuperación de clave por correo sin auto-registro público.
2. Alternar el idioma de toda la interfaz entre español (por defecto) e inglés para estudiantes de intercambio.
3. Filtrar el catálogo por rango de fechas y horas en formato de 24 horas (bloques de 30 minutos) para mostrar únicamente disponibilidad real.
4. Explorar equipos agrupados por modelo (con 1 o 2 fotografías) y espacios físicos, seleccionando unidades individuales numeradas (`#01`, `#02`, etc.) cuando corresponda.
5. Armar un carrito multi-ítem persistente durante 1 hora con un campo de notas o motivo de la reserva.
6. Enviar la solicitud mostrando explícitamente en pantalla que el estado inicial es **Pendiente de aprobación** y que se debe esperar el correo de confirmación antes de acudir a bodega.
7. Consultar el estado de las reservas propias, cancelarlas hasta 1 hora antes del retiro y descargar el comprobante PDF cuando la orden esté aprobada.
8. Revisar solicitudes en tiempo real desde el panel administrativo, visualizando el perfil académico, historial de incidentes e indicador de confiabilidad del solicitante.
9. Editar los ítems del carrito de una solicitud (quitar o reasignar unidades) y aprobar o rechazar la orden completa.
10. Administrar el catálogo de equipos, kits, unidades numeradas y los 7 espacios físicos, incluyendo espacios exclusivos de profesores, horarios especiales y estados operativos.
11. Gestionar cuentas de usuario para crear, editar o dar de baja perfiles, registrar datos académicos e incidentes y aplicar bloqueos temporales de 2 semanas.
12. Enviar notificaciones automáticas por correo electrónico en cada cambio de estado o recordatorio programado y exportar reportes semestrales de uso en Excel (`.xlsx`).

## 4. Reglas de negocio

1. **Cuentas de administrador:** Existirán mínimo 2 cuentas de administrador activas (`Luis Daniel` y `Bodega COCOA`), ambas con permisos completos y recepción de notificaciones.
2. **Acceso institucional cerrado:** No existe auto-registro público; solo un administrador puede crear o dar de baja cuentas vinculadas a correos institucionales (`@estud.usfq.edu.ec` o `@usfq.edu.ec`).
3. **Horario operativo de retiro y devolución:** Los retiros y devoluciones solo pueden agendarse de lunes a viernes entre las `08:30` y las `17:20`, excluyendo sábados, domingos y feriados.
4. **Formato horario y último turno:** Todos los horarios operan exclusivamente en formato de 24 horas con intervalos de 30 minutos, siendo las `17:00` el último turno permitido para iniciar o retirar una reserva.
5. **Excepción horaria por equipo:** Ciertos equipos fijos configurados por el administrador (como computadoras de edición en sala) podrán permitir horarios extendidos hasta las `04:00`.
6. **Margen de revisión entre préstamos:** Entre la devolución de una unidad o espacio y la siguiente reserva del mismo ítem debe existir un margen automático de 30 minutos para revisión técnica en bodega.
7. **Anticipación, duración máxima y no renovación:** No existe tiempo mínimo de anticipación para solicitar una reserva, la duración máxima permitida es de 1 semestre académico y no existen renovaciones automáticas (debe devolverse el equipo y crearse una nueva solicitud).
8. **Límite de reservas simultáneas y persistencia del carrito:** No existe límite de reservas activas simultáneas por usuario, y el carrito en proceso de armado permanece activo durante 1 hora antes de liberarse por inactividad.
9. **Aprobación por orden completa y bloqueo de disponibilidad:** El administrador aprueba o rechaza la solicitud completa (pudiendo eliminar o reasignar ítems del carrito antes de aprobar); mientras la orden está en *Pendiente de aprobación*, los ítems siguen visibles en el catálogo, y al pasar a *Aprobada* quedan bloqueados en ese rango horario.
10. **Cancelación por el usuario:** El usuario puede cancelar una reserva hasta 1 hora antes de la hora programada de retiro, lo que libera la disponibilidad y envía una notificación por correo al administrador.
11. **Tolerancia de retiro y sanción por retraso:** La tolerancia de retiro es única y de **30 minutos** desde la hora pactada; no existe un corte intermedio a los 15 minutos ni una ventana de 15 a 30 minutos. Si el usuario no retira dentro de esos 30 minutos, el administrador cierra la solicitud como `Cancelada` con el motivo `No retirado` y libera los ítems. Para la devolución, al cumplirse 30 minutos de retraso se envía un correo de alerta y el administrador puede aplicar un bloqueo de cuenta de 2 semanas (14 días calendario).
12. **Notificaciones programadas:** El sistema envía un correo recordatorio al usuario 10 minutos antes de la hora programada de retiro, además de los correos automáticos por creación, aprobación, rechazo, cancelación y retraso de 30 minutos.
13. **Estados de inventario y visibilidad:** El usuario visualiza 3 estados (`Disponible`, `Reservado` y `En mantenimiento`, este último visible en catálogo pero no reservable); el administrador gestiona 5 estados (`Disponible`, `Reservado`, `En mantenimiento`, `Dañado` y `Extraviado`, ocultando los dos últimos al usuario). El estado `En mantenimiento` solo se levanta manualmente y envía un recordatorio mensual al administrador.
14. **Estados del ciclo de vida de una reserva (6 estados):** Toda solicitud transita exclusivamente por: `Pendiente de aprobación`, `Aprobada`, `En curso`, `Devuelta`, `Rechazada` y `Cancelada`.

## 5. Fuera de alcance

| Lo que se mencionó | Por qué no entra |
| --- | --- |
| Chatbot o bot de WhatsApp | Mencionado como deseo a futuro; el cliente confirmó que no es indispensable para el MVP de diciembre |
| Integración directa con el sistema de Guardias / Seguridad USFQ | El cliente indicó que quedará para una fase posterior; en el MVP basta con generar el comprobante PDF descargable |
| Aplicación móvil nativa (iOS / Android) | El alcance del curso corresponde a desarrollo web; se resuelve mediante diseño web *mobile-first* adaptable |
| Sincronización automática con Banner o D2L | Depende de integraciones institucionales externas fuera de plazo; el administrador cargará los datos académicos manualmente |
| Despliegue en servidores internos de TI de la USFQ | Los tiempos de aprobación institucional superarían la fecha de entrega; se usará infraestructura externa dentro del presupuesto |
| Pasarela de pagos o cobros | Los préstamos de equipos son gratuitos para miembros habilitados de COCOA |

## 6. Decisiones del cliente

| # | Fecha | Decisión | Cambió o confirmó |
| --- | --- | --- | --- |
| D1 | 11 de noviembre de 2026 | Se requieren mínimo 2 cuentas de administrador (`Luis Daniel` y `Bodega COCOA`) | Corrige los resúmenes previos que asumían un único administrador |
| D2 | 11 de noviembre de 2026 | Se aprueba la orden completa (no ítem por ítem), pero el administrador puede editar los ítems del carrito antes de aprobar | Aclara la duda del Avance #1 sobre aprobación parcial vs. total |
| D3 | 11 de noviembre de 2026 | Equipos de alto valor ($500+) tienen unidades numeradas (`#01`, `#02`…); se muestran agrupados en una tarjeta por modelo y el usuario elige la unidad disponible | Define la estructura del catálogo y evita tarjetas duplicadas |
| D4 | 11 de noviembre de 2026 | El flujo inicia filtrando por fecha y hora (tipo Airbnb) en formato 24 h (`08:30`–`17:20`, último retiro `17:00`, bloques de 30 min y margen de 30 min) | Confirma y precisa los horarios y reglas de revisión entre préstamos |
| D5 | 11 de noviembre de 2026 | Sin anticipación mínima, duración máxima de 1 semestre, sin renovaciones y sin límite de reservas simultáneas | Resuelve todas las dudas temporales planteadas en el Avance #1 |
| D6 | 11 de noviembre de 2026 | Cancelación permitida hasta 1 hora antes; tolerancia de retiro fijada en 30 minutos; bloqueo de 2 semanas por devolución tardía | Define políticas concretas de puntualidad y sanciones |
| D7 | 11 de noviembre de 2026 | `En mantenimiento` sí es visible para estudiantes (no reservable), mientras `Dañado` y `Extraviado` son exclusivos del panel administrador | Corrige la suposición previa de ocultar todos los equipos no disponibles |
| D8 | 11 de noviembre de 2026 | Cada reserva aprobada genera un comprobante PDF para bodega/guardias y al cierre de semestre se exporta un reporte Excel (`.xlsx`) | Confirma los entregables operativos sin integración directa con guardias |
| D9 | 11 de noviembre de 2026 | Interfaz en español con opción de cambio a inglés y diseño *mobile-first* con colores institucionales COCOA / USFQ (rojo, negro y blanco) | Nuevo requerimiento de idioma y lineamiento visual oficial |

## 7. Supuestos y preguntas abiertas

| # | Pregunta abierta | Supuesto provisional mientras tanto |
| --- | --- | --- |
| S1 | ¿Cuáles son las columnas exactas del Excel oficial de inventario, los componentes de cada kit y las fotos que entregará Santiago? | Se modelará la base de datos con campos estándar (`codigo`, `nombre`, `categoria`, `tipo`, `unidad_numero`, `cantidad_total`, `componentes_kit`, `solo_profesores`, `horario_especial`, `estado`, `foto_1`, `foto_2`) cargando datos reales mencionados en clase (*Sony PXW-FS5*, *Kit Meta Quest / Oculus*, *Micrófonos*, *Trípodes de cine*) |
| S2 | ¿Cuáles son los nombres exactos de los 7 espacios físicos y cuáles son exclusivos para profesores o administradores? | Se cargarán los espacios mencionados en entrevistas (*Estudio de TV Miguel de Santiago*, *Estudio de Podcast*, *Sala de Editores*) con un campo booleano `solo_profesores` editable por el administrador |
| S3 | ¿Qué equipos fijos específicos tienen horario extendido hasta las `04:00`? | Se incluirá una configuración por ítem (`horario_extendido_hasta`) editable por el administrador, manteniendo `08:30`–`17:20` por defecto |
| S4 | ¿Cuál es el calendario exacto de feriados académicos del semestre actual? | Se habilitará un gestor de fechas bloqueadas/feriados para el administrador además del bloqueo automático de sábados y domingos |
| S5 | ¿Cómo se calcula matemáticamente el indicador de confiabilidad del estudiante en el panel administrativo? | Se calculará sobre base 100 descontando puntos automáticamente cada vez que el administrador registre un incidente de retraso, daño o extravío en el perfil del usuario |
| S6 | ¿El bloqueo de 2 semanas se levanta automáticamente al cumplirse los 14 días o requiere acción manual del administrador? | Se registrará `bloqueado_hasta = fecha_actual + 14 días` con levantamiento automático al vencer y opción de desbloqueo manual |
| S7 | ¿Qué cuenta o servicio SMTP/API se usará para enviar los correos transaccionales institucionales? | Se integrará un servicio transaccional gratuito/económico (como Resend o SMTP institucional) con remitente configurable |

## 8. Épicas del MVP

| Épica | Qué cubre | Alcance |
| --- | --- | --- |
| E1 · Acceso institucional y gestión de usuarios | Inicio de sesión cerrado, activación/recuperación de clave, selector ES/EN, perfiles académicos, incidentes y bloqueos de 2 semanas | §3.1, §3.2, §3.11 |
| E2 · Catálogo inteligente y disponibilidad horaria | Filtro por rango fecha/hora (24 h, bloques de 30 min), tarjetas agrupadas, unidades numeradas y gestión de inventario y espacios | §3.3, §3.4, §3.10 |
| E3 · Carrito multi-ítem y aprobación administrativa | Carrito persistente (1 h) con notas, confirmación de solicitud pendiente, cancelación del usuario, edición de carrito y aprobación completa | §3.5, §3.6, §3.7, §3.8, §3.9 |
| E4 · Notificaciones, comprobantes PDF y reportes Excel | Correos transaccionales y recordatorios automáticos, generación de comprobante PDF por orden aprobada y exportación semestral en Excel | §3.7, §3.12 |

## 9. Criterios de éxito y restricciones

**Criterios de éxito:**

- Un estudiante agrega múltiples equipos y espacios y completa su solicitud desde el teléfono móvil sin que se borre el carrito.
- Ninguna unidad numerada ni espacio aprobado puede reservarse en un horario traslapado ni dentro de los 30 minutos de margen de revisión.
- Un administrador revisa, edita ítems del carrito si es necesario y aprueba o rechaza una solicitud completa desde computadora o teléfono móvil.
- El 100 % de las reservas generan notificaciones por correo electrónico, muestran su estado real en pantalla sin ambigüedad y permiten descargar el comprobante PDF y el reporte Excel semestral.

**Restricciones:**

- Revisión funcional intermedia con el cliente en clase el **2 de diciembre de 2026** y entrega final al cierre del semestre en diciembre de 2026. El corte exacto de la revisión intermedia está en **§3.1**.
- Diseño prioritario *mobile-first* probado en teléfonos móviles y escritorio con identidad COCOA / USFQ (rojo, negro y blanco) e interfaz en español/inglés.
- Presupuesto operativo mensual máximo de **$150 USD** indicado por el cliente, desplegado en servicios externos fuera de TI de la USFQ.

## Uso de IA

Usamos Gemini y Claude como apoyo para cruzar los 5 resúmenes de entrevistas del Avance #1 contra las grabaciones de audio de la sesión en clase con Santiago, identificando contradicciones (como las 2 cuentas de administrador en D1, la edición del carrito antes de aprobar la orden completa en D2 y la visibilidad diferencial de los estados de mantenimiento en D7), y para separar estrictamente los datos confirmados por el cliente de los supuestos pendientes en la sección 7. Todas las decisiones y textos fueron revisados y validados por ambos integrantes del equipo.