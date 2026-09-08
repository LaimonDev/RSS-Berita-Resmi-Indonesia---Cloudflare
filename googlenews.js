// All freshness decisions use the publisher's original publication time.
const MARKET_QUERY = '(saham OR IHSG OR emiten OR bursa OR dividen OR IPO OR obligasi OR "reksa dana" OR rupiah OR kurs OR valas OR "suku bunga" OR inflasi OR "bank sentral" OR "kebijakan moneter" OR "pasar modal" OR "arus modal" OR emas OR komoditas OR "harga minyak" OR "batu bara" OR nikel OR CPO OR akuisisi OR merger OR laba)';
// User-supplied recognition hints; not an authoritative list of currently active listings.
const INDONESIAN_TICKERS = new Set(`
AADI|ABBA|ABDA|ABMM|ACES|ACRO|ACST|ADES|ADMF|ADMG|ADMR|ADRO|AEGS|AGAR|AGII|AGRO|AGRS|AHAP|AIMS|AISA|AKKU|AKPI|AKRA|ALDO|
ALII|ALTO|AMAG|AMAR|AMIN|AMMN|AMMS|AMOR|AMRT|ANDI|ANJT|APEX|APIC|APLI|APLN|APOL|ARCI|ARGO|ARII|ARKA|ARKO|ARMY|ARNA|ARTA|
ARTI|ARTO|ASBI|ASDM|ASHA|ASIA|ASJT|ASLI|ASMI|ASPI|ASRI|ASRM|ASSA|ATIC|ATLA|ATPK|AVIA|AWAN|AXIO|AYAM|AYLS|BABP|BABY|BACA|
BACH|BALI|BANK|BAPA|BAPI|BATA|BATR|BAUT|BAYU|BBHI|BBKP|BBLD|BBRM|BBSI|BBSS|BBYB|BCAP|BCIC|BCIP|BDKR|BDMN|BEBS|BEEF|BEER|
BELL|BESS|BEST|BFIN|BGTG|BHAT|BHIT|BIKA|BIKE|BINA|BINO|BIPI|BIPP|BIRD|BISI|BKDP|BKSL|BKSW|BLES|BLOG|BLTA|BLTZ|BLUE|BMAS|
BMBL|BMHS|BMRI|BMSR|BMTR|BNBA|BNBR|BNGA|BNII|BNLI|BOAT|BOBA|BOGA|BOLA|BOLT|BORN|BOSS|BPFI|BPII|BPTR|BRAM|BREN|BRIS|BRMS|
BRNA|BRPT|BRRC|BSBK|BSDE|BSIM|BSML|BSSR|BTEK|BTEL|BTON|BTPN|BTPS|BUAH|BUDI|BUKA|BUKK|BULL|BUMI|BUVA|BVIC|BWPT|BYAN|CAKK|
CAMP|CANI|CARE|CARS|CASA|CASH|CASS|CBMF|CBRE|CBUT|CCSI|CDIA|CEKA|CENT|CFIN|CHIP|CINT|CITA|CKRA|CLPI|CMNP|CMNT|CMPP|CMRY|
CNKO|CNMA|COAL|COCO|COIN|COWL|CPGT|CPIN|CPRO|CRSN|CSAP|CSIS|CSRA|CTBN|CTRA|CTTH|CYBR|DADA|DAJK|DART|DATA|DAVO|DAYA|DCII|
DEAL|DEFI|DEPO|DEWA|DEWI|DFAM|DGIK|DGNS|DGWG|DIGI|DILD|DIVA|DKFT|DMMX|DMND|DNAR|DNET|DOID|DOOH|DOSS|DPNS|DPUM|DRMA|DSFI|
DSNG|DSSA|DUCK|DUTI|DVLA|DWGL|DYAN|ECII|EDGE|EDJSA|EDJSB|EKAD|ELIT|ELPI|ELSA|ELTY|EMAS|EMDE|EMMI|EMTK|ENAK|ENRG|ENVY|ENZO|
EPAC|EPMT|ERAA|ERTX|ESIP|ESSA|ESTA|ESTI|ETWA|EURO|EXCL|FAPA|FAST|FASW|FILM|FIMP|FINN|FIRE|FISH|FITT|FLMC|FMII|FOLK|FORE|
FORU|FORZ|FUJI|FUTR|FWCT|GAMA|GDWU|GEMA|GEMS|GGRP|GHON|GJTL|GLOB|GLVA|GMCW|GMFI|GOLD|GOLL|GOOD|GOTO|GPRA|GPSO|GREN|GRIA|
GRPH|GRPM|GSMF|GTBO|GTRA|GTSI|GULA|GUNA|GZCO|HADE|HAIS|HAJJ|HALO|HATM|HBAT|HDFA|HDIT|HDTX|HEAL|HELI|HERO|HEXA|HGII|HILL|
HITS|HOKI|HOME|HOMI|HOPE|HOTL|HRME|HRTA|HRUM|HUMI|HYGN|IATA|IBFN|IBOS|ICON|IDEA|IFII|IFSH|IGAR|IIKP|IKAN|IKPM|IMAS|IMJS|
IMPC|INAF|INAI|INCF|INCI|INCO|INDO|INDS|INDX|INDY|INET|INKP|INOV|INPP|INPS|INRU|INTA|INTD|INTP|INVS|IOTF|IPAC|IPCC|IPCM|
IPOL|IPPE|IPTV|IRRA|IRSX|ISAP|ISAT|ISSP|ITMA|ITTG|JAKA|JASS|JAST|JAWA|JAYA|JECC|JECX|JGLE|JIHD|JKON|JKSW|JMAS|JPFA|JRPT|
JSKY|JSPT|JTPE|KAQI|KARK|KARW|KAYU|KBAG|KBLI|KBLM|KBLV|KBRI|KDSI|KDTN|KEEN|KEJU|KETR|KIJA|KING|KINO|KIOS|KJEN|KKES|KKGI|
KLBF|KLIN|KMDS|KMTR|KOBX|KOKA|KONI|KOPI|KOTA|KPAL|KPAS|KPIG|KRAH|KREN|KRYA|KSIX|LABA|LAPD|LCGP|LCKM|LEAD|LFLO|LIFE|LINK|
LIVE|LMAS|LMAX|LMPI|LOPI|LPGI|LPIN|LPKR|LPLI|LPPF|LPPS|LRNA|LTLS|LUCK|LUCY|MABA|MAGP|MAIN|MAMI|MAMIP|MANG|MANY|MAPB|MAPI|
MARI|MARK|MAXI|MAYA|MBAP|MBMA|MBSS|MCAS|MCOR|MDIA|MDIY|MDKA|MDLA|MDLN|MDRN|MEDC|MEDS|MEGA|MEJA|MENN|MERK|META|MFMI|MGLV|
MGNA|MGRO|MHKI|MICE|MIDI|MIKA|MINA|MINE|MIRA|MITI|MKAP|MKNT|MKPI|MKTR|MLBI|MLIA|MLPL|MLPT|MMIX|MMLP|MNCN|MOLI|MORA|MPMX|
MPOW|MPPA|MPRO|MREI|MSIN|MSJA|MTDL|MTEL|MTFN|MTLA|MTPS|MTSM|MTWI|MUTU|MYOH|MYRX|MYRXP|MYTX|NAIK|NANO|NASA|NASI|NATO|NAYZ|
NCKL|NELY|NEST|NETV|NFCX|NICE|NICK|NIKL|NINE|NIPS|NIRO|NISP|NOBU|NPGF|NRCA|NSSS|NTBK|NUSA|OASA|OBAT|OBMD|OCAP|OKAS|OLIV|
OMRE|OPMS|PACK|PADA|PAFI|PALM|PAMG|PANR|PANS|PBID|PBRX|PBSA|PCAR|PDES|PDPP|PEGE|PEHA|PEVE|PGEO|PGJO|PGLI|PGUN|PICO|PIPA|
PKPK|PLAS|PLIN|PMJS|PMMP|PNBN|PNBS|PNGO|PNIN|PNLF|PNSE|POLA|POLI|POLL|POLU|POLY|POOL|PORT|POSA|POWR|PPGL|PPRI|PPRO|PRAY|
PRDA|PRIM|PSAB|PSKT|PSSI|PTDU|PTPW|PTRO|PTSN|PTSP|PUDP|PURA|PURE|PURI|PWON|PYFA|PZZA|RAAM|RAFI|RAJA|RALS|RANC|RANS|RATU|
RBMS|RCCC|RDTX|REAL|RELF|RELI|RGAS|RIGS|RIMO|RLCO|RMKE|RMKO|ROCK|RODA|RONY|ROTI|RSGK|RUIS|RUNS|RYAN|SAFE|SAGE|SAME|SAPX|
SATU|SBAT|SBMA|SCMA|SCNP|SCPI|SDMU|SDPC|SDRA|SFAN|SGER|SGRO|SHID|SHIP|SIAP|SICO|SIDO|SILO|SIMA|SIMP|SINI|SIPD|SKBM|SKLT|
SKRN|SKYB|SLIS|SMBR|SMCB|SMDM|SMGA|SMIL|SMKM|SMLE|SMMA|SMMT|SMRA|SMRU|SNLK|SOCI|SOFA|SOHO|SOLA|SONA|SOSS|SOTS|SOUL|SPMA|
SPTO|SQBB|SQBI|SQMI|SRAJ|SRIL|SRSN|SRTG|SSIA|SSMS|STAA|STAR|STRK|STTP|SUDI|SUGI|SULI|SUPA|SURE|SURI|TALF|TAMA|TAMU|TAPG|
TARA|TAXI|TAYS|TBIG|TBLA|TBMS|TCID|TDPM|TEBE|TECH|TELE|TFAS|TFCO|TGKA|TGRA|TGUK|TIFA|TIRA|TIRT|TLDN|TLKM|TMAS|TMPI|TMPO|
TNCA|TOBA|TOOL|TOPS|TOSK|TOTL|TOTO|TOWR|TOYS|TPIA|TPMA|TRAM|TRGU|TRIL|TRIM|TRIN|TRIO|TRIS|TRJA|TRON|TRST|TRUB|TRUE|TRUK|
TRUS|TSPC|TUGU|UANG|UCID|UDNG|ULTJ|UNIC|UNIQ|UNIT|UNSP|UNTR|URBN|UVCR|VERN|VICI|VICO|VINS|VISI|VIVA|VKTR|VOKS|VRNA|VTNY|
WAPO|WEHA|WGSH|WICO|WIDI|WIFI|WIIM|WINE|WINR|WINS|WMPP|WMUU|WOMF|WOOD|WOWS|WSBP|YELO|YOII|YPAS|YULE|YUPI|ZATA|ZBRA|ZINC|
ZONE|CUAN|BAIK|PPRE|KLAS|PADI|LAJU|FPNI|SMDR|BBRI|HMSP|PANI|GIAA|MAHA|BTC|BITCOIN|XAU
`.trim().split(/\s*\|\s*/));
const SOURCES = [
  { id: 'technoz', source: 'Bloomberg Technoz > Market', domain: 'bloombergtechnoz.com', page: 'https://www.bloombergtechnoz.com/kanal/market' },
  { id: 'emitennews', source: 'EmitenNews > Emiten', domain: 'emitennews.com', page: 'https://emitennews.com/category/emiten' },
  { id: 'stockwatch', source: 'Stockwatch > Market', domain: 'stockwatch.id', page: 'https://stockwatch.id/category/market/' },
  { id: 'trust', source: 'EmitenTrust > Stock and Market', domain: 'emitentrust.com', page: 'https://emitentrust.com/stock-and-market' },
  { id: 'kabarbursa', source: 'KabarBursa > Market Hari Ini', domain: 'kabarbursa.com', page: 'https://www.kabarbursa.com/market-hari-ini' },
  { id: 'bloomberg', source: 'Bloomberg > Market Indonesia', domain: 'bloomberg.com', page: '', english: true,
    query: 'site:bloomberg.com/news (Indonesia OR Indonesian OR rupiah OR "Jakarta Composite") (stocks OR market OR markets OR bonds OR equities OR investment OR rates OR inflation OR "central bank" OR monetary OR currency OR commodities OR gold OR oil OR coal OR nickel OR "palm oil")' }
].map(source => ({ ...source, feed: 'https://news.google.com/rss/search?' + new URLSearchParams({
  q: (source.query || `site:${source.domain} ${MARKET_QUERY}`) + ' when:1h',
  hl: source.english ? 'en-US' : 'id', gl: source.english ? 'US' : 'ID', ceid: source.english ? 'US:en' : 'ID:id'
}) }));
const MAX_AGE_MS = 30 * 60 * 1000;
const MAX_SEND = 5;
const articleCache = new Map();
const resolvedCache = new Map();

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (request.method === 'GET' && path === '/feeds') return Response.json(SOURCES);
    // Opening the Worker must not accidentally publish to Telegram.
    if (request.method === 'GET' && path === '/') return Response.json({ ok: true, max_age_minutes: 30, cron: '*/5 * * * *', feeds: '/feeds', preview: '/preview' });
    if (request.method === 'GET' && path === '/preview') return Response.json(await collectNews(new Network()));
    if (request.method === 'POST' && path === '/run') {
      if (!env.RUN_TOKEN || request.headers.get('Authorization') !== 'Bearer ' + env.RUN_TOKEN) return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
      return Response.json(await runBot(env));
    }
    return new Response('Not found', { status: 404 });
  },
  async scheduled(event, env, ctx) { ctx.waitUntil(runBot(env).then(result => console.log(JSON.stringify(result)))); }
};

