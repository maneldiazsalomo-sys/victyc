// Recull les dades del panell privat de Victyc i les desa xifrades (AES-256-GCM).
// S'executa a GitHub Actions cada 3 hores. No té dependències: només Node 20+.
//
// Variables d'entorn (totes venen dels secrets de GitHub, mai del repositori):
//   DASH_PASSWORD        contrasenya del panell (obligatòria)
//   GSC_ACCESS_TOKEN     token d'accés de Google (el dona GitHub Actions via federació d'identitat, sense claus)
//   GSC_SERVICE_ACCOUNT  alternativa: JSON del compte de servei de Google Cloud
//   GSC_SITE             propietat de Search Console (per defecte, https://victyc.com/)
//   IG_TOKEN             token de la API d'Instagram amb permís d'estadístiques (IG… o EAA…)
//   IG_USER_ID           id del compte d'Instagram (només per a tokens EAA; per defecte @somosvictyc)
//   FB_TOKEN             token de la pàgina de Facebook (pages_read_engagement, read_insights); sense ell queda «pendent»
//   GA_PROPERTY          propietat de Google Analytics (per defecte 571680383, victyc.com); es llegeix amb el mateix token de Google
//   YT_HANDLE            canal de YouTube (per defecte @victyc); es llegeix amb el mateix token de Google
//   TT_CLIENT_KEY, TT_CLIENT_SECRET, TT_REFRESH_TOKEN   app de TikTok (Login Kit) i el refresh token del compte
//   TT_NEW_REFRESH_FILE  on deixar el refresh token de TikTok nou, si canvia (opcional)
//   OUT                  fitxer de sortida xifrat
//   IG_NEW_TOKEN_FILE    on deixar el token d'Instagram renovat (opcional)
import fs from 'node:fs';
import crypto from 'node:crypto';

// El quadre de secrets de GitHub pot desar un salt de línia o un espai al final; el camp del panell no.
const PASSWORD = (process.env.DASH_PASSWORD || '').trim();
if (PASSWORD !== (process.env.DASH_PASSWORD || '')) console.warn('DASH_PASSWORD tenia espais o salts de línia als extrems: s\'ignoren.');
const OUT = process.env.OUT || 'p/g948xbp83bnr/data.enc.json';
const GSC_SITE = process.env.GSC_SITE || 'https://victyc.com/';
// Instagram accepta dos tipus de token: «IG…» (Instagram Login, graph.instagram.com)
// o «EAA…» (Business Login de Meta, graph.facebook.com amb l'id del compte).
const IG_TOKEN = process.env.IG_TOKEN || '';
const IG_IS_FB = IG_TOKEN.startsWith('EAA');
const IG = IG_IS_FB ? 'https://graph.facebook.com/v25.0' : 'https://graph.instagram.com/v25.0';
const ME = IG_IS_FB ? (process.env.IG_USER_ID || '17841454863942326') : 'me';
const ITER = 600000;

if (!PASSWORD || PASSWORD.length < 12) {
  console.error('Falta DASH_PASSWORD o és massa curta (mínim 12 caràcters).');
  process.exit(1);
}

// ---------- xifratge (compatible amb WebCrypto al navegador) ----------
const b64 = b => Buffer.from(b).toString('base64');
const deriveKey = salt => crypto.pbkdf2Sync(PASSWORD, salt, ITER, 32, 'sha256');

function encrypt(obj, salt) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', deriveKey(salt), iv);
  const ct = Buffer.concat([c.update(JSON.stringify(obj), 'utf8'), c.final(), c.getAuthTag()]);
  return { v: 1, alg: 'AES-GCM', kdf: 'PBKDF2-SHA256', iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) };
}

