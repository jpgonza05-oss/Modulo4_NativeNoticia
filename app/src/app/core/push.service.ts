import { Injectable, signal } from '@angular/core';
import { firebase } from '@nativescript/firebase-core';
import '@nativescript/firebase-messaging';
import { ToastDuration, Toasty } from '@triniwiz/nativescript-toasty';

import { MensajeEntrante, textoNotificacion } from './mensaje';

/** Integración con Firebase Cloud Messaging. */
@Injectable({ providedIn: 'root' })
export class PushService {
  readonly token = signal('');
  readonly estado = signal('Conectando con Firebase...');
  private iniciado = false;

  async iniciar(): Promise<void> {
    if (this.iniciado) return;
    this.iniciado = true;

    try {
      await firebase().initializeApp();
      const messaging = firebase().messaging();

      // App en primer plano: se muestra el Toast
      messaging.onMessage((mensaje) => this.mostrarToast(mensaje));
      // App en segundo plano: Toast al tocar la notificación del sistema
      messaging.onNotificationTap((mensaje) => this.mostrarToast(mensaje));
      messaging.onToken((token) => this.guardarToken(token));

      try {
        // Android 13+ pide permiso; si se rechaza, el plugin lanza un error
        await messaging.requestPermission();
      } catch {
        console.log('Permiso de notificaciones no concedido');
      }

      await messaging.registerDeviceForRemoteMessages();
      this.guardarToken(await messaging.getToken());
    } catch (error) {
      this.iniciado = false; // permite reintentar
      this.estado.set('No se pudo conectar con Firebase. Revisa google-services.json y la red.');
      console.error('Firebase:', error);
    }
  }

  private guardarToken(token: string | null): void {
    if (!token) return;
    this.token.set(token);
    this.estado.set('Token asignado por Firebase');
    console.log('TOKEN FCM:', token);
  }

  private mostrarToast(mensaje: MensajeEntrante): void {
    new Toasty({ text: textoNotificacion(mensaje) })
      .setToastDuration(ToastDuration.LONG)
      .show();
  }
}
