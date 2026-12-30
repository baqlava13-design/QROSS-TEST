const fs = require('node:fs');
const path = require('node:path');
const files = [
  "app.js",
  "en/careers/index.html",
  "en/expertise/index.html",
  "en/index.html",
  "expertise/index.html",
  "images/careers-800.webp",
  "images/careers.webp",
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
