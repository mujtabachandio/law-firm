/**
 * View counter for blog posts (Vercel function, served at /api/views).
 *
 * Same contract as the views.php it replaces, so src/hooks/useViews.js did not
 * have to change:
 *
 *   GET  /api/views?slugs=a,b,c   read counts, changes nothing
 *   POST /api/views  { slug }     count one view, returns the new total
 *
 * Counts live in a Redis hash (Upstash, connected to the Vercel project from
 * the dashboard's Storage tab). HINCRBY is atomic, so two readers landing on
 * the same post at the same moment cannot overwrite each other, which is the
 * job SQLite did on the old host.
 *
 * One deliberate difference from views.php: when the store is missing or
 * unreachable this answers 503 instead of "0 views". useViews.js hides the
 * counter on any failed request, and a hidden counter is more honest than a
 * zero that is not true.
 */

const { fetchPosts } = require('./_lib/posts');

const POSTS_TIMEOUT_MS = 3000; // the browser gives this whole request 8 seconds
const MAX_SLUGS = 60; // a listing page asks for all posts at once
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,95}$/;
const HASH_KEY = 'klf:views';
const STORE_TIMEOUT_MS = 4000;

/** The store's REST endpoint and token, under either name Vercel may give them. */
function store() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/+$/, ''), token } : null;
}

/** Run one Redis command. Throws on any failure; callers turn that into a 503. */
async function redis(command) {
  const s = store();
  if (!s) throw new Error('store not configured');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), STORE_TIMEOUT_MS);
  try {
    const response = await fetch(s.url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${s.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(command),
      signal: controller.signal,
    });
    const data = await response.json();
    if (!response.ok || data.error) throw new Error('store error');
    return data.result;
  } finally {
    clearTimeout(timer);
  }
}

const isValidSlug = (slug) => typeof slug === 'string' && SLUG_RE.test(slug);

/**
 * Crawlers should not inflate the numbers a human sees.
 *
 * This only has to catch the honest ones: Googlebot and the social preview
 * fetchers that would otherwise add a view every time a link is shared. A
 * crawler that lies about its user agent is indistinguishable from a reader
 * without tracking people, which this deliberately does not do.
 */
const BOT_NEEDLES = [
  'bot', 'crawl', 'spider', 'slurp', 'search', 'fetch', 'monitor',
  'preview', 'scrape', 'curl', 'wget', 'python', 'headless',
  'lighthouse', 'pagespeed', 'gtmetrix', 'pingdom', 'uptime',
  'facebookexternalhit', 'whatsapp', 'telegram', 'embedly',
  'quora link preview', 'vkshare', 'skypeuripreview',
];
function isBot(userAgent) {
  const ua = String(userAgent || '').toLowerCase();
  if (!ua) return true; // no user agent at all is a script, not a reader
  return BOT_NEEDLES.some((needle) => ua.includes(needle));
}

/**
 * Is this slug a post that may be counted?
 *
 * Normally: it is in Sanity's list of published posts (remembered for a few
 * minutes, so a new post starts counting shortly after it is published, with
 * no redeploy). If Sanity cannot be reached, fall back to "it has been counted
 * before", so existing posts keep counting through a CMS outage.
 */
async function isCountable(slug) {
  const posts = await fetchPosts(POSTS_TIMEOUT_MS);
  if (Array.isArray(posts)) return posts.some((post) => post && post.slug === slug);
  return Number(await redis(['HEXISTS', HASH_KEY, slug])) === 1;
}

/** Counts for the given slugs; every requested slug comes back, missing as 0. */
async function readCounts(slugs) {
  const counts = {};
  if (!slugs.length) return counts;
  const values = await redis(['HMGET', HASH_KEY, ...slugs]);
  if (!Array.isArray(values)) throw new Error('store error'); // never turn a bad answer into zeroes
  slugs.forEach((slug, i) => {
    const n = Number.parseInt(values[i], 10);
    counts[slug] = Number.isFinite(n) && n > 0 ? n : 0;
  });
  return counts;
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store'); // a cached count is a wrong count
  res.setHeader('X-Robots-Tag', 'noindex');

  const unavailable = () => res.status(503).json({ error: 'views unavailable' });

  try {
    if (req.method === 'POST') {
      let body = null;
      try { body = req.body; } catch (error) { body = null; } // the parser throws on malformed JSON
      const slug = body && typeof body === 'object' ? body.slug : undefined;
      if (!isValidSlug(slug)) return res.status(400).json({ error: 'invalid slug' });

      // A bot still gets an honest count back, it just does not add to it.
      if (isBot(req.headers['user-agent'])) {
        const counts = await readCounts([slug]);
        return res.status(200).json({ slug, views: counts[slug], counted: false });
      }

      // Only a real post can be counted. Otherwise anyone could POST made-up
      // slugs and fill the store with entries for pages that do not exist.
      if (!(await isCountable(slug))) {
        return res.status(200).json({ slug, views: 0, counted: false });
      }

      const total = Number(await redis(['HINCRBY', HASH_KEY, slug, 1]));
      if (!Number.isFinite(total)) return unavailable();
      return res.status(200).json({ slug, views: total, counted: true });
    }

    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET, POST');
      return res.status(405).json({ error: 'method not allowed' });
    }

    // GET: read only.
    const raw = typeof req.query.slugs === 'string' ? req.query.slugs : '';
    const slugs = [];
    for (const candidate of raw.split(',')) {
      const slug = candidate.trim();
      if (slug && isValidSlug(slug) && !slugs.includes(slug)) slugs.push(slug);
      if (slugs.length >= MAX_SLUGS) break;
    }
    if (!slugs.length) return res.status(200).json({ views: {} });

    return res.status(200).json({ views: await readCounts(slugs) });
  } catch (error) {
    return unavailable();
  }
};
