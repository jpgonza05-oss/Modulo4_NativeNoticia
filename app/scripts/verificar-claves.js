// Comprueba que las claves propias estén en su lugar antes de compilar.
const fs = require('fs');
const path = require('path');

const raiz = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const leer = (ruta) => {
  try {
    return fs.readFileSync(path.join(raiz, ruta), 'utf8');
  } catch {
    return null;
  }
};
const errores = [];

const idApp = /id:\s*'([^']+)'/.exec(leer('nativescript.config.ts') || '')?.[1];
const servicios = leer('App_Resources/Android/src/google-services.json');
if (servicios === null) {
  errores.push('Falta App_Resources/Android/src/google-services.json');
} else {
  try {
    const paquetes = JSON.parse(servicios).client.map(
      (c) => c.client_info.android_client_info.package_name,
    );
    if (!paquetes.includes(idApp)) {
      errores.push(`google-services.json no corresponde al paquete ${idApp}`);
    }
  } catch {
    errores.push('google-services.json no tiene el formato esperado');
  }
}

const mapas = leer('App_Resources/Android/src/main/res/values/google_maps_api.xml');
if (mapas === null) {
  errores.push('Falta App_Resources/Android/src/main/res/values/google_maps_api.xml');
} else if (!/name="google_maps_key"[^>]*>\s*AIza[\w-]{20,}\s*</.test(mapas)) {
  errores.push('google_maps_api.xml no contiene una API key con el formato esperado');
}

if (errores.length) {
  console.error(errores.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log('✓ Los archivos de claves están en su lugar (su validez se comprueba en el dispositivo).');
