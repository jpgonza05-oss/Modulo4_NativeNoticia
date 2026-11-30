import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { isAvailable, requestCameraPermissions, takePicture } from '@nativescript/camera';
import { ImageSource } from '@nativescript/core';
import { shareImage } from '@nativescript/social-share';

@Component({
  standalone: false,
  selector: 'ns-camara',
  templateUrl: './camara.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CamaraComponent {
  readonly foto = signal<ImageSource | null>(null);
  readonly mensaje = signal('Toma una foto para poder compartirla.');

  async tomarFoto(): Promise<void> {
    try {
      const permiso = await requestCameraPermissions();
      if (!permiso.Success) {
        this.mensaje.set('Se necesita permiso para usar la cámara.');
        return;
      }
      if (!isAvailable()) {
        this.mensaje.set('Este dispositivo no tiene una cámara disponible.');
        return;
      }
      const asset = await takePicture({
        width: 800,
        height: 800,
        keepAspectRatio: true,
        saveToGallery: false,
      });
      this.foto.set(await ImageSource.fromAsset(asset));
      this.mensaje.set('Foto lista.');
    } catch (e) {
      console.error('Cámara:', e);
      this.mensaje.set('No se pudo tomar la foto.');
    }
  }

  compartirFoto(): void {
    const imagen = this.foto();
    if (imagen) {
      shareImage(imagen);
    }
  }
}
