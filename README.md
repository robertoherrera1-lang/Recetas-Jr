# Recetas Jr

Aplicación de recetas de cocina construida con **Ionic 9 + Angular 22 + Capacitor 9**. El objetivo es presentar un catálogo de recetas y demostrar las integraciones solicitadas en la revisión por pares.

## Funcionalidades incluidas

- Catálogo de recetas con búsqueda por nombre y categoría.
- Favoritos administrados mediante un reducer de **NgRx Store** (patrón Redux).
- **Firebase Cloud Messaging**: solicitud de permisos, visualización del token FCM y recepción de notificaciones en primer plano mediante Toast.
- **Social Share** con `@capacitor/share`: compartir contenido de texto y una fotografía capturada.
- **Camera** con `@capacitor/camera`: captura mediante `Camera.takePhoto()`.
- **Google Maps** con el plugin oficial `@capacitor/google-maps` y tres marcadores de ejemplo.
- Pruebas unitarias **Jasmine + Karma**, con salida **JUnit XML**.
- Pruebas funcionales automatizadas con **Cypress** y flujo de integración continua en GitHub Actions.

## Requisitos locales

- Node.js 24.15.0 o superior (compatible con Angular 22 y las dependencias de Capacitor/Firebase).
- npm.
- Chrome o Chromium para ejecutar las pruebas Karma y Cypress.
- Credenciales propias de Firebase y Google Maps para habilitar esas integraciones.

## Instalar y trabajar con el código

```bash
npm install
npm start
```

La aplicación web se sirve normalmente en `http://localhost:4200`.

## Pruebas automatizadas

Pruebas unitarias:

```bash
npm run test:unit
```

El reporter JUnit escribe el archivo en `reports/junit/junit.xml`.

Pruebas funcionales: inicia primero la aplicación en una terminal y después ejecuta:

```bash
npm start
npm run test:functional
```

El workflow `.github/workflows/ci.yml` automatiza la instalación, compilación, pruebas unitarias, reporte JUnit y pruebas funcionales en cada push o pull request a `main`. El reporte JUnit se publica como artefacto de la ejecución.

## Configurar Firebase y Google Maps

1. Sigue [FIREBASE_SETUP.md](FIREBASE_SETUP.md) y reemplaza los valores de `src/environments/environment.ts` y `public/firebase-messaging-sw.js` con los datos de tu proyecto Firebase.
2. Sigue [GOOGLE_MAPS_SETUP.md](GOOGLE_MAPS_SETUP.md) y coloca las claves propias de Google Maps siguiendo las restricciones por plataforma.
3. Usa credenciales propias. Los archivos sensibles de las plataformas nativas están excluidos de Git.

## Cámara y compartir

La captura utiliza `Camera.takePhoto()` del plugin oficial. La acción de compartir texto e imágenes usa `@capacitor/share`. En Web, la disponibilidad de cámara y Web Share depende del soporte del navegador y de HTTPS; las capacidades nativas requieren agregar y sincronizar una plataforma Capacitor.

## Alcance de esta entrega

Esta entrega prepara el código fuente, la configuración y las pruebas automatizadas. **No incluye un APK ni requiere compilar, instalar o abrir una aplicación Android para esta revisión.** La carpeta nativa Android/iOS se agrega únicamente cuando se necesite ejecutar los plugins en un dispositivo o emulador.

## Estructura principal

```text
src/
  app/
    data/                 # Datos de recetas de ejemplo
    models/               # Interfaces
    pages/
      home/               # Catálogo, cámara, compartir y Firebase
      map/                # Plugin Google Maps y marcadores
    services/             # Firebase Messaging
    state/                # Reducer NgRx y pruebas Jasmine
  environments/           # Configuración local de credenciales
public/
  firebase-messaging-sw.js
cypress/e2e/              # Pruebas funcionales
.github/workflows/        # Automatización CI y reporte JUnit
```
