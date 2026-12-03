# Spec 02 · Catálogo, motor de disponibilidad horaria y selección de unidades

- **Historias vinculadas:** `HU-2.1`, `HU-2.2`, `HU-2.3`
- **Archivos en código:** `client/src/pages/BookingDates.jsx`, `client/src/pages/Catalog.jsx`, `client/src/lib/availability.js`, `client/src/lib/dates.js`, `client/src/data/catalog.js`

## 1. Objetivo
Calcular en tiempo real la disponibilidad de kits, equipos individuales numerados y espacios físicos según el rango de fechas/horas elegido, ocultando unidades no operativas.

## 2. Lógica implementada (`availability.js` y `dates.js`)
1. **Validación de horarios operativos:**
   - Bloques de 30 minutos en formato 24 h (`08:30` a `17:20`, último inicio `17:00`) de lunes a viernes, excluyendo sábados y domingos.
   - Soporte para excepción horaria extendida hasta `04:00` en ítems configurados con `extendedHours: true`.
2. **Detección de traslapes con margen técnico:**
   - Para cada unidad física (`stock_items`), verifica si existe alguna reserva en estado `approved` o `in_progress` cuyo intervalo `[start - 30min, end + 30min]` se solape con el rango solicitado.
   - Las reservas en `pending` no bloquean disponibilidad en el catálogo hasta ser aprobadas (`R9`).
3. **Filtrado de inventario operativo:**
   - Oculta automáticamente del listado disponible los ítems o unidades cuyo estado sea `maintenance`, `damaged` o `lost` (`D15`).
4. **Vista de catálogo (`Catalog.jsx`):**
   - Buscador por texto en tiempo real y filtro por categoría.
   - Modal/selector de unidades numeradas (`#01`, `#02`, etc.) mostrando cuáles están libres y cuáles ocupadas.

## 3. Ajuste pendiente tras visita del 2 de diciembre (`D11` y `D12`)
- **Separación visual (`D11`):** Dividir el renderizado actual de `Catalog.jsx` en dos secciones explícitas: **Reservar Kits** (`type === 'kit'`) y **Reservar Catálogo** (equipos individuales y espacios).
- **Edición inline de fechas (`D12`):** Integrar los controles de fecha/hora directamente en la cabecera de `Catalog.jsx` (y en `Cart.jsx`) para eliminar la dependencia obligatoria de navegar hacia atrás a `BookingDates.jsx`.