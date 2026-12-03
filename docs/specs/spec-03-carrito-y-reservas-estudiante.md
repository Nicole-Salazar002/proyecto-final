# Spec 03 · Carrito multi-ítem y gestión de reservas del estudiante

- **Historias vinculadas:** `HU-3.1`, `HU-3.2`
- **Archivos en código:** `client/src/pages/Cart.jsx`, `client/src/pages/Confirmation.jsx`, `client/src/pages/MyReservations.jsx`, `client/src/pages/ReservationDetail.jsx`, `client/src/lib/store.jsx`

## 1. Objetivo
Permitir armar solicitudes multi-ítem con notas, enviar órdenes sin ambigüedad de estado y consultar o cancelar reservas propias.

## 2. Flujo y comportamiento implementado
1. **Carrito multi-ítem (`Cart.jsx`):**
   - Almacena múltiples unidades numeradas, kits y espacios en `store.jsx` asociados al rango horario activo.
   - Incluye campo de notas / motivo académico del préstamo y botón para vaciar o quitar artículos individuales.
   - Verifica si la cuenta del usuario está bloqueada antes de permitir el envío.
2. **Confirmación explícita (`Confirmation.jsx`):**
   - Tras enviar el carrito, crea la orden con estado `pending` (**Pendiente de aprobación**) y muestra el código de reserva con el aviso explícito de esperar confirmación por correo antes de acudir a bodega.
3. **Historial y detalle (`MyReservations.jsx` y `ReservationDetail.jsx`):**
   - Lista las reservas del usuario organizadas por estado (`Pendiente de aprobación`, `Aprobada`, `En curso`, `Devuelta`, `Rechazada`, `Cancelada`).
   - Habilita el botón **Cancelar reserva** mientras el estado sea `pending` o `approved` y falte más de `1 hora` para la hora de retiro (`R10`), registrando el motivo `Cancelada por usuario`.

## 3. Ajuste pendiente tras visita del 2 de diciembre (`D12`)
- Permitir modificar las fechas y horas de retiro/devolución directamente dentro de `Cart.jsx`, revalidando disponibilidad de los ítems seleccionados antes de confirmar.