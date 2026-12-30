const fs = require('node:fs');
const path = require('node:path');
const files = [
  "favicon.ico",
  "favicon-48.png",
  "apple-touch-icon.png",
  "app.js",
  "en/careers/index.html",
  "en/expertise/index.html",
  "en/index.html",
  "expertise/index.html",
  "images/careers-800.webp",
  "images/careers.webp",
  "images/ribbon.webp",
  "images/expertise-800.webp",
  "images/expertise.webp",
  "images/founder-ian-yanmaz.jpg",
  "images/home-800.webp",
  "images/home.webp",
  "index.html",
  "logo-small.webp",
  "logo.png",
  "robots.txt",
  "site.css",
  "sitemap.xml",
  "werken-bij/index.html"
];
for (const file of files) {
  const dest = path.join('dist', file);
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.copyFileSync(file, dest);
}
// Web3Forms uses a public form key, configured through the original Railway variable.
const key = (process.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();
if (!/^[a-zA-Z0-9_-]+$/.test(key)) throw Error('Missing or invalid VITE_WEB3FORMS_ACCESS_KEY');
for (const file of files.filter(f => f.endsWith('.html'))) {
  const dest = path.join('dist', file);
  const html = fs.readFileSync(dest, 'utf8');
  fs.writeFileSync(dest, html.replace('name="access_key" value=""', 'name="access_key" value="' + key + '"'));
}
