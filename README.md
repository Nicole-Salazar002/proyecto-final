# COCOA Reserva

Plataforma web *mobile-first* para la gestión y reserva autónoma de equipos audiovisuales y espacios físicos del Colegio de Comunicación y Artes Contemporáneas (COCOA) de la USFQ.

## Equipo
* Ricardo Quezada
* Nicole Salazar

## Documentación del proyecto
* [PRD — Requisitos del Producto](docs/prd/PRD.md)
* [Sistema de Diseño (`DESIGN.md`)](DESIGN.md)
* [Brand Board visual](docs/diseno/brand-board.html)
* [Catálogo visual depurado para el prototipo](docs/catalogo_demo_estudiantes/README.md)

## Prototipo funcional

El prototipo navegable está en [`client/`](client/) y usa Vite + React 19 + JavaScript. `localStorage` funciona como backend simulado y el catálogo visual se sirve desde `client/public/catalogo/`.

```bash
cd client
npm install
npm run dev
```

Abre `http://localhost:5173`. En la pantalla de acceso puedes entrar como **Estudiante** o **Administrador** con los botones de demostración. Para reiniciar los datos, usa **Reset** en la barra lateral administrativa o en el menú de usuario.

Alcance del 2 de diciembre: flujo completo de reserva y aprobación manual desde el panel administrativo. Los recordatorios programados, el comprobante PDF, el reporte Excel y la administración avanzada quedan para la entrega final.

Referencia visual: [Prototipo COCOA Reserva en Figma Make](https://www.figma.com/make/dxNCNWkisveye6YOfzDb4I/Prototipo-COCOA-Reserva?p=f).
