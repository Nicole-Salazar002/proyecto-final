# Épica 4 · Comprobantes PDF, notificaciones y reportes Excel

- **PRD:** §3.7, §3.10, §3.13 · **Reglas:** R9, R11, R12 · **Decisiones:** D8, D14

## HU-4.1 · Generación y descarga de comprobante PDF al aprobar pedido
**Como** administrador de Bodega COCOA y estudiante solicitante  
**Quiero** generar y descargar un comprobante PDF con formato tipo factura / hoja de entrega inmediatamente al aprobarse la solicitud  
**Para** imprimirlo en bodega como respaldo físico del préstamo y presentarlo ante guardias de seguridad al salir con los equipos.

- **DADO** que una solicitud pasa a estado `Aprobada` en `/admin/solicitudes/:id`  
  **CUANDO** el administrador aprueba el pedido o pulsa **Descargar comprobante PDF** (también disponible para el estudiante en `/mis-reservas/:id`)  
  **ENTONCES** el sistema genera un documento PDF con código de orden, datos del solicitante, fechas/horas de retiro y devolución, detalle de kits/unidades numeradas y espacio para firmas de entrega y recepción.

## HU-4.2 · Notificaciones transaccionales y recordatorios automáticos por correo
**Como** estudiante, profesor o administrador de COCOA  
**Quiero** recibir correos institucionales automáticos ante cambios de estado de la reserva y recordatorios programados  
**Para** saber exactamente cuándo retirar o devolver los equipos sin consultar manualmente en bodega.

- **DADO** que una solicitud es creada, aprobada, rechazada o cancelada  
  **CUANDO** ocurre el cambio de estado  
  **ENTONCES** el sistema envía un correo electrónico institucional con el resumen de la orden y su nuevo estado.
- **DADO** que una reserva aprobada está próxima a iniciar o supera el plazo de devolución  
  **CUANDO** faltan `10 minutos` para el retiro o han transcurrido `30 minutos` de retraso en la devolución  
  **ENTONCES** el sistema dispara automáticamente el recordatorio o alerta por correo correspondiente.

## HU-4.3 · Reportes generales y exportación semestral en Excel (`.xlsx`)
**Como** administrador de Bodega COCOA  
**Quiero** consultar métricas de uso en pantalla y exportar los reportes del semestre en formato Excel (`.xlsx`)  
**Para** presentar estadísticas de demanda de equipos, horas pico e historial de incidentes al cierre del período académico.

- **DADO** que el administrador accede a `/admin/reportes`  
  **CUANDO** filtra el período deseado y pulsa **Exportar Excel (`.xlsx`)**  
  **ENTONCES** se descarga un archivo `.xlsx` estructurado con las reservas realizadas, equipos más solicitados, estados finales (incluyendo `No retirado`) e incidentes registrados.