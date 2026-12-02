const HOST = /(^|\.)klipy\.com$/;
function pick(it) {
  const f = it.file || it.files || {};
  const g = (s) => f[s] && (f[s].gif || f[s].webp || f[s].png || f[s].mp4);
  const full = g('md') || g('hd') || g('sm'), prev = g('sm') || g('xs') || g('md');
  const url = full && full.url, preview = (prev && prev.url) || url;
  const ok = (u) => { try { return HOST.test(new URL(u).hostname); } catch (e) { return false; } };
  return url && ok(url) ? { id: it.slug || it.id, title: it.title || '', url, preview } : null;
}
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const allowed = env.ALLOWED_ORIGIN || '';
    const cors = { 'Access-Control-Allow-Origin': origin === allowed ? allowed : 'null', 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'GET', 'Content-Type': 'application/json' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'GET' || !allowed || origin !== allowed) return new Response('{"error":"forbidden"}', { status: 403, headers: cors });
    if (!env.KLIPY_API_KEY) return new Response('{"error":"KLIPY_API_KEY missing"}', { status: 500, headers: cors });
    const p = new URL(req.url).searchParams;
    const q = (p.get('q') || '').slice(0, 80).trim();
    const page = Math.max(1, parseInt(p.get('page')) || 1);
    const cid = (p.get('cid') || 'nexus').replace(/[^\w-]/g, '').slice(0, 64);
    const type = p.get('type') === 'stickers' ? 'stickers' : 'gifs';
    const u = new URL('https://api.klipy.com/api/v1/' + encodeURIComponent(env.KLIPY_API_KEY) + '/' + type + '/' + (q ? 'search' : 'trending'));
    if (q) u.searchParams.set('q', q);
    u.searchParams.set('page', page); u.searchParams.set('per_page', '24');
    u.searchParams.set('customer_id', cid); u.searchParams.set('locale', (p.get('locale') || 'ar').slice(0, 5));
    try {
      const r = await fetch(u, { headers: { Accept: 'application/json' }, cf: { cacheTtl: 120, cacheEverything: true } });
      if (!r.ok) return new Response(JSON.stringify({ error: 'klipy ' + r.status }), { status: 502, headers: cors });
      const j = await r.json(), d = (j && j.data) || j;
      const list = Array.isArray(d) ? d : d.data || d.results || [];
      return new Response(JSON.stringify({ items: list.filter((x) => x.type !== 'ad').map(pick).filter(Boolean) }), { headers: cors });
    } catch (e) { return new Response('{"error":"upstream"}', { status: 502, headers: cors }); }
  }
};
