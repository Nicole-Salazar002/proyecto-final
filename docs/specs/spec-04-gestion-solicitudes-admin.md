# Spec 04 · Revisión, edición y aprobación de solicitudes (Admin)

- **Historias vinculadas:** `HU-3.3`, `HU-3.4`, `HU-4.1`
- **Archivos en código:** `client/src/pages/admin/Requests.jsx`, `client/src/pages/admin/RequestDetail.jsx`, `client/src/lib/store.jsx`

## 1. Objetivo
Permitir a los administradores revisar solicitudes con el contexto académico del solicitante, editar los ítems del carrito y aprobar o rechazar la orden completa.

## 2. Flujo y comportamiento implementado
1. **Bandeja de solicitudes (`Requests.jsx`):**
   - Filtra órdenes por estado (`Pendiente de aprobación`, `Aprobada`, `En curso`, `Devuelta`, `Rechazada`, `Cancelada`) y muestra datos clave del solicitante y fecha de retiro.
2. **Detalle y edición (`RequestDetail.jsx`):**
   - Muestra tarjeta de perfil del solicitante: carrera/rol, indicador de confiabilidad, incidentes previos y alerta si tiene bloqueo activo.
   - Permite quitar ítems del pedido y reasignar una unidad numerada alternativa (ej. cambiar `#01` por `#02` si está disponible).
   - Permite transicionar el estado de la orden completa:
     - `Pendiente de aprobación` → `Aprobada` o `Rechazada` (con motivo).
     - `Aprobada` → `En curso` (al retirar en bodega) o `Cancelada` con motivo `No retirado` tras 30 min de inasistencia.
     - `En curso` → `Devuelta` (al recibir los equipos conforme).

## 3. Ajustes pendientes tras visita del 2 de diciembre (`D13` y `D14`)
- **Agregar nuevos ítems al carrito (`D13`):** Incorporar en `RequestDetail.jsx` un selector/buscador de equipos disponibles en el rango horario de la reserva para añadir ítems adicionales antes de aprobar.
- **Comprobante PDF tipo factura/entrega (`D14`):** Habilitar al aprobar la orden un botón de descarga/impresión de comprobante PDF con el detalle completo del préstamo y espacio de firmas.