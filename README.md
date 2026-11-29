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
| `formulario-firebase/` | **Versión final.** Ejercicios 1, 2 y 3 juntos: login, formulario y carrito, con Bootstrap. |
| `apk/` | APK generado con Cordova: `app-release-firmado.apk` (firmado) y `app-debug.apk`. |

## Tecnologías

- React 19 y Vite
- Bootstrap 5
- simple-react-validator (validaciones del formulario)
- Firebase: Authentication (correo y contraseña) y Firestore Database
- Apache Cordova (Android) y Gradle para generar el APK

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

La app queda en `http://localhost:5173/` (o el siguiente puerto libre que indique Vite).

Para generar la versión de producción:

```bash
npm run build
```

Los archivos quedan en `formulario-firebase/dist/`.

## Configuración de Firebase

La configuración está en `formulario-firebase/src/firebase.js`. Para usar tu propio proyecto:

1. Crea un proyecto en Firebase Console y registra una app web.
2. Reemplaza los valores de `firebaseConfig` con los de tu app.
3. En **Authentication**, activa el método **Correo electrónico/contraseña**.
4. En **Firestore Database**, crea la base de datos.
5. Si publicas la página, agrega tu dominio en Authentication, Settings, **Authorized domains**.

Las reglas de Firestore se dejaron en modo de prueba. Para un uso real, exige sesión iniciada:

```
allow read, write: if request.auth != null;
```

## Despliegue en Netlify

Configuración usada al importar el repositorio:

- **Base directory:** `formulario-firebase`
- **Build command:** `npm run build`
- **Publish directory:** `formulario-firebase/dist`

## Generar el APK (Cordova)

Requisitos: JDK 17 o superior, Android SDK con la plataforma 36, Gradle y Cordova.

> Cordova falla si la ruta del proyecto tiene tildes o caracteres especiales. Crea el proyecto Cordova en una ruta simple, por ejemplo `C:\dev\cordova-app`.

```bash
cordova create cordova-app com.carrito.formulario FormularioFirebase
cd cordova-app
npm install cordova-android --save-dev
cordova platform add android

# Copiar el build de la web dentro de www/
#   (el contenido de formulario-firebase/dist/)

# APK de depuración
cordova build android

# APK de release firmado
keytool -genkey -v -keystore carrito.keystore -alias carrito -keyalg RSA -keysize 2048 -validity 10000
cordova build android --release --buildConfig=build.json -- --packageType=apk
```

`build.json` indica el keystore, el alias y las contraseñas. No se sube al repositorio, igual que el keystore.

Para instalar en un celular con depuración USB activada:

```bash
adb install -r app-release-firmado.apk
```

## Notas

- `vite.config.js` usa `base: './'` para que las rutas funcionen dentro de Cordova.
- El keystore y `build.json` están en `.gitignore`. Guarda una copia del keystore: sin él no se pueden publicar actualizaciones firmadas con la misma clave.
