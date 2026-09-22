import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const vendor = path.join(root, 'vendor/4.9.1');
const manifest = JSON.parse(fs.readFileSync(path.join(vendor, 'manifest.json')));
const paths = new Set(manifest.files.map(file => file.path));
assert.equal(paths.size, manifest.files.length);
for (const file of manifest.files) {
  const target = path.resolve(vendor, file.path);
  assert(target.startsWith(vendor + path.sep));
  const content = fs.readFileSync(target);
  assert.equal(content.length, file.bytes, file.path);
  assert.equal(crypto.createHash('sha256').update(content).digest('hex'), file.sha256, file.path);
}
for (const edge of manifest.dependencies) {
  assert(paths.has(edge.from), edge.from);
  assert(paths.has(edge.target), edge.target);
}
for (const pkg of manifest.packages) {
  assert(/^\d+\.\d+\.\d+/.test(pkg.version));
  assert(pkg.integrity);
  assert(pkg.licenseFiles.length);
  for (const file of pkg.licenseFiles) assert(paths.has(file), file);
}
function visit(directory) {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const target = path.join(directory, item.name);
    if (item.isDirectory()) visit(target);
    else {
      const relative = path.relative(vendor, target).replaceAll('\\', '/');
      assert(relative === 'manifest.json' || paths.has(relative), `unlisted file: ${relative}`);
    }
  }
}
visit(vendor);
console.log(JSON.stringify({ ok: true, files: paths.size, packages: manifest.packages.length, dependencyEdges: manifest.dependencies.length }));
