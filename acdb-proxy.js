// Tiny helper so the ranker can reach ACDB. Needs Node 18+. Run: node acdb-proxy.js
const http = require('http');
let last = 0;
http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const qs = (req.url.split('?')[1]) || '';
  const slot = Math.max(last + 1000, Date.now()); // ACDB asks for max 1 request per second
  last = slot;
  await new Promise(r => setTimeout(r, slot - Date.now()));
  try {
    const r = await fetch('https://www.animecharactersdatabase.com/api_series_characters.php?' + qs,
      { headers: { 'User-Agent': 'curl/8.5.0' } }); // curl is on ACDB's allowed user-agent list
    res.setHeader('Content-Type', 'application/json');
    res.end(await r.text());
  } catch (e) { res.statusCode = 502; res.end(JSON.stringify({ error: String(e) })); }
}).listen(8787, () => console.log('ACDB helper running on http://localhost:8787 (leave this window open)'));
