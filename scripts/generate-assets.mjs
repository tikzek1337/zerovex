import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const png1x1 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p9sAAAAASUVORK5CYII=';

const writePlaceholder = (file) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, Buffer.from(png1x1, 'base64'));
};

writePlaceholder(resolve('build/icon.png'));
writePlaceholder(resolve('build/installer-sidebar.png'));
writePlaceholder(resolve('build/installer-header.png'));

console.log('Generated placeholder PNG assets. Replace icon.ico and icon.icns for production installers.');
