// Borra el reporte anterior para comprobar que cada ejecución genera uno nuevo.
require('fs').rmSync(require('path').join(__dirname, '..', 'reports', 'unit'), {
  recursive: true,
  force: true,
});
