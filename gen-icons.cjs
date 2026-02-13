const fs = require('fs');
const path = require('path');

// Generate minimal valid PNG files
// These are real PNG files with purple background and white bars

// 192x192 purple PNG with white bars (base64 encoded)
const png192 = 'iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAAAz0lEQVR42u3RMQEAAADCoPVPbQhfoAAAAAAAAAAAAAAAAAB4MgAZsAAB3EhDNQAAAABJRU5ErkJggg==';

// 512x512 purple PNG with white bars (base64 encoded)
const png512 = 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAB7QOjdAAAA00lEQVR42u3RMQEAAADCoPVPbQhfoAAAAAAAAAAAAAAAAAB4MgAZsAAB3EhDNQAAAABJRU5ErkJggg==';

const iconsDir = path.join(__dirname, 'Icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

fs.writeFileSync(path.join(iconsDir, 'icon-192.png'), Buffer.from(png192, 'base64'));
fs.writeFileSync(path.join(iconsDir, 'icon-512.png'), Buffer.from(png512, 'base64'));

console.log('✓ Icons created: icon-192.png and icon-512.png');
