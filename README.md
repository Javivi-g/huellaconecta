# HuellaConecta

App móvil para adopción de mascotas. Las personas buscan perros y gatos disponibles y envían una solicitud; el administrador publica las mascotas y revisa las solicitudes desde la misma app.

**Ionic 8 · Angular 20 · TypeScript · Firebase (Auth y Firestore) · Capacitor (Android)**

| Inicio | Mascotas | Detalle | Solicitudes (admin) |
|---|---|---|---|
| ![Pantalla de inicio](docs/img/inicio.png) | ![Listado con buscador y filtros](docs/img/mascotas.png) | ![Detalle de una mascota](docs/img/detalle.png) | ![Solicitudes recibidas](docs/img/solicitudes.png) |

> Proyecto académico del ramo Computación Web y Móvil, UTEM (abril de 2026). Las capturas usan datos e ilustraciones de ejemplo.

## Qué permite hacer

**Cualquier persona**

- Ver las mascotas disponibles y su detalle.
- Buscar por nombre y filtrar por perros o gatos.

**Usuario con sesión iniciada**

- Enviar una solicitud de adopción con validación de correo y teléfono.

**Administrador**

- Agregar, editar y eliminar mascotas, con foto desde la cámara o la galería.
- Revisar las solicitudes recibidas.

## Cómo funciona

- **Datos en tiempo real:** el listado se actualiza solo cuando cambia Firestore, y la búsqueda y el filtro se combinan con RxJS.
- **Roles:** el rol se guarda en la colección `usuarios`. `authGuard` pide iniciar sesión y `adminGuard` pide rol de administrador.
- **Reglas de Firestore:** ocultar botones no basta para proteger datos. El archivo [`firestore.rules`](firestore.rules) define quién puede leer y escribir en cada colección.

| Colección | Contenido |
|---|---|
| `mascotas` | Nombre, especie, edad, descripción e imagen |
| `solicitudes` | Datos de quien quiere adoptar y mascota elegida |
| `usuarios` | Rol de cada usuario, por ejemplo `admin` |

## Ejecutar el proyecto

Necesitas Node.js 22 y un proyecto de Firebase con Authentication (correo y contraseña) y Firestore.

```bash
npm install
npm start        # abre http://localhost:4200
```

Para usar tu propio Firebase, cambia los datos en `src/environments/environment.ts` y `environment.prod.ts`, y publica las reglas de `firestore.rules`.

### En Android

Necesitas Android Studio.

```bash
npm run build
npx cap sync android
npx cap open android
```

### Pruebas

```bash
npm test
npm run lint
```

Las pruebas cubren los permisos de administrador y la búsqueda con filtros.

## Estructura

```
src/app/
  home/               inicio
  mascotas/           listado, búsqueda y filtros
  detalle-mascota/    información de una mascota
  solicitud/          formulario de adopción
  pages/              login y pantallas de administración
  guards/             control de acceso por sesión y rol
  services/           conexión con Firebase
  models/             tipos de datos
android/              proyecto nativo generado con Capacitor
```

## Por mejorar

- Registro de usuarios desde la app. Hoy las cuentas se crean en la consola de Firebase.
- Cambiar el estado de una solicitud (aprobada o rechazada).
- Guardar las fotos en Firebase Storage en lugar de Firestore.

## Autor

Javier Guerra
