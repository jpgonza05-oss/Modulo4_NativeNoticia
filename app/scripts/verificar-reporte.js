const fs = require('fs');
const path = require('path');

const reporte = path.join(__dirname, '..', 'reports', 'unit', 'test-results.xml');
if (!fs.existsSync(reporte) || !fs.readFileSync(reporte, 'utf8').includes('<testcase')) {
  console.error('✗ No se generó el reporte JUnit');
  process.exit(1);
}
console.log(`✓ Reporte JUnit generado en ${path.relative(process.cwd(), reporte)}`);
