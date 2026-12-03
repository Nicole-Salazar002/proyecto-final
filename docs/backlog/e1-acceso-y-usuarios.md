# Épica 1 · Acceso institucional y gestión de usuarios

- **PRD:** §3.1, §3.2, §3.8, §3.12 · **Reglas:** R1, R2, R11 · **Decisiones:** D1, D6, D9, D10

## HU-1.1 · Inicio de sesión institucional cerrado
**Como** estudiante, profesor o administrador de COCOA  
**Quiero** iniciar sesión únicamente con mi correo institucional habilitado (`@estud.usfq.edu.ec` o `@usfq.edu.ec`) y contraseña  
**Para** acceder de forma segura a reservas o administración sin cuentas genéricas ni registros públicos.

- **DADO** que un usuario tiene una cuenta institucional activa creada por administración  
  **CUANDO** ingresa su correo institucional y contraseña válidos en `/login`  
  **ENTONCES** el sistema inicia su sesión y lo redirige a `/catalogo` (si es estudiante o profesor) o a `/admin` (si es administrador).
- **DADO** que una persona intenta ingresar con un correo no institucional o no registrado  
  **CUANDO** envía el formulario de acceso  
  **ENTONCES** el sistema rechaza el ingreso con un mensaje claro de error y no ofrece enlace de auto-registro público.

## HU-1.2 · Cambio de idioma Español / Inglés (ES / EN)
**Como** estudiante de intercambio o miembro de COCOA  
**Quiero** alternar el idioma de toda la interfaz entre español e inglés en cualquier momento  
**Para** comprender los estados de reserva, horarios y reglas sin ambigüedad.

- **DADO** que el usuario navega en cualquier pantalla de la aplicación (en español por defecto)  
  **CUANDO** pulsa el selector de idioma `ES / EN` en la barra superior  
  **ENTONCES** todos los textos, etiquetas de estado, botones y mensajes se actualizan inmediatamente al idioma elegido manteniendo su sesión y carrito intactos.

## HU-1.3 · Gestión de cuentas, incidentes y bloqueos (Admin)
**Como** administrador de Bodega COCOA (`Bodega COCOA` o `Luis Daniel`)  
**Quiero** visualizar los usuarios segmentados por rol, revisar su confiabilidad e historial de incidentes, crear perfiles institucionales y aplicar o levantar bloqueos de 2 semanas  
**Para** mantener control de acceso y sancionar devoluciones tardías.

- **DADO** que el administrador accede a `/admin/usuarios`  
  **CUANDO** filtra por rol (`Estudiantes`, `Profesores`, `Administradores`) o selecciona un perfil  
  **ENTONCES** visualiza sus reservas activas, nivel de confiabilidad, contador de incidentes y estado de bloqueo.
- **DADO** que un estudiante incurre en devolución tardía mayor a 30 minutos o daño  
  **CUANDO** el administrador registra un incidente o activa el bloqueo de 2 semanas (`14 días`)  
  **ENTONCES** el perfil queda marcado como `Bloqueado` y el sistema impide que envíe nuevas solicitudes mientras dure la sanción.