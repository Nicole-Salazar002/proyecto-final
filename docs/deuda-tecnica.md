# Registro de deuda técnica — COCOA Reserva

- **Última actualización:** 2 de diciembre de 2026 (Avance #3)
- **Equipo:** Ricardo Quezada, Nicole Salazar
- **Plan de cierre:** Entrega final del 16 de diciembre de 2026

Este documento detalla los atajos arquitectónicos implementados en el prototipo funcional (`client/`) para validar los flujos principales con el cliente, así como los ajustes pendientes derivados de la sesión de validación del 2 de diciembre.

---

## 1. Atajos técnicos en el prototipo actual (`client/src/`)

| ID | Área | Atajo tomado en el código | Archivos involucrados | Plan de resolución (16 dic 2026) |
| --- | --- | --- | --- | --- |
| `DT-01` | Persistencia de datos | Toda la información de reservas, usuarios e inventario se almacena en memoria y `localStorage` del navegador. Los cambios no se sincronizan entre distintos dispositivos. | `client/src/lib/store.jsx` | Migrar el estado a base de datos PostgreSQL (Supabase) con consultas y actualizaciones en tiempo real. |
| `DT-02` | Autenticación y sesiones | El acceso valida contra cuentas estáticas de prueba e incluye botones de inicio rápido por rol (`Estudiante`, `Profesor`, `Admin`), sin tokens JWT ni flujo real de activación/recuperación de clave por correo. | `client/src/pages/Login.jsx`, `client/src/data/seed.js` | Implementar autenticación institucional con manejo real de sesiones y recuperación de contraseña. |
| `DT-03` | Catálogo e imágenes | Los 30 productos, 100 unidades y 5 kits están cargados como arreglos estáticos en JavaScript y las fotos se sirven localmente desde `public/catalogo/`. | `client/src/data/catalog.js`, `client/public/catalogo/` | Persistir el catálogo en tablas relacionales y alojar las fotografías en almacenamiento en la nube. |
| `DT-04` | Correos y tareas programadas | Las notificaciones por correo electrónico se simulan mediante alertas visuales en pantalla (`toasts`). No se envían correos reales ni existen procesos automáticos (`10 min` antes del retiro, `30 min` de retraso o expiración de órdenes pendientes). | `client/src/lib/store.jsx` | Integrar servicio transaccional (Resend / SMTP institucional) y tareas programadas (`cron jobs`). |
| `DT-05` | Comprobantes PDF | Al aprobar una solicitud en administración o ver el detalle de una reserva aprobada, todavía no se genera ni descarga un archivo `.pdf` imprimible tipo factura / hoja de entrega. | `client/src/pages/admin/RequestDetail.jsx`, `client/src/pages/ReservationDetail.jsx` | Implementar generación de PDF descargable (`jspdf` / plantilla de hoja de entrega) al aprobar el pedido. |
| `DT-06` | Exportación semestral a Excel | La vista de reportes muestra indicadores en pantalla, pero aún no exporta los registros a un archivo `.xlsx`. | `client/src/pages/admin/Reports.jsx` | Integrar librería `xlsx` (SheetJS) para descargar el reporte semestral filtrado. |
| `DT-07` | Calendario de feriados y expiración de carrito | El motor de fechas bloquea automáticamente sábados y domingos, pero aún no tiene un gestor editable de feriados académicos ni temporizador est