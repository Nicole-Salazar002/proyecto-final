# AGENTS.md — Reglas del proyecto para el agente (COCOA Reserva)

Este archivo define el stack tecnológico, la arquitectura del repositorio, los comandos de ejecución y el flujo de trabajo obligatorio para cualquier cambio asistido por agentes en **COCOA Reserva**.

---

## 1. Stack tecnológico

- **Frontend actual (Prototipo Avance #3):** React + Vite (`client/`), React Router DOM, estado reactivo centralizado con persistencia en `localStorage` (`client/src/lib/store.jsx`), CSS modular con variables de diseño institucionales (`client/src/styles.css`).
- **Catálogo de referencia:** Basado en `catalogo_demo_estudiantes` (30 productos, 100 unidades numeradas, 5 kits e imágenes locales en `client/public/catalogo/`).
- **Stack objetivo para entrega final (16 de diciembre de 2026):**
  - Persistencia en base de datos relacional / Supabase (PostgreSQL) con autenticación institucional.
  - Generación de comprobantes PDF en cliente/servidor (`jspdf` / plantilla imprimible tipo factura).
  - Exportación de reportes semestrales a Excel (`xlsx` / SheetJS).
  - Envío de correos transaccionales (Resend / SMTP institucional).

---

## 2. Estructura del repositorio

```text
├── AGENTS.md                  # Reglas y convenciones del proyecto para el agente
├── DESIGN.md                  # Sistema de diseño, paleta de colores, tipografía y componentes
├── README.md                  # Información general del equipo e instrucciones de ejecución
├── .gitignore                 # Excluye node_modules, dist y docs/fuentes/
├── client/                    # Aplicación web frontend (React + Vite)
│   ├── public/catalogo/       # Imágenes públicas del catálogo demo
│   └── src/
│       ├── components/        # Layout, Icon y primitivas de UI
│       ├── data/              # Catálogo inicial (catalog.js) y datos semilla (seed.js)
│       ├── lib/               # Estado global (store.jsx), disponibilidad (availability.js), fechas (dates.js), i18n
│       └── pages/             # Vistas de estudiante y vistas de administrador (pages/admin/)
└── docs/
    ├── prd/prd.md             # Documento de Requisitos del Producto (fuente de verdad)
    ├── backlog/               # Historias de usuario por épica con criterios DADO / CUANDO / ENTONCES
    ├── specs/                 # Especificaciones técnicas por funcionalidad implementada
    ├── diseno/brand-board.html# Tablero visual de marca COCOA / USFQ
    ├── visitas/2026-12-02.md  # Registro oficial de validación con el cliente
    ├── deuda-tecnica.md       # Registro de atajos técnicos y pendientes para entrega final
    └── fuentes/               # Archivos originales del cliente (IGNORADO en Git)