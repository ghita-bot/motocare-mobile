// Prepare platform sizes from the supplied logo without changing its design.
const fs = require('node:fs/promises');
const path = require('node:path');
const { generateImageAsync, createSquareAsync, compositeImagesAsync, generateFaviconAsync } = require('@expo/image-utils');
const Jimp = require(require.resolve('jimp-compact', { paths: [require.resolve('@expo/image-utils')] }));
const root = path.resolve(__dirname, '..');
const directory = path.join(root, 'assets/brand');
const original = path.join(directory, 'logo.png');
async function foreground(size, canvas) {
  const { source } = await generateImageAsync({ projectRoot: root }, { src: original, width: size, height: size, resizeMode: 'contain', backgroundColor: 'transparent' });
  return compositeImagesAsync({ foreground: source, background: await createSquareAsync({ size: canvas, color: 'transparent' }), x: (canvas - size) / 2, y: (canvas - size) / 2 });
}
(async () => {
  const icon = await compositeImagesAsync({ foreground: await foreground(800, 1024), background: await createSquareAsync({ size: 1024, color: '#F4F4F5' }) });
  const opaque = await Jimp.read(icon);
  await fs.writeFile(path.join(directory, 'app-icon.png'), await opaque.colorType(2).getBufferAsync(Jimp.MIME_PNG));
  await fs.writeFile(path.join(directory, 'android-foreground.png'), await foreground(600, 1024));
  const favicon = await generateImageAsync({ projectRoot: root }, { src: path.join(directory, 'app-icon.png'), width: 64, height: 64, resizeMode: 'contain', backgroundColor: '#F4F4F5', removeTransparency: true });
  await fs.writeFile(path.join(directory, 'favicon.png'), favicon.source);
  await fs.writeFile(path.join(directory, 'favicon.ico'), await generateFaviconAsync(favicon.source, [16, 32, 48, 64]));
  console.log('Prepared app icon, Android foreground and favicons from assets/brand/logo.png.');
})().catch(error => { console.error(error); process.exitCode = 1; });
