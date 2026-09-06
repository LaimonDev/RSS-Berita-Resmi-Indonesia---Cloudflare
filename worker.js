const FEEDS = [
  ["Kontan > Keuangan", "https://keuangan.kontan.co.id/rss"],
  ["Kontan > Investasi", "https://investasi.kontan.co.id/rss"],
  ["Kontan > Industri", "https://industri.kontan.co.id/rss"],
  ["Kontan > Personal Finance", "https://personalfinance.kontan.co.id/rss"],
  ["Tempo > Bisnis", "https://rss.tempo.co/bisnis"],
  ["Detik > Finance", "https://finance.detik.com/rss"],
  ["CNBC Indonesia > Market", "https://www.cnbcindonesia.com/market/rss"],
  ["CNBC Indonesia > Entrepreneur", "https://www.cnbcindonesia.com/entrepreneur/rss"],
  ["CNBC Indonesia > Research", "https://www.cnbcindonesia.com/research/rss"],
  ["CNBC Indonesia > Opini", "https://www.cnbcindonesia.com/opini/rss"],
  ["CNBC Indonesia > MyMoney", "https://www.cnbcindonesia.com/market/rss"],
  ["CNN Indonesia > Ekonomi", "https://www.cnnindonesia.com/ekonomi/rss"],
  ["IDX Channel > Market News", "https://www.idxchannel.com/rss/market-news"],
  ["IDX Channel > Economics", "https://www.idxchannel.com/rss/economics"],
  ["IDX Channel > Banking", "https://www.idxchannel.com/rss/banking"],
  ["Katadata Finansial", "https://katadata.co.id/rss/finansial"],
  ["Antara > Ekonomi", "https://www.antaranews.com/rss/ekonomi.xml"],
  ["Investing > Market Overview", "https://id.investing.com/rss/market_overview.rss"],
  ["Investing > Saham", "https://id.investing.com/rss/stock.rss"],
  ["Okezone > Economy", "https://sindikasi.okezone.com/index.php/rss/11/RSS2.0"],
  ["Republika > Finansial", "https://www.republika.co.id/rss/finansial"],
  ["Republika > Energi", "https://www.republika.co.id/rss/energi"],
  ["Liputan6 > Bisnis", "https://feed.liputan6.com/rss/bisnis"],
  ["Liputan6 > Saham", "https://feed.liputan6.com/rss/saham"],
  ["Liputan6 > Crypto", "https://feed.liputan6.com/rss/crypto"],
  ["CNA Indonesia > Asia", "https://www.cna.id/api/v1/rss-outbound-feed?_format=xml&category=3346"],
  ["CNA Indonesia > Bisnis", "https://www.cna.id/api/v1/rss-outbound-feed?_format=xml&category=3321"]
];

const FEEDS_PER_RUN = 8;
const RSS_LOOKBACK_HOURS = 2;
const MAX_RSS_ITEMS_PER_FEED = 8;
const MAX_RSS_SEND_PER_RUN = 5;
const MAX_CUSTOM_SEND_PER_RUN = 2;

export default {
  async fetch(request, env) {
    const result = await runBot(env);
    return Response.json(result);
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(runBot(env));
  }
};

async function runBot(env) {
  const required = [
    "TELEGRAM_BOT_TOKEN",
    "TELEGRAM_CHAT_ID",
    "SUPABASE_URL",
    "SUPABASE_SERVICE_ROLE_KEY"
  ];

  for (const key of required) {
    if (!env[key]) {
      return {
        ok: false,
        error: "Missing environment variable: " + key
      };
    }
  }

  const customResult = await sendCustomPosts(env);
  const rssResult = await sendRssPosts(env);

  return {
    ok: true,
    rss_checked_feeds: rssResult.checked_feeds,
    rss_checked_items: rssResult.checked_items,
    rss_candidates: rssResult.candidates,
    rss_sent: rssResult.sent,
    custom_sent: customResult.sent
  };
}

