// Redacts secrets from Allure result files before the report is generated.
// Usage: node scripts/sanitize-allure.js reports/smoke-results
const fs = require('fs');
const path = require('path');

const dir = process.argv[2];
if (!dir || !fs.existsSync(dir)) {
  console.error('Usage: node scripts/sanitize-allure.js <results-dir>');
  process.exit(2);
}

const SECRET_KEY = /(pass(word)?|token|secret|authorization|api[-_]?key|cookie)/i;
const MASK = '***REDACTED***';

function maskObject(value) {
  if (Array.isArray(value)) return value.map(maskObject);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = SECRET_KEY.test(k) && typeof v === 'string' ? MASK : maskObject(v);
    }
    return out;
  }
  return value;
}

function maskText(text) {
  return text
    .replace(/(Bearer\s+)[A-Za-z0-9._~+\/-]{20,}=*/g, '$1' + MASK)
    .replace(/("?(?:pass(?:word)?|[a-z_]*token|secret|authorization|api[-_]?key)"?\s*[:=]\s*"?)[^"\s,}]+/gi, '$1' + MASK);
}

let changed = 0;
for (const name of fs.readdirSync(dir)) {
  const file = path.join(dir, name);
  if (!fs.statSync(file).isFile()) continue;
  const before = fs.readFileSync(file, 'utf8');
  let after;
  if (name.endsWith('.json')) {
    try { after = JSON.stringify(maskObject(JSON.parse(before)), null, 2); }
    catch (e) { after = maskText(before); }
  } else if (name.endsWith('.txt')) {
    after = maskText(before);
  } else continue;
  if (after !== before) { fs.writeFileSync(file, after); changed++; }
}
console.log('sanitize-allure: redacted ' + changed + ' file(s) in ' + dir);
