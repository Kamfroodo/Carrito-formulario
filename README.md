# Carrito de Productos y Formulario con Firebase

Proyecto de la asignatura **Programación de Componentes**. Incluye tres ejercicios hechos con React:

1. Lista de productos con carrito.
2. Formulario con validaciones que guarda en Firebase Firestore.
3. Estilos con Bootstrap, login con Firebase Auth y exportación a APK con Cordova.

- **Página publicada:** https://carrito-formulario.netlify.app/
- **Repositorio:** https://github.com/Kamfroodo/Carrito-formulario

## Estructura

| Carpeta | Contenido |
|---|---|
| `carrito-productos/` | Ejercicio 1 por separado: carrito con estilos básicos. |
| `formulario-firebase/` | Ejercicios 1, 2 y 3 juntos: login, formulario y carrito, con Bootstrap. |
| `apk/` | APK generado con Cordova: `app-release-firmado.apk` (firmado) y `app-debug.apk`. |

## Funcionalidades

**Ejercicio 1 – Carrito**
- `ListaProductos` (componente de clase, padre) guarda el arreglo de productos y el estado del carrito con `this.setState`.
- `Producto` (componente de clase, hijo) muestra nombre, precio y el botón "Agregar".
- Padre → hijo: los datos del producto se envían por `props`.
- Hijo → padre: el hijo llama al callback `onAgregar` al hacer clic.
- Los productos se listan con `.map()` y una `key`.

**Ejercicio 2 – Formulario**
- Campos: nombre, correo, edad y mensaje.
- Validaciones con `simple-react-validator`: obligatorio, correo válido, edad numérica y largo mínimo, con mensajes en español.
- Los datos válidos se guardan en la colección `formularios` de Firestore.

**Ejercicio 3 – Estilos, Auth y APK**
- Interfaz estilizada con Bootstrap.
- Registro e inicio de sesión con Firebase Auth. Sin sesión iniciada no se muestra el formulario.
- Navegación entre las pantallas **Formulario** y **Carrito**.
- Exportación a APK con Cordova, firmado con un keystore propio.
- **Pendiente:** Firebase Storage. Requiere el plan Blaze de Firebase, por lo que no se activó.

## Cómo ejecutarlo

Requisitos: Node.js 20 o superior y npm.

```bash
cd formulario-firebase
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente `http://localhost:5173/`). Para el Ejercicio 1 por separado, usa la carpeta `carrito-productos` con los mismos comandos.

Para generar la versión de producción: `npm run build` (los archivos quedan en `dist/`).
