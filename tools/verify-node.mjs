import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../vendor/node/multer/2.4.0');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json')));
const hash = (bytes, algorithm = 'sha256', encoding = 'hex') => crypto.createHash(algorithm).update(bytes).digest(encoding);
const paths = new Set();
for (const file of manifest.files) {
    const target = path.resolve(root, file.path);
    assert(target.startsWith(root + path.sep)); assert(!paths.has(file.path)); paths.add(file.path);
    const bytes = fs.readFileSync(target);
    assert.equal(bytes.length, file.bytes, file.path); assert.equal(hash(bytes), file.sha256, file.path);
}
for (const pkg of manifest.packages) {
    const [algorithm, digest] = pkg.integrity.split('-');
    assert.equal(hash(fs.readFileSync(path.join(root, pkg.archive)), algorithm, 'base64'), digest, pkg.name);
    assert(pkg.licenseFiles.length); for (const file of pkg.licenseFiles) assert(paths.has(file));
}
for (const edge of manifest.dependencies) {
    assert(manifest.packages.some(pkg => pkg.lockPath === edge.from));
    assert(manifest.packages.some(pkg => pkg.lockPath === edge.target));
}
console.log(JSON.stringify({ ok: true, packages: manifest.packages.length, files: paths.size, version: manifest.version }));