function decrypt(file) {
  const salt = Buffer.from(file.salt, 'base64');
  const raw = Buffer.from(file.ct, 'base64');
  const d = crypto.createDecipheriv('aes-256-gcm', crypto.pbkdf2Sync(PASSWORD, salt, file.iter, 32, 'sha256'), Buffer.from(file.iv, 'base64'));
  d.setAuthTag(raw.subarray(raw.length - 16));
  return JSON.parse(Buffer.concat([d.update(raw.subarray(0, raw.length - 16)), d.final()]).toString('utf8'));
}

// Llegeix l'arxiu anterior per conservar l'historial i la sal (així la clau
// recordada al Mac continua servint mentre la contrasenya no canviï).
let prev = null, salt = null;
if (fs.existsSync(OUT)) {
  try {
    const file = JSON.parse(fs.readFileSync(OUT, 'utf8'));
    prev = decrypt(file);
    salt = Buffer.from(file.salt, 'base64');
  } catch { console.warn('No s\'ha pogut llegir l\'arxiu anterior (contrasenya nova?). Es comença de zero.'); }
}
salt ||= crypto.randomBytes(16);

const day = d => d.toISOString().slice(0, 10);
const daysAgo = n => { const d = new Date(); d.setUTCHours(0, 0, 0, 0); d.setUTCDate(d.getUTCDate() - n); return d; };

async function getJSON(url, opts) {
  const r = await fetch(url, opts);
  const t = await r.text();
  let j; try { j = JSON.parse(t); } catch { j = { raw: t.slice(0, 300) }; }
  if (!r.ok) throw new Error(`${r.status} ${(j.error && (j.error.message || j.error)) || j.raw || ''}`.trim());
  return j;
}

// ---------- Google Search Console ----------
async function googleToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const enc = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = enc({ alg: 'RS256', typ: 'JWT' }) + '.' + enc({
    iss: sa.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  });
  const sig = crypto.createSign('RSA-SHA256').update(unsigned).sign(sa.private_key).toString('base64url');
  const j = await getJSON('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: unsigned + '.' + sig }),
  });
  return j.access_token;
}

