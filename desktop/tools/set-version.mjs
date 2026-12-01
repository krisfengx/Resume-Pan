#!/usr/bin/env node
/**
 * 同步版本号到 Web / 桌面 / 桌面前端副本的 package.json 与 package-lock.json。
 * GitHub Actions 发布前调用，保证 electron-builder 产物名、Release tag、
 * manifest.json 里的版本始终一致。
 *
 *   node tools/set-version.mjs --version=0.2.0
 *
 * 幂等：版本一致时一个字节都不写。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const arg = process.argv.find((x) => x.startsWith('--version='));
const version = arg ? arg.slice('--version='.length) : '';

if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z][0-9A-Za-z.-]*)?$/.test(version)) {
  console.error(`[set-version] 版本号格式错误：${version || '(空)'}（示例 0.2.0，不带 v）`);
  process.exit(1);
}

const FILES = [
  'app/package.json',
  'app/package-lock.json',
  'desktop/package.json',
  'desktop/package-lock.json',
  'desktop/app/package.json',
  'desktop/app/package-lock.json',
];

let changed = 0;
for (const rel of FILES) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) continue;
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  let touched = false;
  if (data.version !== version) {
    data.version = version;
    touched = true;
  }
  if (data.packages?.[''] && data.packages[''].version !== version) {
    data.packages[''].version = version;
    touched = true;
  }
  if (!touched) continue;
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
  console.log(`[set-version] ${rel} -> ${version}`);
  changed += 1;
}
console.log(`[set-version] 完成，更新 ${changed} 个文件`);
