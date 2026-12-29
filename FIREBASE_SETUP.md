# Configuración de Firebase Cloud Messaging

La aplicación muestra el token FCM y presenta un Toast cuando recibe una notificación mientras está abierta. Las credenciales deben pertenecer a tu propio proyecto Firebase.

## 1. Crear el proyecto y registrar la aplicación web

1. Entra a [Firebase Console](https://console.firebase.google.com/) y crea un proyecto.
2. En la configuración del proyecto, registra una aplicación Web.
3. Copia la configuración Web y sustituye los valores `REEMPLAZA_...` del objeto `firebase` en `src/environments/environment.ts`.
4. Sustituye los mismos valores en `public/firebase-messaging-sw.js`. El service worker debe usar el mismo proyecto.

## 2. Generar la clave VAPID para Web

1. Abre **Configuración del proyecto → Cloud Messaging**.
2. En la configuración Web, genera o consulta el par de claves de certificados Web Push.
3. Copia la clave pública en `environment.firebase.vapidKey`.
4. Sirve la aplicación mediante HTTPS en el despliegue. Para desarrollo local, `localhost` se considera un contexto seguro en navegadores compatibles.

## 3. Obtener y probar el token

1. Abre Recetas Jr en un navegador compatible o dispositivo configurado.
2. En **Notificaciones**, pulsa **Obtener token Firebase** y concede el permiso.
3. Copia el token FCM que aparece en pantalla.
4. En Firebase Console, abre Cloud Messaging y crea una notificación de prueba dirigida al token del dispositivo.
5. Con la aplicación abierta, el mensaje entrante se presenta mediante un Toast de Ionic. En Web, el service worker también gestiona notificaciones en segundo plano.

## 4. Configuración Android (cuando se agregue la plataforma nativa)

1. Registra una aplicación Android con el identificador `com.robertoherrera.recetasjr`.
2. Descarga el archivo `google-services.json`.
3. Colócalo en `android/app/google-services.json` después de crear la plataforma Android.
4. Ejecuta `npx cap sync android` para sincronizar el plugin de mensajería.
5. Mantén deshabilitada la opción Firebase Installation IDs en Android si la evidencia académica requiere el **token FCM tradicional** obtenido con `getToken()`.

El repositorio ignora `google-services.json` y no debe subirse al control de versiones. No uses credenciales de servicio, llaves privadas ni archivos de otra persona.

## Nota sobre plataformas

El código selecciona Firebase JavaScript SDK para Web y el plugin `@capacitor-firebase/messaging` para Android/iOS. La recepción en primer plano se muestra con Toast. La entrega en segundo plano depende de la plataforma, los permisos y la configuración real de Firebase.
