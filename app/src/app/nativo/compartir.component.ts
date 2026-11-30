import { Component, signal } from '@angular/core';
import { ImageSource, knownFolders, path } from '@nativescript/core';
import { shareImage, shareText } from '@nativescript/social-share';

@Component({
  standalone: false,
  selector: 'ns-compartir',
  templateUrl: './compartir.component.html',
})
export class CompartirComponent {
  texto = 'Estoy probando mi app hecha con NativeScript y Angular.';
  readonly imagen = '~/assets/imagen-compartir.png';
  readonly error = signal('');

  compartirTexto(): void {
    if (this.texto.trim()) {
      shareText(this.texto.trim(), 'Compartir texto');
    }
  }

  async compartirImagen(): Promise<void> {
    try {
      const archivo = path.join(knownFolders.currentApp().path, 'assets', 'imagen-compartir.png');
      const imagen = await ImageSource.fromFile(archivo);
      shareImage(imagen);
      this.error.set('');
    } catch (e) {
      console.error(e);
      this.error.set('No se pudo compartir la imagen.');
    }
  }
}