async function sendRssPosts(env) {
  const selectedFeeds = getFeedBatch();
  const cutoffTime = Date.now() - RSS_LOOKBACK_HOURS * 60 * 60 * 1000;
  const allItems = [];

  for (const [source, feedUrl] of selectedFeeds) {
    try {
      const xml = await fetchText(feedUrl);
      const items = parseRss(xml, source)
        .filter(item => item.timestamp >= cutoffTime)
        .slice(0, MAX_RSS_ITEMS_PER_FEED);

      for (const item of items) {
        item.article_key = await makeKey(item.source, item.link);
        allItems.push(item);
      }
    } catch (error) {
      console.log("RSS error:", source, error.message);
    }
  }

  allItems.sort((a, b) => b.timestamp - a.timestamp);

  const candidateItems = allItems.slice(0, 50);
  const existingKeys = await getExistingSentKeys(env, candidateItems.map(item => item.article_key));

  let sent = 0;

  for (const item of candidateItems) {
    if (sent >= MAX_RSS_SEND_PER_RUN) break;
    if (existingKeys.has(item.article_key)) continue;

    await saveNewsItem(env, item);
    await sendTelegram(env, item);
    await saveSentArticle(env, item);

    existingKeys.add(item.article_key);
    sent++;
  }

  return {
    checked_feeds: selectedFeeds.length,
    checked_items: allItems.length,
    candidates: candidateItems.length,
    sent: sent
  };
}

function getFeedBatch() {
  const totalBatches = Math.ceil(FEEDS.length / FEEDS_PER_RUN);
  const currentMinute = Math.floor(Date.now() / 60000);
  const batchIndex = currentMinute % totalBatches;
  const start = batchIndex * FEEDS_PER_RUN;

  return FEEDS.slice(start, start + FEEDS_PER_RUN);
}

async function sendCustomPosts(env) {
  const url = new URL(env.SUPABASE_URL + "/rest/v1/custom_posts");
  url.searchParams.set("is_active", "eq.true");
  url.searchParams.set("sent_at", "is.null");
  url.searchParams.set("select", "id,title,link,image_url,source,published_at");
  url.searchParams.set("order", "published_at.asc");
  url.searchParams.set("limit", String(MAX_CUSTOM_SEND_PER_RUN));

  const res = await supabaseFetch(env, url.toString(), {
    method: "GET"
  });

  const posts = await res.json();
  let sent = 0;

  for (const post of posts) {
    const item = {
      source: post.source || "Kilas Bursa",
      title: post.title,
      link: post.link || "",
      image: post.image_url || ""
    };

    await sendTelegram(env, item);
    await markCustomPostSent(env, post.id);

    sent++;
  }

  return {
    sent: sent
  };
}

async function markCustomPostSent(env, id) {
  const url = new URL(env.SUPABASE_URL + "/rest/v1/custom_posts");
  url.searchParams.set("id", "eq." + id);

  await supabaseFetch(env, url.toString(), {
    method: "PATCH",
    body: JSON.stringify({
      sent_at: new Date().toISOString()
    })
  });
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 KilasBursaBot/1.0"
    }
  });

  if (!res.ok) {
    throw new Error("HTTP " + res.status);
  }

  return await res.text();
}

function parseRss(xml, source) {
  const blocks = [...xml.matchAll(/<item[\s\S]*?<\/item>/gi)].map(m => m[0]);

  return blocks.map(block => {
    const title = cleanXml(getTag(block, "title"));
    const link = cleanXml(getTag(block, "link") || getTag(block, "guid"));
    const pubDate = cleanXml(getTag(block, "pubDate") || getTag(block, "published"));
    const description = getTag(block, "description") || getTag(block, "content:encoded");
    const image = getImage(block, description);
    const timestamp = pubDate ? Date.parse(pubDate) || Date.now() : Date.now();

    return {
      source: source,
      title: title,
      link: link,
      image: image,
      timestamp: timestamp,
      published_at: new Date(timestamp).toISOString()
    };
  }).filter(item => item.title && item.link);
}

