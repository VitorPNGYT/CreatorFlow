const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const web = path.join(root, 'www');

fs.rmSync(web, { recursive: true, force: true });
fs.mkdirSync(path.join(web, 'css'), { recursive: true });
fs.mkdirSync(path.join(web, 'js'), { recursive: true });
fs.mkdirSync(path.join(web, 'assets'), { recursive: true });

[
  ['index.html', 'index.html'],
  ['manifest.json', 'manifest.json'],
  ['service-worker.js', 'service-worker.js'],
  ['css/styles.css', 'css/styles.css'],
  ['js/app.js', 'js/app.js'],
  ['assets/icon.svg', 'assets/icon.svg']
].forEach(([source, destination]) => {
  fs.copyFileSync(path.join(root, source), path.join(web, destination));
});

console.log('CreatorFlow web files prepared in /www.');
