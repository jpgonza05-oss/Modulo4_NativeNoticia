// Función pura: convierte un mensaje de FCM en el texto del Toast.
export interface MensajeEntrante {
  notification?: { title?: string; body?: string };
  data?: { [clave: string]: string };
}

export function textoNotificacion(mensaje: MensajeEntrante): string {
  const titulo = mensaje.notification?.title ?? mensaje.data?.['title'];
  const cuerpo = mensaje.notification?.body ?? mensaje.data?.['body'];
  return [titulo, cuerpo].filter(Boolean).join(': ') || 'Nueva notificación';
}