async function collectGSC() {
  let token = process.env.GSC_ACCESS_TOKEN;
  if (!token && process.env.GSC_SERVICE_ACCOUNT) token = await googleToken(JSON.parse(process.env.GSC_SERVICE_ACCOUNT));
  if (!token) return { error: 'No hi ha accés a Search Console (falta la connexió amb Google).' };
  const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE)}/searchAnalytics/query`;
  const q = body => getJSON(url, {
    method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ dataState: 'all', ...body }),
  }).then(j => j.rows || []);

  // Search Console té uns 2-3 dies de retard; demanem fins a ahir.
  const end = day(daysAgo(1));
  const [daily, queries, pages, cur, before] = await Promise.all([
    q({ startDate: day(daysAgo(90)), endDate: end, dimensions: ['date'], rowLimit: 1000 }),
    q({ startDate: day(daysAgo(28)), endDate: end, dimensions: ['query'], rowLimit: 100 }),
    q({ startDate: day(daysAgo(28)), endDate: end, dimensions: ['page'], rowLimit: 100 }),
    q({ startDate: day(daysAgo(28)), endDate: end }),
    q({ startDate: day(daysAgo(56)), endDate: day(daysAgo(29)) }),
  ]);
  const row = r => ({ clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position });
  const tot = rows => rows[0] ? row(rows[0]) : { clicks: 0, impressions: 0, ctr: 0, position: null };
  return {
    site: GSC_SITE,
    totals28: tot(cur), prev28: tot(before),
    daily: daily.map(r => ({ date: r.keys[0], ...row(r) })),
    queries: queries.map(r => ({ key: r.keys[0], ...row(r) })),
    pages: pages.map(r => ({ key: r.keys[0], ...row(r) })),
  };
}

// ---------- Instagram ----------
const ACCOUNT_METRICS = ['reach', 'views', 'saves', 'shares', 'profile_links_taps', 'total_interactions', 'accounts_engaged'];
const MEDIA_METRICS = ['reach', 'views', 'saved', 'shares', 'likes', 'comments', 'total_interactions'];

async function igTotals(token, since, until) {
  const url = m => `${IG}/${ME}/insights?metric=${m}&period=day&metric_type=total_value&since=${since}&until=${until}&access_token=${token}`;
  const out = Object.fromEntries(ACCOUNT_METRICS.map(m => [m, null]));
  try {
    const j = await getJSON(url(ACCOUNT_METRICS.join(',')));
    for (const d of j.data || []) out[d.name] = d.total_value?.value ?? 0;
  } catch {
    // Si la petició conjunta falla (mètrica no disponible), es demana una a una.
    await Promise.all(ACCOUNT_METRICS.map(async m => {
      try { const j = await getJSON(url(m)); out[m] = j.data?.[0]?.total_value?.value ?? 0; } catch { /* queda null */ }
    }));
  }
  return out;
}

let igInsightWarned = 0;
async function mediaInsights(token, id) {
  const out = {};
  try {
    const j = await getJSON(`${IG}/${id}/insights?metric=${MEDIA_METRICS.join(',')}&access_token=${token}`);
    for (const d of j.data || []) out[d.name] = d.values?.[0]?.value ?? d.total_value?.value ?? null;
  } catch (e0) {
    if (igInsightWarned++ < 2) console.warn('Instagram insights (tot junt):', e0.message.slice(0, 220));
    await Promise.all(MEDIA_METRICS.map(async m => {
      try {
        const j = await getJSON(`${IG}/${id}/insights?metric=${m}&access_token=${token}`);
        out[m] = j.data?.[0]?.values?.[0]?.value ?? j.data?.[0]?.total_value?.value ?? null;
      } catch (e) { if (igInsightWarned++ < 12) console.warn(`Instagram insights ${m}:`, e.message.slice(0, 160)); }
    }));
  }
  // Només es tornen les xifres que s'han pogut llegir, perquè no tapin m'agrada i comentaris.
  for (const k of Object.keys(out)) if (out[k] == null) delete out[k];
  return out;
}

async function collectIG() {
  const token = process.env.IG_TOKEN;
  if (!token) return { error: 'Falta el secret IG_TOKEN.' };
  const me = await getJSON(`${IG}/${ME}?fields=${IG_IS_FB ? '' : 'user_id,'}username,name,followers_count,follows_count,media_count,profile_picture_url&access_token=${token}`);
  const old = prev?.instagram || {};

  // Historial diari: els dies ja tancats es conserven; es refan els 3 últims
  // (Instagram pot trigar fins a 48 h a consolidar) i, la primera vegada, 28 dies.
  const daily = Object.fromEntries((old.daily || []).map(d => [d.date, d]));
  const back = Object.keys(daily).length ? 3 : 28;
  for (let n = back; n >= 1; n--) {
    const s = daysAgo(n), e = daysAgo(n - 1);
    daily[day(s)] = { date: day(s), ...(await igTotals(token, Math.floor(s / 1000), Math.floor(e / 1000))) };
  }

  // Seguidors: una foto per execució, i se'n guarda una per dia (l'última).
  const followers = Object.fromEntries((old.followersHistory || []).map(f => [f.date, f]));
  followers[day(new Date())] = { date: day(new Date()), count: me.followers_count };

  const media = await getJSON(`${IG}/${ME}/media?fields=id,caption,media_type,media_product_type,timestamp,permalink,thumbnail_url,media_url,like_count,comments_count&limit=30&access_token=${token}`);
  const posts = [];
  for (const m of media.data || []) {
    posts.push({
      id: m.id, date: m.timestamp, type: m.media_product_type === 'REELS' ? 'Reel' : m.media_type === 'CAROUSEL_ALBUM' ? 'Carrusel' : m.media_type === 'VIDEO' ? 'Vídeo' : 'Imatge',
      caption: (m.caption || '').slice(0, 140), permalink: m.permalink, image: m.thumbnail_url || (m.media_type === 'VIDEO' ? null : m.media_url) || null,
      likes: m.like_count, comments: m.comments_count, ...(await mediaInsights(token, m.id)),
    });
  }

  // Renovació del token (dura 60 dies). El workflow el desa com a secret nou.
  let tokenRefreshed = false;
  if (process.env.IG_NEW_TOKEN_FILE && !IG_IS_FB) {
    try {
      const r = await getJSON(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`);
      if (r.access_token) { fs.writeFileSync(process.env.IG_NEW_TOKEN_FILE, r.access_token, { mode: 0o600 }); tokenRefreshed = true; }
    } catch (e) { console.warn('No s\'ha pogut renovar el token d\'Instagram:', e.message); }
  }

  const sorted = o => Object.values(o).sort((a, b) => a.date.localeCompare(b.date)).slice(-400);
  return {
    username: me.username, name: me.name, followers: me.followers_count, follows: me.follows_count, mediaCount: me.media_count,
    followersHistory: sorted(followers), daily: sorted(daily), posts, tokenRefreshed,
  };
}

