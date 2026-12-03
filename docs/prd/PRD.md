# PRD — COCOA Reserva

- **Versión:** 2.0 · 2 de diciembre de 2026 (actualizado con revisión de Avance #2 y visita al cliente del Avance #3)
- **Equipo:** Ricardo Quezada, Nicole Salazar
- **Cliente:** Bodega COCOA — Colegio de Comunicación y Artes Contemporáneas, USFQ (Santiago y Luis Daniel)
- **Fuentes:** 5 resúmenes de entrevistas iniciales (D2L), sesión de preguntas en clase (11 de noviembre de 2026), auditoría de Avance #2 y presentación de prototipo al cliente (2 de diciembre de 2026)

## 1. Problema y objetivo

La plataforma web actual de préstamos audiovisuales de COCOA (`EZ Rent Out`) presenta fallas críticas de operación: al intentar agregar múltiples artículos, la visualización y gestión del carrito resulta confusa y propensa a errores; los estudiantes sufren reinicios de cuenta y problemas para iniciar sesión o recuperar su contraseña; no existen notificaciones automáticas por correo ni claridad sobre si una solicitud fue aprobada o sigue pendiente; y la verificación de disponibilidad por fechas entre kits y equipos individuales genera confusión. Como consecuencia, Santiago atiende hasta 10 solicitudes manuales por hora de forma presencial o por mensajes, además de gestionar reservas de profesores mediante cuentas genéricas sin campo de notas.

**Objetivo:** que los estudiantes y profesores habilitados de COCOA reserven múltiples kits, equipos individuales y espacios en una sola orden según disponibilidad horaria real desde su teléfono móvil con la menor cantidad de clics posible, y que los administradores gestionen el inventario, editen solicitudes (agregando, quitando o reasignando ítems) y aprueben órdenes en tiempo real con notificaciones automáticas por correo institucional, comprobantes PDF tipo hoja de entrega y reportes semestrales en Excel.

## 2. Usuarios

| Perfil | Quién es | Qué necesita hacer |
| --- | --- | --- |
| Usuario (Estudiante / Profesor) | Miembro activo de COCOA con cuenta institucional individual habilitada (`@estud.usfq.edu.ec` o `@usfq.edu.ec`); reserva principalmente desde el teléfono móvil entre clases | Filtrar y modificar fechas/horas directamente en catálogo y carrito, explorar por separado **Kits** y **Catálogo individual**, armar un carrito multi-ítem con notas, consultar el estado real de sus reservas, cancelar hasta con 1 hora de anticipación, descargar su comprobante aprobado y alternar el idioma entre español e inglés |
| Administrador (`Bodega COCOA` y `Luis Daniel`) | Personal encargado de la bodega y jefatura de área (mínimo 2 cuentas con permisos completos en el MVP); trabaja desde computadora en bodega y revisa órdenes desde el móvil | Crear y administrar cuentas institucionales, revisar el perfil académico, confiabilidad e historial de incidentes del solicitante, editar ítems del carrito (agregar, quitar o reasignar unidades) y aprobar o rechazar órdenes completas, generar comprobantes PDF tipo factura/entrega al aprobar, gestionar el inventario y estados operativos, y exportar reportes semestrales en Excel |

## 3. Alcance del MVP

**Hito intermedio cumplido (2 de diciembre de 2026):** demostración funcional del flujo de consulta de disponibilidad, carrito multi-ítem, revisión y edición administrativa de solicitudes, gestión de usuarios/incidentes e inventario. Para la **entrega final (16 de diciembre de 2026)** se incorporan los ajustes validados en la visita de hoy (separación Kits/Catálogo, edición de fechas en Catálogo y Carrito, agregar ítems desde Admin y descarga de comprobante PDF al aprobar) junto con las notificaciones automáticas programadas y la exportación semestral a Excel.

1. Iniciar sesión exclusivamente con correo institucional individual (`@estud.usfq.edu.ec` o `@usfq.edu.ec`) y contraseña, con flujo de activación y recuperación de clave por correo sin auto-registro público.
2. Alternar el idioma de toda la interfaz entre español (por defecto) e inglés para estudiantes de intercambio.
3. Filtrar y modificar el rango de fechas y horas en formato de 24 horas (bloques de 30 minutos) directamente desde la pantalla principal del catálogo y dentro del carrito para mostrar únicamente disponibilidad real.
4. Explorar de forma separada **Reservar Kits** (paquetes armados) y **Reservar Catálogo** (equipos individuales agrupados por modelo con 1 o 2 fotografías y espacios físicos), con buscador rápido y selección de unidades individuales numeradas (`#01`, `#02`, etc.) cuando corresponda.
5. Armar un carrito multi-ítem persistente durante 1 hora con un campo de notas o motivo de la reserva.
6. Enviar la solicitud mostrando explícitamente en pantalla que el estado inicial es **Pendiente de aprobación** y que se debe esperar el correo de confirmación antes de acudir a bodega.
7. Consultar el estado de las reservas propias, cancelarlas hasta con 1 hora de anticipación respecto al retiro y descargar el comprobante PDF cuando la orden esté aprobada.
8. Revisar solicitudes en tiempo real desde el panel administrativo, visualizando el perfil académico, historial de incidentes, indicador de confiabilidad y estado de bloqueo del solicitante.
9. Editar los ítems del carrito de una solicitud (**agregar nuevos equipos**, quitar ítems existentes o reasignar unidades físicas) y aprobar o rechazar la orden completa.
10. Generar y descargar un comprobante PDF con formato tipo factura / hoja de entrega inmediatamente al aprobar una solicitud en el panel administrativo.
11. Administrar el catálogo de equipos, kits, unidades numeradas y los 7 espacios físicos, incluyendo espacios exclusivos de profesores, horarios especiales y estados operativos.
12. Gestionar cuentas de usuario para crear, editar o dar de baja perfiles, registrar datos académicos e incidentes y aplicar bloqueos temporales de 2 semanas.
13. Enviar notificaciones automáticas por correo electrónico en cada cambio de estado y recordatorios programados, y exportar reportes semestrales de uso en Excel (`.xlsx`).

## 4. Reglas de negocio

1. **Cuentas de administrador:** Existirán mínimo 2 cuentas de administrador activas (`Luis Daniel` y `Bodega COCOA`), ambas con permisos completos en el MVP y recepción de notificaciones.
2. **Acceso institucional cerrado e individual:** No existe auto-registro público; solo un administrador puede crear o dar de baja cuentas vinculadas a correos institucionales individuales (`@estud.usfq.edu.ec` o `@usfq.edu.ec`), eliminando las cuentas genéricas de profesores.
3. **Horario operativo de retiro y devolución:** Los retiros y devoluciones solo pueden agendarse de lunes a viernes entre las `08:30` y las `17:20`, excluyendo sábados, domingos y feriados.
4. **Formato horario y último turno:** Todos los horarios operan exclusivamente en formato de 24 horas con intervalos de 30 minutos, siendo las `17:00` el último turno permitido para iniciar o retirar una reserva.
5. **Excepción horaria por equipo:** Ciertos equipos fijos configurados por el administrador (como computadoras de edición en sala) podrán permitir horarios extendidos hasta las `04:00`.
6. **Margen de revisión entre préstamos:** Entre la devolución de una unidad o espacio y la siguiente reserva del mismo ítem debe existir un margen automático de 30 minutos para revisión técnica en bodega.
7. **Anticipación, duración máxima y no renovación:** No existe tiempo mínimo de anticipación para solicitar una reserva, la duración máxima permitida es de 1 semestre académico y no existen renovaciones automáticas (debe devolverse el equipo y crearse una nueva solicitud).
8. **Límite de reservas simultáneas y persistencia del carrito:** No existe límite de reservas activas simultáneas por usuario, y el carrito en proceso de armado permanece activo durante 1 hora antes de liberarse por inactividad.
9. **Aprobación por orden completa, edición administrativa y bloqueo de disponibilidad:** El administrador aprueba o rechaza la solicitud completa (pudiendo agregar, eliminar o reasignar ítems del carrito antes de aprobar); mientras la orden está en *Pendiente de aprobación*, los ítems siguen visibles en el catálogo, y al pasar a *Aprobada* quedan bloqueados en ese rango horario y habilitan la descarga del comprobante PDF.
10. **Cancelación por el usuario y expiración sin aprobación:** El usuario puede cancelar una reserva hasta 1 hora antes de la hora programada de retiro (motivo: `Cancelada por usuario`), lo que libera la disponibilidad y notifica al administrador. Si llega la hora solicitada de retiro y la orden sigue en `Pendiente de aprobación` sin respuesta, expira automáticamente y pasa a `Cancelada` con motivo `Expirada sin aprobación`.
11. **Tolerancia de retiro y sanción por retraso:** El usuario dispone de 30 minutos desde la hora pactada para retirar en bodega. Si no retira dentro de esa tolerancia, el administrador cierra la solicitud como `Cancelada` con el motivo `No retirado` (diferenciado en historial y reportes). Si no devuelve a tiempo, al cumplirse 30 minutos de retraso recibe un correo de alerta y el administrador puede aplicar un bloqueo de cuenta de 2 semanas (14 días).
12. **Notificaciones programadas:** El sistema envía un correo recordatorio al usuario 10 minutos antes de la hora programada de retiro, además de los correos automáticos por creación, aprobación, rechazo, cancelación y retraso de 30 minutos.
13. **Estados de inventario y visibilidad:** El usuario solo visualiza en disponibilidad los ítems operativos (`Disponible` y `Reservado` según horario), ocultándose automáticamente de su catálogo los equipos en `En mantenimiento / reparación`, `Dañado` y `Extraviado`. El administrador gestiona los 5 estados operativos en inventario; `En mantenimiento` solo se levanta manualmente y envía un recordatorio mensual al administrador.
14. **Estados del ciclo de vida de una reserva (6 estados):** Toda solicitud transita exclusivamente por: `Pendiente de aprobación`, `Aprobada`, `En curso`, `Devuelta`, `Rechazada` y `Cancelada` (con registro obligatorio de motivo de cancelación).

## 5. Fuera de alcance

| Lo que se mencionó | Por qué no entra |
| --- | --- |
| Chatbot o bot de WhatsApp | Mencionado como deseo a futuro; el cliente confirmó que no es indispensable para el MVP de diciembre |
| Integración directa con el sistema de Guardias / Seguridad USFQ | El cliente indicó que quedará para una fase posterior; en el MVP basta con generar el comprobante PDF tipo hoja de entrega |
| Aplicación móvil nativa (iOS / Android) | El alcance del curso corresponde a desarrollo web; se resuelve mediante diseño web *mobile-first* adaptable |
| Sincronización automática con Banner o D2L | Depende de integraciones institucionales externas fuera de plazo; el administrador cargará los datos académicos manualmente |
| Despliegue en servidores internos de TI de la USFQ | Los tiempos de aprobación institucional superarían la fecha de entrega; se usará infraestructura externa dentro del presupuesto |
| Pasarela de pagos o cobros | Los préstamos de equipos son gratuitos para miembros habilitados de COCOA |
| Auto-registro público de cuentas | Se excluye por control de acceso institucional; únicamente miembros activos de COCOA habilitados por administración pueden reservar |
| Renovaciones automáticas de préstamo | Se excluye para garantizar la rotación justa de equipos audiovisuales limitados entre todos los estudiantes |

## 6. Decisiones del cliente

| # | Fecha | Decisión | Cambió o confirmó |
| --- | --- | --- | --- |
| D1 | 11 de noviembre de 2026 | Se requieren mínimo 2 cuentas de administrador (`Luis Daniel` y `Bodega COCOA`) con permisos completos en el MVP | Corrige los resúmenes previos que asumían un único administrador |
| D2 | 11 de noviembre de 2026 | Se aprueba la orden completa (no ítem por ítem), pero el administrador puede editar los ítems del carrito antes de aprobar | Aclara la duda del Avance #1 sobre aprobación parcial vs. total |
| D3 | 11 de noviembre de 2026 | Equipos de alto valor ($500+) tienen unidades numeradas (`#01`, `#02`…); se muestran agrupados en una tarjeta por modelo y el usuario elige la unidad disponible | Define la estructura del catálogo y evita tarjetas duplicadas |
| D4 | 11 de noviembre de 2026 | El flujo filtra por fecha y hora en formato 24 h (`08:30`–`17:20`, último retiro `17:00`, bloques de 30 min y margen de 30 min) | Confirma y precisa los horarios y reglas de revisión entre préstamos |
| D5 | 11 de noviembre de 2026 | Sin anticipación mínima, duración máxima de 1 semestre, sin renovaciones y sin límite de reservas simultáneas | Resuelve todas las dudas temporales planteadas en el Avance #1 |
| D6 | 11 de noviembre de 2026 | Cancelación permitida hasta 1 hora antes; tolerancia de retiro fijada en 30 minutos; bloqueo de 2 semanas por devolución tardía | Define políticas concretas de puntualidad y sanciones |
| D7 | 11 de noviembre de 2026 | `Dañado` y `Extraviado` son exclusivos del panel administrador y no se muestran al estudiante | Define la separación entre inventario administrativo y vista pública |
| D8 | 11 de noviembre de 2026 | Cada reserva aprobada genera un comprobante PDF para bodega/guardias y al cierre de semestre se exporta un reporte Excel (`.xlsx`) | Confirma los entregables operativos sin integración directa con guardias |
| D9 | 11 de noviembre de 2026 | Interfaz en español con opción de cambio a inglés y diseño *mobile-first* con colores institucionales COCOA / USFQ (rojo, negro y blanco) | Nuevo requerimiento de idioma y lineamiento visual oficial |
| D10 | 11 de noviembre de 2026 | Se eliminan las cuentas genéricas de profesores; cada docente tiene su cuenta individual (`@usfq.edu.ec`) con campo de notas | Formaliza el cambio operativo detectado en la revisión del Avance #2 |
| D11 | 2 de diciembre de 2026 | Dividir la exploración del estudiante en dos secciones claras: **Reservar Kits** y **Reservar Catálogo** (equipos individuales) | Nuevo: solicitado en la visita del Avance #3 para evitar confusión al mezclar kits con ítems sueltos |
| D12 | 2 de diciembre de 2026 | Permitir cambiar fechas y horas de retiro/devolución directamente en la vista principal del catálogo y dentro del carrito | Nuevo: solicitado en la visita del Avance #3 para reducir clics y evitar navegar hacia atrás |
| D13 | 2 de diciembre de 2026 | El administrador puede **agregar nuevos ítems** al carrito de una solicitud existente (además de quitar y reasignar unidades) antes de aprobarla | Amplía `D2`: permite consolidar olvidos del estudiante en una sola orden y un solo comprobante |
| D14 | 2 de diciembre de 2026 | Al aprobar una solicitud en el panel administrativo, se habilita la descarga inmediata de un comprobante PDF tipo factura / hoja de entrega | Precisa `D8`: integra la descarga directa del PDF imprimible en el flujo de aprobación |
| D15 | 2 de diciembre de 2026 | Los equipos en estado `En mantenimiento / reparación` o `Dañado` se ocultan automáticamente de la disponibilidad del estudiante | Ajusta `D7`: el cliente validó en el prototipo que los ítems en reparación desaparezcan de la vista disponible |

## 7. Supuestos y preguntas abiertas

| # | Pregunta abierta | Supuesto provisional mientras tanto |
| --- | --- | --- |
| S1 | *(Cerrada el 2 dic 2026)* Estructura del inventario real, kits, unidades y fotos | Resuelto con la entrega de `catalogo_demo_estudiantes` (30 productos, 100 unidades, 5 kits y fotos oficiales) incorporado en `docs/fuentes/`. |
| S2 | ¿Cuáles son los nombres exactos de los 7 espacios físicos y cuáles son exclusivos para profesores o administradores? | Se cargarán los espacios mencionados en entrevistas (*Estudio de TV Miguel de Santiago*, *Estudio de Podcast*, *Sala de Editores*) con un campo booleano `solo_profesores` editable por el administrador. |
| S3 | ¿Qué equipos fijos específicos tienen horario extendido hasta las `04:00`? | Se incluirá una configuración por ítem (`horario_extendido_hasta`) editable por el administrador, manteniendo `08:30`–`17:20` por defecto. |
| S4 | ¿Cuál es el calendario exacto de feriados académicos del semestre actual? | Se habilitará un gestor de fechas bloqueadas/feriados para el administrador además del bloqueo automático de sábados y domingos. |
| S5 | *(Validada el 2 dic 2026)* Cálculo y visualización del indicador de confiabilidad | Se mantiene la visualización aprobada en la visita (nivel de confiabilidad, contador de incidentes y estado de bloqueo activo por usuario). |
| S6 | ¿El bloqueo de 2 semanas aplica únicamente a estudiantes y se levanta automáticamente al cumplirse los 14 días? | Se aplicará a cuentas de estudiantes (registrando solo notas administrativas en docentes) con `bloqueado_hasta = fecha_actual + 14 días`, levantamiento automático al vencer y opción de desbloqueo manual. |
| S7 | ¿Qué cuenta o servicio SMTP/API se usará para enviar los correos transaccionales institucionales? | Se integrará un servicio transaccional gratuito/económico (como Resend o SMTP institucional) con remitente configurable. |

## 8. Épicas del MVP

| Épica | Qué cubre | Alcance |
| --- | --- | --- |
| E1 · Acceso institucional y gestión de usuarios | Inicio de sesión cerrado e individual, activación/recuperación de clave, selector ES/EN, perfiles académicos, confiabilidad, incidentes y bloqueos de 2 semanas | §3.1, §3.2, §3.8, §3.12 |
| E2 · Catálogo inteligente (Kits y Equipos) y disponibilidad horaria | Filtro y edición rápida de fecha/hora en catálogo y carrito (24 h, bloques de 30 min), separación de Kits vs. Catálogo individual, buscador, unidades numeradas y gestión de inventario y espacios | §3.3, §3.4, §3.11 |
| E3 · Carrito multi-ítem y edición/aprobación administrativa | Carrito persistente (1 h) con notas, confirmación de solicitud pendiente, cancelación del usuario, edición completa del carrito por Admin (agregar, quitar y reasignar ítems) y aprobación de orden | §3.5, §3.6, §3.7, §3.8, §3.9 |
| E4 · Comprobantes PDF, notificaciones y reportes Excel | Generación inmediata de comprobante PDF tipo factura/entrega al aprobar, correos transaccionales y recordatorios automáticos, y exportación semestral en Excel | §3.7, §3.10, §3.13 |

## 9. Criterios de éxito y restricciones

**Criterios de éxito:**

- Al menos el `80 %` de las reservas de prueba se completan de forma autónoma por los estudiantes desde móvil o escritorio sin intervención manual del administrador para armar el carrito.
- Ninguna unidad numerada ni espacio aprobado puede reservarse en un horario traslapado ni dentro de los 30 minutos de margen de revisión.
- Un administrador revisa, edita ítems del carrito (agregando, quitando o reasignando unidades) y aprueba o rechaza una solicitud completa generando su comprobante PDF en el acto.
- Todo cambio de estado realizado por el administrador se refleja en la vista del estudiante en menos de `5 segundos` y dispara la notificación por correo correspondiente en menos de `1 minuto`.

**Restricciones:**

- Revisión funcional intermedia con el cliente en clase cumplida el **2 de diciembre de 2026** y entrega final el **16 de diciembre de 2026**.
- Diseño prioritario *mobile-first* probado en teléfonos móviles y escritorio con identidad COCOA / USFQ (rojo, negro y blanco) e interfaz en español/inglés.
- Presupuesto operativo mensual máximo de **$150 USD** indicado por el cliente, desplegado en servicios externos fuera de TI de la USFQ.

## Uso de IA

Usamos Gemini y Claude como apoyo para cruzar los 5 resúmenes de entrevistas del Avance #1 contra las grabaciones de audio de las sesiones en clase con Santiago y Luis Daniel (11 de noviembre y 2 de diciembre de 2026). Todas las decisiones y textos fueron revisados y validados por ambos integrantes del equipo.