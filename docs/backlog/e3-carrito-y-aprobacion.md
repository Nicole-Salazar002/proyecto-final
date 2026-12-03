# Épica 3 · Carrito multi-ítem y edición/aprobación administrativa

- **PRD:** §3.5, §3.6, §3.7, §3.8, §3.9 · **Reglas:** R7, R8, R9, R10, R14 · **Decisiones:** D2, D5, D6, D13

## HU-3.1 · Armado de carrito multi-ítem con notas y confirmación sin ambigüedad
**Como** estudiante o profesor  
**Quiero** agregar múltiples kits, equipos individuales y espacios a un mismo carrito, escribir el motivo o materia de uso y enviar una única solicitud  
**Para** evitar hacer pedidos separados y saber claramente que la orden queda pendiente de revisión.

- **DADO** que el usuario tiene uno o más ítems libres en `/carrito` (persistente por 1 hora)  
  **CUANDO** completa el campo opcional de notas/proyecto y pulsa **Enviar solicitud**  
  **ENTONCES** se crea una orden en estado `Pendiente de aprobación` y se muestra la pantalla `/confirmacion` indicando explícitamente que debe esperar la aprobación antes de acudir a bodega.

## HU-3.2 · Consulta de reservas propias y cancelación anticipada
**Como** estudiante o profesor  
**Quiero** consultar el listado y detalle de mis solicitudes con su estado actualizado y cancelar una reserva hasta 1 hora antes del retiro  
**Para** gestionar mis préstamos y liberar equipos que ya no voy a utilizar.

- **DADO** que el usuario accede a `/mis-reservas` y abre el detalle `/mis-reservas/:id`  
  **CUANDO** faltan más de 60 minutos para la hora programada de retiro y la orden está `Pendiente de aprobación` o `Aprobada`  
  **ENTONCES** puede pulsar **Cancelar reserva**, pasando la orden a `Cancelada` (`Cancelada por usuario`) y liberando inmediatamente las unidades.

## HU-3.3 · Edición completa del carrito de una solicitud (Admin)
**Como** administrador de Bodega COCOA  
**Quiero** editar una solicitud pendiente o aprobada pudiendo **agregar nuevos equipos**, quitar ítems o reasignar una unidad numerada distinta  
**Para** corregir disponibilidad o consolidar equipos olvidados por el estudiante en una sola orden.

- **DADO** que el administrador abre el detalle de una solicitud en `/admin/solicitudes/:id`  
  **CUANDO** pulsa **Editar carrito**  
  **ENTONCES** puede eliminar ítems existentes, cambiar la unidad asignada (ej. de `#01` a `#02`) y buscar/agregar nuevos equipos disponibles al pedido antes de guardar los cambios.

## HU-3.4 · Aprobación, rechazo y cierre operativo de solicitud completa (Admin)
**Como** administrador de Bodega COCOA  
**Quiero** aprobar o rechazar una solicitud completa y registrar su entrega (`En curso`), devolución (`Devuelta`) o inasistencia (`No retirado`)  
**Para** controlar el ciclo de vida de cada préstamo en bodega.

- **DADO** que el administrador revisa una solicitud en estado `Pendiente de aprobación` junto con el perfil e incidentes del solicitante  
  **CUANDO** pulsa **Aprobar pedido**  
  **ENTONCES** la orden pasa a `Aprobada`, las unidades quedan bloqueadas en ese rango horario y se habilita la descarga del comprobante PDF.
- **DADO** que un estudiante no se presenta dentro de los 30 minutos de tolerancia tras la hora de retiro  
  **CUANDO** el administrador cierra la reserva por inasistencia  
  **ENTONCES** la orden pasa a `Cancelada` con el motivo obligatorio `No retirado` y las unidades quedan libres nuevamente.