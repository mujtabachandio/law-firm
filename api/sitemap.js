/**
 * Dynamic sitemaps for karachilawfirms.pk (Vercel function).
 *
 * vercel.json routes three URLs into this one file, as .htaccess did for the
 * sitemap.php it replaces:
 *
 *   /sitemap.xml        type=index  sitemap index pointing at the two below
 *   /sitemap-pages.xml  type=pages  the site's static pages
 *   /sitemap-posts.xml  type=posts  blog posts, fetched live from Sanity
 *
 * Only type=posts and the index's lastmod ever talk to Sanity, so a slow or
 * failed CMS request cannot delay or empty the pages sitemap.
 *
 * Caching is done by Vercel's CDN rather than a temp file: a good answer is
 * kept at the edge for an hour (s-maxage), so crawlers cannot hammer Sanity,
 * and a post published in Sanity shows up within the hour with no redeploy.
 * Every failure path falls back to the copy the build shipped (api/_fallback,
 * put there by the deploy script) and is cached only briefly, so a Sanity
 * blip is not served for an hour.
 */

const fs = require('fs');
const path = require('path');
const { fetchPosts } = require('./_lib/posts'); // published posts; null means "could not fetch"

const SITE_URL = 'https://karachilawfirms.pk';

/** type => the build's static file that backs it if anything goes wrong. */
const TYPES = {
  index: 'sitemap.xml',
  pages: 'sitemap-pages.xml',
  posts: 'sitemap-posts.xml',
};

const FALLBACK_DIR = path.join(__dirname, '_fallback');

const xmlEscape = (s) => String(s).replace(/[<>&'"]/g,
  (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));

function readFallbackFile(name) {
  try {
    const text = fs.readFileSync(path.join(FALLBACK_DIR, name), 'utf8');
    return text.trim() ? text : null;
  } catch (error) {
    return null;
  }
}

/** Static routes produced at build time from the app router. */
function loadRoutes() {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(FALLBACK_DIR, 'sitemap-routes.json'), 'utf8'));
    return data && Array.isArray(data.routes) ? data.routes : [];
  } catch (error) {
    return [];
  }
}

/** The day this build was made, YYYY-MM-DD, or null if the deploy did not record it. */
function buildDate() {
  try {
    const meta = JSON.parse(fs.readFileSync(path.join(FALLBACK_DIR, 'meta.json'), 'utf8'));
    return /^\d{4}-\d{2}-\d{2}$/.test(meta.builtOn) ? meta.builtOn : null;
  } catch (error) {
    return null;
  }
}

/** A post's last-modified date as YYYY-MM-DD, or null if it has none. */
function postLastmod(post) {
  const date = String(post.updatedAt || post.publishedAt || '').slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
}

function urlEntry(loc, changefreq, priority, lastmod) {
  return '  <url>\n'
    + `    <loc>${xmlEscape(SITE_URL + loc)}</loc>\n`
    + (lastmod ? `    <lastmod>${xmlEscape(lastmod)}</lastmod>\n` : '')
    + `    <changefreq>${xmlEscape(changefreq)}</changefreq>\n`
    + `    <priority>${xmlEscape(priority)}</priority>\n`
    + '  </url>\n';
}

function sitemapEntry(loc, lastmod) {
  return '  <sitemap>\n'
    + `    <loc>${xmlEscape(SITE_URL + loc)}</loc>\n`
    + (lastmod ? `    <lastmod>${xmlEscape(lastmod)}</lastmod>\n` : '')
    + '  </sitemap>\n';
}

const urlset = (entries) => '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + entries
  + '</urlset>\n';

/** Last resort when even the build's copy is missing: something valid, never a blank body. */
function minimalDocument(type) {
  if (type === 'index') {
    return '<?xml version="1.0" encoding="UTF-8"?>\n'
      + '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
      + sitemapEntry('/sitemap-pages.xml', null)
      + sitemapEntry('/sitemap-posts.xml', null)
      + '</sitemapindex>\n';
  }
  return urlset(type === 'pages' ? urlEntry('/', 'weekly', '1.0', null) : '');
}

module.exports = async (req, res) => {
  const asked = typeof req.query.type === 'string' ? req.query.type : 'index';
  const type = Object.prototype.hasOwnProperty.call(TYPES, asked) ? asked : 'index';

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex'); // the sitemap itself should not be indexed

  const live = (xml, extra) => {
    // Browsers and crawlers: five minutes. Vercel's edge: an hour, and it may
    // serve the old copy while it fetches a fresh one in the background.
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600, stale-while-revalidate=600');
    res.setHeader('X-Sitemap-Source', 'live');
    if (extra) res.setHeader(extra[0], String(extra[1]));
    return res.status(200).send(xml);
  };

  const fallback = (reason) => {
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=60');
    res.setHeader('X-Sitemap-Source', 'fallback');
    res.setHeader('X-Sitemap-Reason', reason);
    return res.status(200).send(readFallbackFile(TYPES[type]) || minimalDocument(type));
  };

  if (type === 'pages') {
    // Deliberately independent of Sanity: the pages sitemap must never be
    // held up or emptied by a CMS outage.
    const routes = loadRoutes();
    if (!routes.length) return fallback('routes-missing');
    const entries = routes.map((route) => urlEntry(
      String(route.loc || '/'),
      String(route.changefreq || 'monthly'),
      String(route.priority || '0.6'),
      null,
    )).join('');
    return live(urlset(entries), ['X-Sitemap-Pages', routes.length]);
  }

  if (type === 'posts') {
    const posts = await fetchPosts();
    // Serving an empty posts sitemap would tell Google the blog has gone, so
    // fall back to the last known good list instead.
    if (posts === null) return fallback('sanity-unreachable');

    let entries = '';
    let count = 0;
    for (const post of posts) {
      const slug = post && typeof post.slug === 'string' ? post.slug : '';
      if (!slug) continue;
      // Encoded so an odd slug (a space, a control character, a "/") cannot
      // break the XML or change the path; ordinary slugs come out unchanged.
      entries += urlEntry(`/blog/${encodeURIComponent(slug)}`, 'monthly', '0.7', postLastmod(post));
      count += 1;
    }
    if (count === 0) return fallback('no-posts');
    return live(urlset(entries), ['X-Sitemap-Posts', count]);
  }

  // The index. Cheap on purpose: it only needs the two child URLs plus a
  // lastmod for each, so a Sanity failure costs a date, not the document.
  const pagesMod = buildDate();
  let postsMod = null;
  const posts = await fetchPosts();
  if (Array.isArray(posts)) {
    for (const post of posts) {
      const date = post ? postLastmod(post) : null;
      if (date && (postsMod === null || date > postsMod)) postsMod = date;
    }
  }
  if (postsMod === null) postsMod = pagesMod;

  return live('<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + sitemapEntry('/sitemap-pages.xml', pagesMod)
    + sitemapEntry('/sitemap-posts.xml', postsMod)
    + '</sitemapindex>\n');
};
