const http = require('node:http');
const serve = require('serve-handler');
http.createServer((req, res) => serve(req, res, {
  public: 'dist',
  directoryListing: false,
  cleanUrls: true
})).listen(Number(process.env.PORT || 3000), '0.0.0.0');
