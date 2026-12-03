# Épica 2 · Catálogo inteligente (Kits y Equipos) y disponibilidad horaria

- **PRD:** §3.3, §3.4, §3.11 · **Reglas:** R3, R4, R5, R6, R13 · **Decisiones:** D3, D4, D7, D11, D12, D15

## HU-2.1 · Selección y edición rápida de fechas y horas de préstamo
**Como** estudiante o profesor  
**Quiero** definir y modificar las fechas y horas de retiro y devolución en formato 24 h (bloques de 30 min) directamente en el catálogo y en el carrito  
**Para** verificar disponibilidad real con la menor cantidad de clics posible.

- **DADO** que el usuario selecciona un rango horario de lunes a viernes entre `08:30` y `17:20` (último retiro `17:00`)  
  **CUANDO** aplica o edita las fechas en la cabecera de `/catalogo` o dentro de `/carrito`  
  **ENTONCES** la disponibilidad de kits, unidades numeradas y espacios se recalcula al instante considerando reservas aprobadas y el margen técnico de 30 minutos entre préstamos.
- **DADO** que el usuario intenta seleccionar un fin de semana o una hora fuera de rango operativo (salvo ítems con horario extendido hasta `04:00`)  
  **CUANDO** valida el selector horario  
  **ENTONCES** el sistema bloquea los horarios inválidos y muestra una indicación clara del horario permitido.

## HU-2.2 · Exploración separada de Kits y Catálogo individual con buscador
**Como** estudiante o profesor  
**Quiero** explorar por separado las secciones **Reservar Kits** y **Reservar Catálogo** y filtrar por nombre o categoría  
**Para** encontrar rápidamente paquetes armados o equipos individuales sin confusión.

- **DADO** que el usuario ingresa a `/catalogo` con un rango horario activo  
  **CUANDO** navega por la pantalla principal  
  **ENTONCES** visualiza de forma diferenciada la sección **Reservar Kits** (con su lista de componentes incluidos) y la sección **Reservar Catálogo** (equipos individuales agrupados por modelo y espacios físicos).
- **DADO** que el usuario escribe un término en el buscador (ej. `Sony`, `grabadora`, `trípode`)  
  **CUANDO** filtra el catálogo  
  **ENTONCES** se muestran únicamente los kits o equipos coincidentes que estén operativos, ocultando automáticamente ítems en estado `En mantenimiento / reparación`, `Dañado` o `Extraviado`.

## HU-2.3 · Selección de unidades numeradas y espacios exclusivos
**Como** estudiante o profesor  
**Quiero** elegir una unidad específica numerada (`#01`, `#02`, etc.) dentro de un modelo disponible y reservar espacios habilitados para mi rol  
**Para** asegurar exactamente el equipo que necesito retirar en bodega.

- **DADO** que un equipo tiene múltiples unidades físicas registradas  
  **CUANDO** el usuario abre su tarjeta en `/catalogo`  
  **ENTONCES** visualiza qué unidades están libres (`#01`, `#02`) y cuáles están ocupadas (`Reservado`) en el rango elegido, pudiendo añadir únicamente las unidades libres al carrito.
- **DADO** que un espacio físico está marcado como `solo_profesores` (ej. *Sala de Editores*)  
  **CUANDO** un estudiante consulta el catálogo  
  **ENTONCES** el espacio muestra la restricción de perfil docente y no permite agregarlo al carrito estudiantil.

## HU-2.4 · Gestión administrativa de inventario y estados operativos
**Como** administrador de Bodega COCOA  
**Quiero** crear nuevos equipos o kits, actualizar sus fotografías y cambiar el estado operativo de cada unidad (`Disponible`, `En mantenimiento`, `Dañado`, `Extraviado`)  
**Para** mantener el catálogo sincronizado con el estado físico de la bodega.

- **DADO** que el administrador accede a `/admin/inventario`  
  **CUANDO** registra un nuevo equipo con sus unidades o cambia una unidad existente a `En mantenimiento` o `Dañado`  
  **ENTONCES** el cambio se guarda en el inventario y dicha unidad deja de mostrarse como disponible para los estudiantes.