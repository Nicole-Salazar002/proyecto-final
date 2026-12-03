# Spec 05 · Administración de inventario, usuarios y reportes

- **Historias vinculadas:** `HU-1.3`, `HU-2.4`, `HU-4.3`
- **Archivos en código:** `client/src/pages/admin/Dashboard.jsx`, `client/src/pages/admin/Inventory.jsx`, `client/src/pages/admin/Users.jsx`, `client/src/pages/admin/Reports.jsx`, `client/src/data/seed.js`

## 1. Objetivo
Proveer herramientas administrativas para el control físico del catálogo, gestión de usuarios sancionados y visualización de métricas operativas de la bodega.

## 2. Flujo y comportamiento implementado
1. **Panel resumen (`Dashboard.jsx`):**
   - Muestra conteo rápido de solicitudes pendientes, entregas programadas del día, préstamos activos y equipos en mantenimiento.
2. **Inventario (`Inventory.jsx`):**
   - Lista productos, kits y unidades numeradas con sus estados operativos (`Disponible`, `Reservado`, `En mantenimiento`, `Dañado`, `Extraviado`).
   - Permite registrar nuevos equipos en el catálogo y cambiar el estado operativo de cualquier unidad.
3. **Usuarios (`Users.jsx`):**
   - Segmenta cuentas en `Estudiantes`, `Profesores` y `Administradores`.
   - Muestra reservas activas por persona, indicador de confiabilidad, contador de incidentes y toggle de bloqueo por 2 semanas (`14 días`).
4. **Reportes (`Reports.jsx`):**
   - Muestra resumen general de reservas por estado, equipos con mayor rotación e historial de cancelaciones/incidentes.

## 3. Ajuste pendiente para entrega final (`HU-4.3`)
- Implementar la exportación real de la tabla de reportes a archivo Excel (`.xlsx`) desde `Reports.jsx`.