// ---------- Facebook (pàgina) ----------
const FB = 'https://graph.facebook.com/v25.0';
// Facebook ha anat retirant mètriques: cadascuna es demana per separat i, si no existeix, queda buida.
const FB_METRICS = ['page_media_view', 'page_post_engagements', 'page_views_total', 'page_daily_follows_unique'];
async function collectFB() {
  let token = process.env.FB_TOKEN;
  if (!token) return { pending: true };
  const get = path => getJSON(`${FB}/${path}${path.includes('?') ? '&' : '?'}access_token=${token}`);
  // Si el token és d'usuari (no de pàgina), se'n treu el de la pàgina. FB_PAGE_ID tria la pàgina si n'hi ha més d'una.
  const acc = await get('me/accounts?fields=id,name,access_token&limit=100').catch(e => { console.warn('Facebook me/accounts:', e.message); return null; });
  const pid = process.env.FB_PAGE_ID || '1446460828557949';
  if (acc?.data?.length) {
    const pg = acc.data.find(a => a.id === pid) || acc.data.find(a => /victyc/i.test(a.name)) || acc.data[0];
    token = pg.access_token;
  } else if (acc) {
    // Token d'usuari sense pàgines a la llista: es prova la pàgina directament.
    console.log('Facebook: pàgina llegida directament pel seu identificador.');
    const pg = await get(`${pid}?fields=access_token`).catch(e => { console.warn('Facebook pàgina:', e.message); return null; });
    if (pg?.access_token) token = pg.access_token;
    else throw new Error('El token no té accés a la pàgina de Victyc.');
  }
  const me = await get('me?fields=id,name,username,link,followers_count,fan_count');
  const old = prev?.facebook || {};

  const daily = Object.fromEntries((old.daily || []).map(d => [d.date, d]));
  const since = Math.floor(daysAgo(Object.keys(daily).length ? 4 : 29) / 1000), until = Math.floor(daysAgo(0) / 1000);
  await Promise.all(FB_METRICS.map(async m => {
    try {
      const j = await get(`${me.id}/insights?metric=${m}&period=day&since=${since}&until=${until}`);
      for (const v of j.data?.[0]?.values || []) {
        // end_time és el final del dia mesurat: la data del dia és el dia abans.
        const d = day(new Date(new Date(v.end_time) - 864e5));
        daily[d] = { ...(daily[d] || { date: d }), [m]: typeof v.value === 'number' ? v.value : null };
      }
    } catch (e) { console.warn(`Facebook ${m}:`, e.message); }
  }));

  const hist = Object.fromEntries((old.history || []).map(f => [f.date, f]));
  hist[day(new Date())] = { date: day(new Date()), followers: me.followers_count ?? null, likes: me.fan_count ?? null };

  // Els comentaris demanen un permís més (pages_read_user_content): si no hi és, es llegeix la resta.
  const base = 'id,message,created_time,permalink_url,shares';
  const rc = ',reactions.summary(total_count).limit(0)', cm = ',comments.summary(total_count).limit(0)';
  let pl = { data: [] };
  for (const extra of [',full_picture' + rc + cm, ',full_picture' + rc, ',full_picture', '']) {
    try { pl = await get(`${me.id}/published_posts?fields=${base}${extra}&limit=25`); break; } catch (e) { console.warn('Facebook posts:', e.message.slice(0, 90)); }
  }
  const posts = [];
  for (const p of pl.data || []) {
    const ins = {};
    await Promise.all(['post_media_view', 'post_impressions_unique', 'post_clicks'].map(async m => {
      try { ins[m] = (await get(`${p.id}/insights?metric=${m}`)).data?.[0]?.values?.[0]?.value ?? null; } catch { ins[m] = null; /* mètrica no disponible */ }
    }));
    posts.push({
      id: p.id, date: p.created_time, caption: (p.message || '').slice(0, 140), permalink: p.permalink_url, image: p.full_picture || null,
      views: ins.post_media_view, reach: ins.post_impressions_unique, clicks: ins.post_clicks,
      reactions: p.reactions?.summary?.total_count ?? null, comments: p.comments?.summary?.total_count ?? null, shares: p.shares?.count ?? 0,
    });
  }
  const sorted = o => Object.values(o).sort((a, b) => a.date.localeCompare(b.date)).slice(-400);
  return { name: me.name, username: me.username || null, link: me.link, followers: me.followers_count ?? null, likes: me.fan_count ?? null, history: sorted(hist), daily: sorted(daily), posts };
}

