/*
 * Firebase Messaging Service Worker.
 * Sustituye REEMPLAZA_* por la configuración Web de TU proyecto Firebase.
 * Mantén los mismos valores en src/environments/environment.ts.
 */
importScripts('https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'REEMPLAZA_CON_TU_FIREBASE_API_KEY',
  authDomain: 'REEMPLAZA_CON_TU_PROYECTO.firebaseapp.com',
  projectId: 'REEMPLAZA_CON_TU_PROJECT_ID',
  storageBucket: 'REEMPLAZA_CON_TU_STORAGE_BUCKET',
  messagingSenderId: 'REEMPLAZA_CON_TU_MESSAGING_SENDER_ID',
  appId: 'REEMPLAZA_CON_TU_FIREBASE_APP_ID'
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'Recetas Jr';
  const options = {
    body: payload.notification?.body || 'Tienes una nueva notificación.',
    icon: '/favicon.ico',
    data: payload.data || {}
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';
  event.waitUntil(clients.openWindow(targetUrl));
});
