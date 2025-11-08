// app.js
const http = require('http');
const https = require('https');
const PORT = 8080;

const server = http.createServer((req, res) => {
  if (req.url === '/weather') {
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=41.31&longitude=69.28&current_weather=true';
  https.get(url, (apiRes) => {
    let data = '';
    apiRes.on('data', chunk => data += chunk);
    apiRes.on('end', () => {
      const weather = JSON.parse(data);
      const info = weather.current_weather;
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({
        city: 'Tashkent',
        temp: info.temperature,
        windspeed: info.windspeed
      }));
    });
  }).on('error', err => {
    res.writeHead(500);
    res.end(`Error: ${err.message}`);
  });
}

});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