// ---------- YouTube ----------
// Dades públiques del canal (YouTube Data API v3) amb el token de Google de la federació.
const YT = 'https://www.googleapis.com/youtube/v3';
async function collectYT() {
  const token = process.env.GSC_ACCESS_TOKEN;
  if (!token) return { error: 'Falta la connexió amb Google.' };
  const handle = process.env.YT_HANDLE || '@victyc';
  const get = path => getJSON(`${YT}/${path}`, { headers: { authorization: `Bearer ${token}` } });
  const ch = (await get(`channels?part=snippet,statistics,contentDetails&forHandle=${encodeURIComponent(handle)}`)).items?.[0];
  if (!ch) throw new Error(`No s'ha trobat el canal ${handle}.`);
  const st = ch.statistics || {};
  const num = v => v == null ? null : Number(v);
  const uploads = ch.contentDetails?.relatedPlaylists?.uploads;
  let videos = [];
  if (uploads) {
    const pl = await get(`playlistItems?part=contentDetails&maxResults=50&playlistId=${uploads}`).catch(() => ({ items: [] }));
    const ids = (pl.items || []).map(i => i.contentDetails.videoId);
    if (ids.length) {
      const vs = await get(`videos?part=snippet,statistics,contentDetails&id=${ids.join(',')}`);
      const secs = d => { const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(d || '') || []; return (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0); };
      videos = (vs.items || []).map(v => ({
        id: v.id, date: v.snippet.publishedAt, title: (v.snippet.title || '').slice(0, 140), permalink: `https://www.youtube.com/watch?v=${v.id}`,
        image: v.snippet.thumbnails?.high?.url || v.snippet.thumbnails?.medium?.url || v.snippet.thumbnails?.default?.url || null,
        duration: secs(v.contentDetails?.duration), type: secs(v.contentDetails?.duration) <= 180 ? 'Short' : 'Vídeo',
        views: num(v.statistics?.viewCount), likes: num(v.statistics?.likeCount), comments: num(v.statistics?.commentCount),
      })).sort((a, b) => b.date.localeCompare(a.date));
    }
  }
  const old = prev?.youtube || {};
  const hist = Object.fromEntries((old.history || []).map(f => [f.date, f]));
  hist[day(new Date())] = { date: day(new Date()), subscribers: num(st.subscriberCount), views: num(st.viewCount) };
  return {
    handle: ch.snippet?.customUrl || handle, name: ch.snippet?.title, subscribers: num(st.subscriberCount), views: num(st.viewCount),
    videoCount: num(st.videoCount), videos,
    history: Object.values(hist).sort((a, b) => a.date.localeCompare(b.date)).slice(-400),
  };
}

