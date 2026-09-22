import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../vendor/security/2026.09.22');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json'))),known=new Set();
for(const file of manifest.files){const target=path.resolve(root,file.path);assert(target.startsWith(root+path.sep));assert(!known.has(file.path));known.add(file.path);const bytes=fs.readFileSync(target);assert.equal(bytes.length,file.bytes);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),file.sha256,file.path);}
for(const pkg of manifest.packages){const[a,d]=pkg.integrity.split('-');assert.equal(crypto.createHash(a).update(fs.readFileSync(path.join(root,pkg.archive))).digest('base64'),d,pkg.name);assert(pkg.licenseFiles.length);for(const file of pkg.licenseFiles)assert(known.has(file));}
for(const edge of manifest.dependencies)for(const key of [edge.from,edge.target])assert(manifest.packages.some(pkg=>pkg.lockPaths.includes(key)),key);
console.log(JSON.stringify({ok:true,release:manifest.release,archives:manifest.packages.length,files:known.size}));
