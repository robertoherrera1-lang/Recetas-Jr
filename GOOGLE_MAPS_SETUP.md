# Configuración de Google Maps con Capacitor

Recetas Jr utiliza el plugin oficial `@capacitor/google-maps` para renderizar el mapa y agregar marcadores. Las claves deben pertenecer a tu propia cuenta de Google Cloud.

## 1. Crear el proyecto y las claves

1. Abre [Google Cloud Console](https://console.cloud.google.com/).
2. Crea o selecciona un proyecto y configura la facturación requerida por Google Maps Platform.
3. Habilita las APIs que correspondan a las plataformas que vas a usar:
   - **Maps JavaScript API** para Web.
   - **Maps SDK for Android** para Android.
   - **Maps SDK for iOS** para iOS.
4. Crea claves de API propias. Es preferible separar las claves Web, Android e iOS, aplicar restricciones por plataforma y limitar cada clave a las APIs necesarias.

## 2. Configurar Web

1. En **APIs y servicios → Credenciales**, crea una clave para Web.
2. Restringe la clave por los dominios donde se publique la aplicación y por **Maps JavaScript API**.
3. Copia esa clave en `googleMapsApiKey` de `src/environments/environment.ts`.
4. El código entrega la clave a `GoogleMap.create()` al inicializar el componente `capacitor-google-map`.

## 3. Configurar Android (cuando se agregue la plataforma nativa)

En `android/app/src/main/AndroidManifest.xml`, dentro de `<application>`, configura la clave Android:

```xml
<meta-data
    android:name="com.google.android.geo.API_KEY"
    android:value="TU_GOOGLE_MAPS_ANDROID_API_KEY" />
```

Restringe esa clave por el nombre de paquete y la huella SHA-1 correspondiente.

## 4. Configurar iOS (cuando se agregue la plataforma nativa)

Agrega la inicialización del SDK de Google Maps en el punto de entrada nativo de iOS, usando la clave iOS de tu proyecto y siguiendo la guía vigente del plugin. Restringe la clave por el identificador de la aplicación.

## 5. Marcadores

Al abrir la sección **Mapa de recetas**, el proyecto crea el mapa y agrega marcadores de referencia en Ciudad de México, Puebla y Oaxaca. Son ubicaciones demostrativas, no restaurantes reales.

La integración nativa requiere que las plataformas Capacitor estén creadas y sincronizadas. Esta configuración no implica generar un APK para la revisión de código.