// ---------- Google Analytics ----------
// Visites de victyc.com (Analytics Data API v1beta) amb el token de Google de la federació.
// Només compten els visitants que accepten les cookies a l'avís de la web.
const GA = 'https://analyticsdata.googleapis.com/v1beta/properties/' + (process.env.GA_PROPERTY || '571680383');
async function collectGA() {
  const token = process.env.GSC_ACCESS_TOKEN;
  if (!token) return { error: 'Falta la connexió amb Google.' };
  const post = (path, body) => getJSON(`${GA}:${path}`, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const M = ['activeUsers', 'sessions', 'screenPageViews', 'engagementRate'];
  const mets = M.map(name => ({ name }));
  const row = (r, from = 0) => Object.fromEntries(M.map((k, i) => [k, Number(r?.metricValues?.[i + from]?.value ?? 0)]));
  const R28 = { startDate: '28daysAgo', endDate: 'yesterday' }, P28 = { startDate: '56daysAgo', endDate: '29daysAgo' };
  const [daily, tot, pages, chans, countries, rt] = await Promise.all([
    post('runReport', { dateRanges: [{ startDate: '90daysAgo', endDate: 'today' }], dimensions: [{ name: 'date' }], metrics: mets, orderBys: [{ dimension: { dimensionName: 'date' } }], limit: 100 }),
    post('runReport', { dateRanges: [R28, P28], metrics: mets }),
    post('runReport', { dateRanges: [R28], dimensions: [{ name: 'pagePath' }], metrics: [{ name: 'screenPageViews' }, { name: 'activeUsers' }], orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }], limit: 100 }),
    post('runReport', { dateRanges: [R28], dimensions: [{ name: 'sessionDefaultChannelGroup' }], metrics: [{ name: 'sessions' }], orderBys: [{ metric: { metricName: 'sessions' }, desc: true }], limit: 20 }),
    post('runReport', { dateRanges: [R28], dimensions: [{ name: 'country' }], metrics: [{ name: 'activeUsers' }], orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }], limit: 20 }),
    post('runRealtimeReport', { metrics: [{ name: 'activeUsers' }] }).catch(() => null),
  ]);
  // Amb dos períodes, l'API afegeix la dimensió dateRange: date_range_0 = actual, date_range_1 = anterior.
  const byRange = Object.fromEntries((tot.rows || []).map(r => [r.dimensionValues?.[0]?.value || 'date_range_0', row(r)]));
  const iso = d => `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
  return {
    property: GA.split('/').pop(),
    daily: (daily.rows || []).map(r => ({ date: iso(r.dimensionValues[0].value), ...row(r) })),
    totals28: byRange.date_range_0 || row(null), prev28: byRange.date_range_1 || row(null),
    pages: (pages.rows || []).map(r => ({ key: r.dimensionValues[0].value, views: Number(r.metricValues[0].value), users: Number(r.metricValues[1].value) })),
    channels: (chans.rows || []).map(r => ({ key: r.dimensionValues[0].value, sessions: Number(r.metricValues[0].value) })),
    countries: (countries.rows || []).map(r => ({ key: r.dimensionValues[0].value, users: Number(r.metricValues[0].value) })),
    realtime: rt ? Number(rt.rows?.[0]?.metricValues?.[0]?.value ?? 0) : null,
  };
}

// ---------- TikTok ----------
const TT = 'https://open.tiktokapis.com/v2';
async function collectTT() {
  const { TT_CLIENT_KEY: key, TT_CLIENT_SECRET: secret, TT_REFRESH_TOKEN: refresh } = process.env;
  if (!key || !secret || !refresh) return { pending: true };
  const tok = await getJSON(`${TT}/oauth/token/`, {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_key: key, client_secret: secret, grant_type: 'refresh_token', refresh_token: refresh }),
  });
  if (!tok.access_token) throw new Error(tok.error_description || tok.error || 'No s\'ha pogut connectar amb TikTok.');
  if (tok.refresh_token && tok.refresh_token !== refresh && process.env.TT_NEW_REFRESH_FILE) {
    fs.writeFileSync(process.env.TT_NEW_REFRESH_FILE, tok.refresh_token, { mode: 0o600 });
  }
  const auth = { Authorization: `Bearer ${tok.access_token}` };
  const u = (await getJSON(`${TT}/user/info/?fields=open_id,username,display_name,follower_count,following_count,likes_count,video_count`, { headers: auth })).data?.user || {};
  const vl = await getJSON(`${TT}/video/list/?fields=id,title,video_description,create_time,cover_image_url,share_url,duration,view_count,like_count,comment_count,share_count`, {
    method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ max_count: 20 }),
  });
  const old = prev?.tiktok || {};
  const hist = Object.fromEntries((old.history || []).map(f => [f.date, f]));
  hist[day(new Date())] = { date: day(new Date()), followers: u.follower_count, likes: u.likes_count };
  const videos = (vl.data?.videos || []).map(v => ({
    id: v.id, date: new Date(v.create_time * 1000).toISOString(), caption: (v.title || v.video_description || '').slice(0, 140),
    permalink: v.share_url, image: v.cover_image_url || null, duration: v.duration, views: v.view_count, likes: v.like_count, comments: v.comment_count, shares: v.share_count,
  }));
  return {
    username: u.username, name: u.display_name, followers: u.follower_count, follows: u.following_count,
    likes: u.likes_count, videoCount: u.video_count, videos,
    history: Object.values(hist).sort((a, b) => a.date.localeCompare(b.date)).slice(-400),
  };
}

// ---------- execució ----------
const safe = async (name, fn) => {
  try { return await fn(); } catch (e) { console.error(`${name}:`, e.message); return { error: e.message }; }
};
const [facebook, google, instagram, tiktok, youtube, analytics] = await Promise.all([safe('Facebook', collectFB), safe('Search Console', collectGSC), safe('Instagram', collectIG), safe('TikTok', collectTT), safe('YouTube', collectYT), safe('Analytics', collectGA)]);

// Si una font falla, es mantenen les dades anteriors i es marca l'error.
const keep = (now, old) => now.error && old && !old.error ? { ...old, error: now.error, stale: true } : now;
const data = {
  generated: new Date().toISOString(),
  google: keep(google, prev?.google),
  analytics: keep(analytics, prev?.analytics),
  instagram: keep(instagram, prev?.instagram),
  tiktok: keep(tiktok, prev?.tiktok),
  youtube: keep(youtube, prev?.youtube),
  facebook: keep(facebook, prev?.facebook),
};

fs.mkdirSync(OUT.split('/').slice(0, -1).join('/') || '.', { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(encrypt(data, salt)) + '\n');
console.log(`Desat ${OUT}. Google: ${data.google.error ? 'error' : 'ok'} · Analytics: ${data.analytics.error ? 'error' : 'ok'} · Instagram: ${data.instagram.error ? 'error' : 'ok'} · TikTok: ${data.tiktok.pending ? 'pendent' : data.tiktok.error ? 'error' : 'ok'} · YouTube: ${data.youtube.error ? 'error' : 'ok'} · Facebook: ${data.facebook.pending ? 'pendent' : data.facebook.error ? 'error' : 'ok'}`);