function getTag(xml, tag) {
  const escaped = tag.replace(":", "\\:");
  const match = xml.match(new RegExp("<" + escaped + "[^>]*>([\\s\\S]*?)<\\/" + escaped + ">", "i"));
  return match ? match[1] : "";
}

function getImage(block, description) {
  const enclosure = block.match(/<enclosure[^>]+url=["']([^"']+)["']/i);
  if (enclosure) return cleanXml(enclosure[1]);

  const media =
    block.match(/<media:content[^>]+url=["']([^"']+)["']/i) ||
    block.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i);

  if (media) return cleanXml(media[1]);

  const img = (description || "").match(/<img[^>]+src=["']([^"']+)["']/i);
  if (img) return cleanXml(img[1]);

  return "";
}

function cleanXml(value) {
  return String(value || "")
    .replace(/<!\[CDATA\[/g, "")
    .replace(/\]\]>/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

async function getExistingSentKeys(env, articleKeys) {
  const uniqueKeys = [...new Set(articleKeys)].filter(Boolean);

  if (uniqueKeys.length === 0) {
    return new Set();
  }

  const quotedKeys = uniqueKeys
    .map(key => '"' + key.replace(/"/g, '\\"') + '"')
    .join(",");

  const url = new URL(env.SUPABASE_URL + "/rest/v1/sent_articles");
  url.searchParams.set("article_key", "in.(" + quotedKeys + ")");
  url.searchParams.set("select", "article_key");

  const res = await supabaseFetch(env, url.toString(), {
    method: "GET"
  });

  const rows = await res.json();
  return new Set(rows.map(row => row.article_key));
}

async function saveNewsItem(env, item) {
  const url = env.SUPABASE_URL + "/rest/v1/news_items";

  await supabaseFetch(env, url, {
    method: "POST",
    headers: {
      "Prefer": "resolution=merge-duplicates"
    },
    body: JSON.stringify({
      article_key: item.article_key,
      source: item.source,
      title: item.title,
      link: item.link,
      image_url: item.image || null,
      published_at: item.published_at
    })
  });
}

async function saveSentArticle(env, item) {
  const url = env.SUPABASE_URL + "/rest/v1/sent_articles";

  await supabaseFetch(env, url, {
    method: "POST",
    headers: {
      "Prefer": "resolution=merge-duplicates"
    },
    body: JSON.stringify({
      article_key: item.article_key,
      source: item.source,
      link: item.link
    })
  });
}

async function supabaseFetch(env, url, options) {
  const headers = Object.assign({}, options.headers || {}, {
    "apikey": env.SUPABASE_SERVICE_ROLE_KEY,
    "Authorization": "Bearer " + env.SUPABASE_SERVICE_ROLE_KEY,
    "Content-Type": "application/json"
  });

  const res = await fetch(url, {
    ...options,
    headers: headers
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error("Supabase HTTP " + res.status + ": " + body);
  }

  return res;
}

async function sendTelegram(env, item) {
  const parts = [
    item.source,
    "",
    item.title
  ];

  if (item.link) {
    parts.push("", item.link);
  }

  const caption = parts.join("\n");

  if (item.image) {
    const photoUrl = "https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/sendPhoto";

    const photoRes = await fetch(photoUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        photo: item.image,
        caption: caption.slice(0, 1024)
      })
    });

    const photoData = await photoRes.json();
    if (photoData.ok) return;
  }

  const messageUrl = "https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/sendMessage";

  const msgRes = await fetch(messageUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: env.TELEGRAM_CHAT_ID,
      text: caption,
      disable_web_page_preview: false
    })
  });

  const msgData = await msgRes.json();

  if (!msgData.ok) {
    throw new Error("Telegram sendMessage error: " + JSON.stringify(msgData));
  }
}

async function makeKey(source, link) {
  const text = source + "|" + link;
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);

  return [...new Uint8Array(hash)]
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}
