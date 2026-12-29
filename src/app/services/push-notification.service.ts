import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { FirebaseMessaging } from '@capacitor-firebase/messaging';
import { ToastController } from '@ionic/angular';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PushNotificationService {
  private listenersReady = false;
  private currentToken: string | null = null;

  constructor(private readonly toastController: ToastController) {}

  async requestPermissionAndGetToken(): Promise<string> {
    if (Capacitor.getPlatform() === 'web') {
      return this.configureWebMessaging();
    }

    const currentPermission = await FirebaseMessaging.checkPermissions();
    const permission = currentPermission.receive === 'granted'
      ? currentPermission
      : await FirebaseMessaging.requestPermissions();

    if (permission.receive !== 'granted') {
      throw new Error('No se concedió permiso para recibir notificaciones.');
    }

    if (!this.listenersReady) {
      await FirebaseMessaging.addListener('notificationReceived', (event) => {
        void this.presentToast(
          event.notification.title || 'Nueva notificación',
          event.notification.body || 'Tienes una actualización en Recetas Jr.'
        );
      });
      this.listenersReady = true;
    }

    // Se solicita el token FCM tradicional para enviar mensajes de prueba desde Firebase Console.
    // No habilites Firebase Installation IDs en Android si la rúbrica pide mostrar un token FCM.
    const result = await FirebaseMessaging.getToken();
    this.currentToken = result.token;
    return result.token;
  }

  private async configureWebMessaging(): Promise<string> {
    if (!('Notification' in window) || !('serviceWorker' in navigator)) {
      throw new Error('Este navegador no admite notificaciones web push.');
    }

    const permission = Notification.permission === 'granted'
      ? 'granted'
      : await Notification.requestPermission();

    if (permission !== 'granted') {
      throw new Error('No se concedió permiso para recibir notificaciones.');
    }

    const { vapidKey, ...firebaseConfig } = environment.firebase;
    const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    const messaging = getMessaging(app);
    const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');

    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: registration
    });

    if (!token) {
      throw new Error('Firebase no devolvió un token. Revisa la configuración Web y la clave VAPID.');
    }

    if (!this.listenersReady) {
      onMessage(messaging, (payload) => {
        void this.presentToast(
          payload.notification?.title || 'Nueva notificación',
          payload.notification?.body || 'Tienes una actualización en Recetas Jr.'
        );
      });
      this.listenersReady = true;
    }

    this.currentToken = token;
    return token;
  }

  get token(): string | null {
    return this.currentToken;
  }

  private async presentToast(header: string, message: string): Promise<void> {
    const toast = await this.toastController.create({
      header,
      message,
      duration: 4500,
      position: 'top',
      color: 'success'
    });
    await toast.present();
  }
}
