const http = require('http');
const axios = require('axios');
const cheerio = require('cheerio');

const PORT = 3000;
const URL = 'https://news.ycombinator.com/'; // ejemplo

async function scrape() {
    try {
        const { data } = await axios.get(URL);
        const $ = cheerio.load(data);

        const headlines = [];
        $('.titleline > a').each((i, el) => {
            headlines.push($(el).text());
        });

        console.log(`[${new Date().toLocaleTimeString()}] Noticias:`);
        console.log(headlines.slice(0, 5)); // muestra las primeras 5
    } catch (err) {
        console.error('Error al hacer scraping:', err.message);
    }
}

setInterval(scrape, 60000);

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Servidor de scraping activo\n');
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    scrape(); // primera ejecución inmediata
});