// Count redirects too. Keep below Workers Free's 50 outgoing requests per invocation.
class Network {
  constructor(limit = 48) { this.limit = limit; this.used = 0; }
  get remaining() { return this.limit - this.used; }
  async request(url, options = {}) {
    if (this.remaining <= 0) throw new Error('request_budget');
    this.used++;
    return fetch(url, { ...options, redirect: 'manual', signal: AbortSignal.timeout(12000) });
  }
  async text(url, allowed, options = {}) {
    for (let hops = 0; hops < 4; hops++) {
      if (!allowed(url)) throw new Error('invalid_domain');
      const res = await this.request(url, { ...options, headers: { 'User-Agent': 'KilasBursaBot/2.0', ...options.headers } });
      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get('location');
        await res.body?.cancel();
        if (!location) throw new Error('redirect_without_location');
        url = new URL(location, url).href;
        continue;
      }
      if (!res.ok) { await res.body?.cancel(); throw new Error('HTTP_' + res.status); }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let html = '', size = 0;
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          size += value.byteLength;
          if (size > 2500000) throw new Error('response_too_large');
          html += decoder.decode(value, { stream: true });
        }
        html += decoder.decode();
      } finally { await reader.cancel().catch(() => {}); }
      return { html, url };
    }
    throw new Error('too_many_redirects');
  }
}
function decodeEntities(value) {
  const names = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—' };
  return String(value || '').replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp|hellip|ndash|mdash);/gi, (raw, entity) => {
    if (entity[0] !== '#') return names[entity.toLowerCase()] || raw;
    const n = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
  });
}
function cleanText(value) {
  return decodeEntities(String(value || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}
function attributes(tag) {
  const result = {};
  for (const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) result[m[1].toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? m[4]);
  return result;
}
function httpsUrl(value, base) {
  if (!value) return '';
  try {
    const u = new URL(decodeEntities(value), base);
    if (u.protocol !== 'https:' || u.username || u.password || (u.port && u.port !== '443')) return '';
    u.hash = '';
    return u.href;
  } catch { return ''; }
}
function belongs(url, domain) {
  const safe = httpsUrl(url);
  if (!safe) return false;
  const host = new URL(safe).hostname;
  return host === domain || host === 'www.' + domain;
}
function normalizeUrl(value) {
  const safe = httpsUrl(value);
  if (!safe) return '';
  const u = new URL(safe);
  u.hostname = u.hostname.replace(/^www\./, '');
  for (const key of [...u.searchParams.keys()]) if (/^(utm_|fbclid$|gclid$|srnd$|ref$|output$|oc$)/i.test(key)) u.searchParams.delete(key);
  u.pathname = u.pathname.replace(/\/+$/, '') || '/';
  u.searchParams.sort();
  return u.href;
}
function isArticleUrl(url, source) {
  if (!belongs(url, source.domain)) return false;
  const path = new URL(url).pathname;
  if (/\.(?:xml|jpg|jpeg|png|webp|pdf)$/i.test(path)) return false;
  switch (source.id) {
    case 'technoz': return /^\/detail-news\/\d+\/[^/]+\/?$/.test(path);
    case 'emitennews': return /^\/news\/[^/]+\/?$/.test(path);
    case 'kabarbursa': return /^\/(market-hari-ini|makro|aksi-korporasi|regulasi-market)\/[a-z0-9]+(?:-[a-z0-9]+)+\/?$/.test(path);
    case 'bloomberg': return /^\/news\/articles\/\d{4}-\d{2}-\d{2}\/[^/]+\/?$/.test(path);
    default: return /^\/[a-z0-9]+(?:-[a-z0-9]+){3,}\/?$/i.test(path) && !/^\/(category|tag|author|page|stock-and-market|other-market)(\/|$)/i.test(path);
  }
}
function tagValue(xml, tag) { return xml.match(new RegExp('<' + tag + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + tag + '>', 'i'))?.[1] || ''; }
function fresh(timestamp, now = Date.now()) { return Number.isFinite(timestamp) && timestamp <= now && now - timestamp <= MAX_AGE_MS; }
function parseRss(xml, source, now = Date.now()) {
  if (!/<rss\b/i.test(xml)) throw new Error('invalid_rss_response');
  return [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)].map(m => ({
    title: cleanText(tagValue(m[1], 'title')), link: httpsUrl(cleanText(tagValue(m[1], 'link'))),
    timestamp: Date.parse(cleanText(tagValue(m[1], 'pubDate'))), source, via: 'rss'
  })).filter(item => item.title && item.link && fresh(item.timestamp, now)).sort((a, b) => b.timestamp - a.timestamp).slice(0, 8);
}
function discoverLinks(html, source) {
  const unique = new Map();
  for (const m of html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attr = attributes(m[1]);
    const link = httpsUrl(attr.href, source.page);
    const title = cleanText(m[2]) || cleanText(attr.title);
    if (title.length < 18 || !isArticleUrl(link, source)) continue;
    if (!unique.has(normalizeUrl(link))) unique.set(normalizeUrl(link), { title, link, source, via: 'publisher' });
  }
  return [...unique.values()].slice(0, 12);
}
function cacheGet(cache, key) {
  const row = cache.get(key);
  if (!row) return undefined;
  if (row.expires <= Date.now()) { cache.delete(key); return undefined; }
  return row.value;
}
function cachePut(cache, key, value, ttl) {
  if (cache.size >= 500) cache.delete(cache.keys().next().value);
  cache.set(key, { value, expires: Date.now() + ttl });
}
async function resolveGoogle(link, source, net) {
  if (isArticleUrl(link, source)) return link;
  if (!belongs(link, 'news.google.com')) throw new Error('invalid_domain');
  const cached = cacheGet(resolvedCache, link);
  if (cached && isArticleUrl(cached, source)) return cached;
  const id = new URL(link).pathname.match(/\/(?:articles|read)\/([\w-]+)$/)?.[1];
  if (!id) throw new Error('invalid_google_link');
  try {
    const binary = atob(id.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(id.length / 4) * 4, '='));
    const embedded = binary.match(/https:\/\/[^\x00-\x20\x7f-\xff]+/)?.[0];
    if (embedded && isArticleUrl(embedded, source)) { cachePut(resolvedCache, link, embedded, MAX_AGE_MS); return embedded; }
  } catch { /* New Google IDs require server resolution. */ }
  const page = await net.text('https://news.google.com/rss/articles/' + id, url => belongs(url, 'news.google.com') || isArticleUrl(url, source));
  if (isArticleUrl(page.url, source)) return page.url;
  let signature = '', timestamp = '';
  for (const tag of page.html.matchAll(/<[^>]+data-n-a-sg[^>]*>/gi)) {
    const attr = attributes(tag[0]);
    if (attr['data-n-a-sg'] && /^\d+$/.test(attr['data-n-a-ts'] || '')) { signature = attr['data-n-a-sg']; timestamp = attr['data-n-a-ts']; break; }
  }
  if (!signature) throw new Error('google_decoder_unavailable');
  // Internal Google protocol. Failure never falls back to sending a Google URL.
  const context = [['X', 'X', ['X', 'X'], null, null, 1, 1, 'US:en', null, 1, null, null, null, null, null, 0, 1], 'X', 'X', 1, [1, 1, 1], 1, 1, null, 0, 0, null, 0];
  const payload = [['Fbv4je', JSON.stringify(['garturlreq', context, id, Number(timestamp), signature])]];
  const response = await net.text('https://news.google.com/_/DotsSplashUi/data/batchexecute', url => belongs(url, 'news.google.com'), {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
    body: new URLSearchParams({ 'f.req': JSON.stringify([payload]) }).toString()
  });
  for (const line of response.html.split('\n')) {
    if (!line.trim().startsWith('[')) continue;
    try {
      for (const row of JSON.parse(line)) {
        if (row[1] !== 'Fbv4je' || typeof row[2] !== 'string') continue;
        const data = JSON.parse(row[2]);
        if (data[0] === 'garturlres' && isArticleUrl(data[1], source)) { cachePut(resolvedCache, link, data[1], MAX_AGE_MS); return data[1]; }
      }
    } catch { /* Ignore unrelated RPC chunks. */ }
  }
  throw new Error('google_decoder_failed');
}
function jsonNodes(html) {
  const result = [];
  function visit(value) {
    if (Array.isArray(value)) { value.forEach(visit); return; }
    if (!value || typeof value !== 'object') return;
    result.push(value);
    if (value['@graph']) visit(value['@graph']);
    if (value.mainEntity) visit(value.mainEntity);
  }
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (attributes(m[1]).type !== 'application/ld+json') continue;
    try { visit(JSON.parse(m[2])); } catch { /* Invalid metadata is not evidence. */ }
  }
  return result;
}
function publishedTimestamp(value) {
  const text = String(value || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(Z|[+-]\d{2}:?\d{2})$/i.test(text)) return NaN;
  const [year, month, day] = text.slice(0, 10).split('-').map(Number);
  if (day < 1 || day > new Date(Date.UTC(year, month, 0)).getUTCDate() || month < 1 || month > 12) return NaN;
  if (Number(text.slice(11, 13)) > 23) return NaN;
  return Date.parse(text);
}
function extractArticle(html, link, source) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || html;
  const meta = {};
  for (const m of head.matchAll(/<meta\b[^>]*>/gi)) {
    const a = attributes(m[0]); const key = (a.property || a.name || a.itemprop || '').toLowerCase();
    if (key && a.content) (meta[key] ||= []).push(a.content);
  }
  const first = key => meta[key]?.[0] || '';
  let canonical = link;
  for (const m of head.matchAll(/<link\b[^>]*>/gi)) {
    const a = attributes(m[0]);
    if ((a.rel || '').toLowerCase().split(/\s+/).includes('canonical')) { canonical = httpsUrl(a.href, link); break; }
  }
  if (!isArticleUrl(canonical, source)) throw new Error('not_article');
  if (normalizeUrl(canonical) !== normalizeUrl(link)) throw new Error('canonical_mismatch');
  const matching = jsonNodes(html).filter(node => {
    if (![].concat(node['@type'] || []).some(type => /^(NewsArticle|Article|ReportageNewsArticle|WebPage)$/.test(type))) return false;
    const identity = node.mainEntityOfPage?.['@id'] || node.mainEntityOfPage?.url || (typeof node.mainEntityOfPage === 'string' ? node.mainEntityOfPage : '') || node.url || node['@id'];
    return identity && normalizeUrl(identity) === normalizeUrl(canonical);
  });
  const story = matching.find(n => /Article/.test([].concat(n['@type']).join(' '))) || matching[0];
  const title = cleanText(story?.headline || first('og:title') || first('twitter:title') || tagValue(html, 'h1'));
  if (!title || /^(market archives|berita terkini market|emitennews\.com - berita emiten)/i.test(title)) throw new Error('not_article');
  const dateValues = [...(meta['article:published_time'] || []), ...(meta['datepublished'] || []), ...matching.map(n => n.datePublished).filter(Boolean)];
  let dates = dateValues.map(publishedTimestamp);
  if (source.id === 'emitennews' && !dates.length) {
    const date = html.match(/<span\b[^>]*class=["'][^"']*\btime-posted\b[^"']*["'][^>]*>([\s\S]*?)<\/span>/i)?.[1];
    const m = cleanText(date).match(/^(\d{2})\/(\d{2})\/(\d{4}),\s*(\d{2}):(\d{2})\s*WIB$/);
    if (m) dates = [publishedTimestamp(`${m[3]}-${m[2]}-${m[1]}T${m[4]}:${m[5]}:00+07:00`)];
  }
  // No dateModified fallback, no runtime timezone guess, no Date.now() fallback.
  if (!dates.length || dates.some(d => !Number.isFinite(d))) throw new Error('unverified_publish_time');
  if (Math.max(...dates) - Math.min(...dates) > 120000) throw new Error('conflicting_publish_time');
  const timestamp = Math.min(...dates);
  const description = cleanText(story?.description || first('og:description') || first('description'));
  const section = cleanText([first('article:section'), ...matching.flatMap(n => [].concat(n.articleSection || []))].join(' '));
  const img = story?.image;
  const jsonImage = typeof img === 'string' ? img : Array.isArray(img) ? (typeof img[0] === 'string' ? img[0] : img[0]?.url) : img?.url;
  const image = httpsUrl(first('og:image') || first('twitter:image') || first('twitter:image:src') || jsonImage, canonical);
  return { source: source.source, title, link: canonical, timestamp, published_at: new Date(timestamp).toISOString(), image, description, section };
}
const MARKET_WORDS = /\b(saham|ihsg|emiten|bursa|dividen|ipo|rights? issue|buyback|obligasi|reksa\s?dana|rupiah|kurs|valas|suku bunga|bi[ -]?rate|pasar modal|arus modal|inflasi|deflasi|bank sentral|kebijakan moneter|imbal hasil|surat utang|sbn|stocks?|equities|bonds?|yields?|interest rates?|stock markets?|capital markets?|currency|inflation|deflation|central banks?|monetary policy|capital flows?)\b/i;
const COMMODITY_WORDS = /\b(emas|minyak|batu bara|batubara|nikel|cpo|sawit|tembaga|komoditas|gold|oil|coal|nickel|palm oil|copper|commodit(?:y|ies))\b/i;
const PRICE_WORDS = /\b(harga|pasokan|permintaan|produksi|ekspor|impor|berjangka|perdagangan|ekspor|prices?|supply|demand|production|exports?|imports?|futures|trading)\b/i;
const MARKET_SECTION = /\b(market|markets|emiten|pasar modal|bursa|saham|korporasi|obligasi|reksa\s?dana)\b/i;
const CORPORATE_WORDS = /\b(laba|pendapatan|akuisisi|merger|direksi|direktur|komisaris|restrukturisasi|kinerja keuangan|earnings|profit|revenue|acquisitions?|mergers?)\b/i;
const DOMESTIC = /\b(indonesia[n]?|rupiah|ihsg|bei|ojk|bursa efek indonesia|jakarta composite|bank indonesia|idx|sbn|sun|danantara)\b/i;
// These symbols also occur as ordinary words/names. Require explicit ticker notation.
const AMBIGUOUS_TICKERS = new Set(('AGAR|AIMS|ALDO|AMAR|AMIN|AMOR|ANDI|APEX|ARGO|ARMY|ARTA|ARTI|ASIA|ASLI|AWAN|AYAM|BABY|BACA|BACH|BALI|BANK|BATA|BAUT|BAYU|BEEF|BEER|BELL|BEST|BIKE|BINA|BIRD|BLOG|BLUE|BOAT|BOBA|BOGA|BOLA|BOLT|BORN|BOSS|BUAH|BUDI|BUKA|BULL|BUMI|CAMP|CARE|CARS|CASA|CASH|CENT|CHIP|CINT|CITA|COAL|COCO|COIN|COWL|DADA|DART|DATA|DAYA|DEAL|DEFI|DEPO|DEWA|DEWI|DIGI|DIVA|DUCK|DUTI|EDGE|ELIT|ELSA|EMAS|ENAK|ENVY|EURO|FAST|FILM|FIRE|FISH|FOLK|FORE|FUJI|GAMA|GEMA|GEMS|GOLD|GOOD|GULA|GUNA|HALO|HEAL|HELI|HERO|HILL|HITS|HOKI|HOME|HOPE|ICON|IDEA|IKAN|INDO|JAKA|JAWA|JAYA|KAYU|KEEN|KEJU|KING|KINO|KIOS|KOKA|KONI|KOPI|KOTA|LABA|LAPD|LEAD|LIFE|LINK|LIVE|LUCK|LUCY|MAIN|MAMI|MANG|MANY|MARI|MARK|MAXI|MAYA|MEDS|MEGA|MEJA|MERK|META|MICE|MIDI|MIKA|MINA|MINE|MIRA|MUTU|NAIK|NANO|NASA|NASI|NATO|NEST|NICE|NICK|NINE|NUSA|OBAT|PACK|PADA|PALM|PANS|PICO|PIPA|POLA|POLI|POLL|POOL|PORT|PRAY|PSSI|PURA|PURE|PURI|RAFI|RAJA|RATU|REAL|RIGS|ROCK|RODA|RONY|ROTI|RUNS|RYAN|SAFE|SAGE|SAME|SATU|SHIP|SIAP|SILO|SINI|SOFA|SOHO|SOLA|SOUL|STAR|SUDI|SURE|SURI|TAMA|TAMU|TARA|TAXI|TECH|TIFA|TIRA|TOBA|TOOL|TOPS|TOTO|TOYS|TRAM|TRIM|TRIO|TRON|TRUE|TRUK|TUGU|UANG|UNIT|VISI|VIVA|WIFI|WINE|WINS|WOOD|WOWS|YUPI|ZONE').split('|'));
function hasListedCompanyContext(text) {
  if (!CORPORATE_WORDS.test(text)) return false;
  for (const match of text.matchAll(/\b[A-Z]{4,5}\b/g)) {
    const code = match[0];
    if (!INDONESIAN_TICKERS.has(code)) continue;
    if (!AMBIGUOUS_TICKERS.has(code)) return true;
    const explicit = new RegExp('(?:\\(\\s*' + code + '\\s*\\)|\\b(?:IDX|BEI)\\s*:\\s*' + code + '\\b|\\b(?:kode saham|ticker)\\s+' + code + '\\b)');
    if (explicit.test(text)) return true;
  }
  return false;
}
function relevant(article, source) {
  // Story metadata only: navigation, related stories and footers cannot supply relevance.
  const text = [article.title, article.description].filter(Boolean).join(' ');
  const marketRelated = MARKET_WORDS.test(text)
    || (COMMODITY_WORDS.test(text) && PRICE_WORDS.test(text))
    || (MARKET_SECTION.test(article.section || '') && CORPORATE_WORDS.test(text))
    || hasListedCompanyContext(text);
  if (!marketRelated) return false;
  // Only Bloomberg.com requires an explicit Indonesian subject. Domestic publishers
  // may cover any financial-market topic without naming a listed company or ticker.
  if (source.id === 'bloomberg') return DOMESTIC.test(article.title);
  return true;
}
async function verifyCandidate(candidate, net) {
  const { source } = candidate;
  const link = await resolveGoogle(candidate.link, source, net);
  const key = normalizeUrl(link);
  const cached = cacheGet(articleCache, key);
  if (cached) {
    if (cached.error) throw new Error(cached.error);
    if (!fresh(cached.timestamp)) throw new Error('old_article');
    return cached;
  }
  try {
    const page = await net.text(link, url => isArticleUrl(url, source));
    const item = extractArticle(page.html, page.url, source);
    if (!fresh(item.timestamp)) throw new Error('old_or_future_article');
    if (!relevant(item, source)) throw new Error('not_indonesia_market');
    item.article_key = await makeKey('', normalizeUrl(item.link));
    cachePut(articleCache, key, item, MAX_AGE_MS);
    return item;
  } catch (error) {
    cachePut(articleCache, key, { error: error.message }, 2 * 60 * 1000);
    throw error;
  }
}
async function collectNews(net, excludedLinks = new Set()) {
  const report = { ok: true, checked_feeds: 0, checked_pages: 0, candidates: 0, verified: 0, skipped: {}, errors: [], items: [] };
  const queues = [];
  const offset = Math.floor(Date.now() / 300000) % SOURCES.length;
  const ordered = [...SOURCES.slice(offset), ...SOURCES.slice(0, offset)];
  for (const source of ordered) {
    let direct = [], rss = [];
    if (source.page) {
      report.checked_pages++;
      try { direct = discoverLinks((await net.text(source.page, url => belongs(url, source.domain))).html, source); }
      catch (error) { report.errors.push({ source: source.source, stage: 'publisher', error: error.message }); }
    }
    report.checked_feeds++;
    try { rss = parseRss((await net.text(source.feed, url => belongs(url, 'news.google.com'))).html, source); }
    catch (error) { report.errors.push({ source: source.source, stage: 'rss', error: error.message }); }
    const queue = [];
    for (let i = 0; i < Math.max(direct.length, rss.length); i++) {
      if (direct[i]) queue.push(direct[i]);
      if (rss[i]) queue.push(rss[i]);
    }
    queues.push(queue);
    report.candidates += queue.length;
  }
  const seen = new Set();
  for (let depth = 0; depth < 24 && report.items.length < MAX_SEND; depth++) {
    for (const queue of queues) {
      if (net.remaining < 8 + 5 * (report.items.length + 1) || report.items.length >= MAX_SEND) break;
      const candidate = queue[depth];
      if (!candidate) continue;
      if (excludedLinks.has(normalizeUrl(candidate.link))) continue;
      try {
        const item = await verifyCandidate(candidate, net);
        if (excludedLinks.has(normalizeUrl(item.link))) continue;
        if (!seen.has(item.article_key)) { seen.add(item.article_key); report.items.push(item); }
      } catch (error) { report.skipped[error.message] = (report.skipped[error.message] || 0) + 1; }
    }
    if (net.remaining < 8 + 5 * (report.items.length + 1)) break;
  }
  report.items.sort((a, b) => b.timestamp - a.timestamp);
  report.verified = report.items.length;
  report.request_budget_remaining = net.remaining;
  report.ok = report.errors.length === 0;
  return report;
}
async function runBot(env) {
  for (const key of ['TELEGRAM_BOT_TOKEN', 'TELEGRAM_CHAT_ID', 'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY']) if (!env[key]) return { ok: false, error: 'Missing environment variable: ' + key };
  const net = new Network();
  let excludedLinks;
  try {
    const params = new URLSearchParams({ select: 'link', created_at: 'gte.' + new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), order: 'created_at.desc', limit: '500' });
    const res = await supabaseFetch(env, '/rest/v1/rss_delivery_claims?' + params, { method: 'GET' }, net);
    excludedLinks = new Set((await res.json()).map(row => normalizeUrl(row.link)));
  } catch (error) { return { ok: false, error: error.message, stage: 'delivery_claims_preflight', rss_sent: 0 }; }
  const report = await collectNews(net, excludedLinks);
  const items = report.items;
  delete report.items;
  report.rss_sent = 0;
  report.custom_sent = 0;
  try {
    const existing = await getExistingSentKeys(env, items, net);
    for (const item of items) {
      if (net.remaining < 7) break;
      if (!fresh(item.timestamp) || existing.has(item.article_key)) continue;
      await saveNewsItem(env, item, net);
      if (!await claimArticle(env, item, net)) continue;
      let state = 'unknown';
      try {
        if (!fresh(item.timestamp)) { state = 'expired'; continue; }
        await sendTelegram(env, item, net, true);
        state = 'sent'; report.rss_sent++;
        await saveSentArticle(env, item, net);
      } catch (error) {
        if (error.message === 'expired_before_send') state = 'expired';
        else if (error.definiteFailure) state = 'failed';
        report.ok = false; report.errors.push({ source: item.source, stage: 'delivery', error: error.message });
      } finally { await finishClaim(env, item.article_key, state, net); }
    }
    if (net.remaining >= 4) report.custom_sent = await sendCustomPosts(env, net);
  } catch (error) { report.ok = false; report.errors.push({ stage: 'storage_or_delivery', error: error.message }); }
  report.requests = net.used;
  report.request_budget_remaining = net.remaining;
  return report;
}
async function supabaseFetch(env, path, options, net) {
  const url = new URL(path, env.SUPABASE_URL);
  const res = await net.request(url.href, { ...options, headers: {
    apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: 'Bearer ' + env.SUPABASE_SERVICE_ROLE_KEY,
    'Content-Type': 'application/json', ...options?.headers
  } });
  if (!res.ok) { await res.body?.cancel(); throw new Error('Supabase_HTTP_' + res.status); }
  return res;
}
async function getExistingSentKeys(env, items, net) {
  if (!items.length) return new Set();
  const keys = [];
  for (const item of items) keys.push(item.article_key, await makeKey(item.source, item.link));
  const params = new URLSearchParams({ article_key: 'in.(' + keys.join(',') + ')', select: 'article_key' });
  const res = await supabaseFetch(env, '/rest/v1/sent_articles?' + params, { method: 'GET' }, net);
  const rows = new Set((await res.json()).map(row => row.article_key));
  for (const item of items) if (rows.has(await makeKey(item.source, item.link))) rows.add(item.article_key);
  return rows;
}
async function saveNewsItem(env, item, net) {
  const res = await supabaseFetch(env, '/rest/v1/news_items', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({
    article_key: item.article_key, source: item.source, title: item.title, link: item.link,
    image_url: item.image || null, published_at: item.published_at
  }) }, net);
  await res.body?.cancel();
}
async function saveSentArticle(env, item, net) {
  const res = await supabaseFetch(env, '/rest/v1/sent_articles', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' },
    body: JSON.stringify({ article_key: item.article_key, source: item.source, link: item.link }) }, net);
  await res.body?.cancel();
}
async function claimArticle(env, item, net) {
  const res = await supabaseFetch(env, '/rest/v1/rss_delivery_claims?on_conflict=article_key', {
    method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=representation' },
    body: JSON.stringify({ article_key: item.article_key, link: item.link, state: 'reserved' })
  }, net);
  return (await res.json()).length === 1;
}
async function finishClaim(env, key, state, net) {
  const res = await supabaseFetch(env, '/rest/v1/rss_delivery_claims?article_key=eq.' + key, {
    method: 'PATCH', body: JSON.stringify({ state, updated_at: new Date().toISOString() })
  }, net);
  await res.body?.cancel();
}
function telegramText(item, limit) {
  const suffix = item.link ? '\n\n' + item.link : '';
  const prefix = item.source + '\n\n';
  const room = limit - prefix.length - suffix.length;
  if (room < 10) throw new Error('message_link_too_long');
  return prefix + (item.title.length > room ? item.title.slice(0, room - 1) + '…' : item.title) + suffix;
}
async function telegramCall(env, method, body, net) {
  let res;
  try { res = await net.request('https://api.telegram.org/bot' + env.TELEGRAM_BOT_TOKEN + '/' + method, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, ...body })
  }); } catch { throw new Error('telegram_delivery_unknown'); }
  let data;
  try { data = await res.json(); } catch { throw new Error('telegram_delivery_unknown'); }
  if (data.ok === true) return true;
  if (data.ok === false) return false;
  throw new Error('telegram_delivery_unknown');
}
async function sendTelegram(env, item, net, enforceFresh = false) {
  const check = () => { if (enforceFresh && !fresh(item.timestamp)) throw new Error('expired_before_send'); };
  check();
  if (item.image && await telegramCall(env, 'sendPhoto', { photo: item.image, caption: telegramText(item, 1024) }, net)) return;
  // Fallback only on an explicit rejection; a timeout may already have delivered the photo.
  check();
  if (await telegramCall(env, 'sendMessage', { text: telegramText(item, 4096), disable_web_page_preview: false }, net)) return;
  const error = new Error('telegram_rejected'); error.definiteFailure = true; throw error;
}
async function sendCustomPosts(env, net) {
  const params = new URLSearchParams({ is_active: 'eq.true', sent_at: 'is.null', select: 'id,title,link,image_url,source,published_at', order: 'published_at.asc', limit: '2' });
  const res = await supabaseFetch(env, '/rest/v1/custom_posts?' + params, { method: 'GET' }, net);
  let sent = 0;
  for (const post of await res.json()) {
    if (net.remaining < 3) break;
    await sendTelegram(env, { source: post.source || 'Kilas Bursa', title: post.title, link: post.link || '', image: post.image_url || '' }, net);
    const saved = await supabaseFetch(env, '/rest/v1/custom_posts?id=eq.' + encodeURIComponent(post.id), { method: 'PATCH', body: JSON.stringify({ sent_at: new Date().toISOString() }) }, net);
    await saved.body?.cancel(); sent++;
  }
  return sent;
}
async function makeKey(source, link) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(source + '|' + link));
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
}
export { SOURCES, INDONESIAN_TICKERS, hasListedCompanyContext, Network, fresh, parseRss, discoverLinks, publishedTimestamp, extractArticle, relevant,
  resolveGoogle, verifyCandidate, normalizeUrl, isArticleUrl, collectNews, runBot, sendTelegram, telegramText, articleCache, resolvedCache };
