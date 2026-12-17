// Vercel serverless proxy for Bybit public market data.
// Runs server-side, so there is no CORS problem and no browser-region block.
export default async function handler(req, res) {
  const p = String(req.query.p || '');
  if (!/^(kline|tickers|open-interest|funding\/history)\?[\w=&.\-]*$/.test(p)) {
    res.status(400).json({ retCode: -1, retMsg: 'path not allowed' });
    return;
  }
  try {
    const r = await fetch('https://api.bybit.com/v5/market/' + p);
    const body = await r.text();
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 's-maxage=5, stale-while-revalidate=10');
    res.status(r.status).send(body);
  } catch (e) {
    res.status(502).json({ retCode: -1, retMsg: String(e) });
  }
}
