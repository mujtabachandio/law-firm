/**
 * The published blog posts, from Sanity's public API. Shared by the sitemap
 * and the view counter. (The underscore keeps Vercel from treating this folder
 * as an endpoint.)
 *
 * The list is remembered in memory for a few minutes per running instance.
 * Without that, anyone adding a random query string to a sitemap URL would
 * skip the CDN cache and cause a fresh Sanity request every time.
 */

const PROJECT_ID = '91ufe034';
const DATASET = 'production';
const API_VERSION = 'v2024-10-01';
const MEMO_MS = 5 * 60 * 1000;

let memo = { at: 0, posts: null };

/**
 * Published posts as [{ slug, publishedAt, updatedAt }].
 *
 * Returns null only when Sanity cannot be reached AND nothing is remembered;
 * if a refresh fails, the last good list is returned however old it is, since
 * a slightly stale list beats none.
 */
async function fetchPosts(timeoutMs = 8000) {
  if (memo.posts && Date.now() - memo.at < MEMO_MS) return memo.posts;

  const groq = '*[_type == "post" && defined(slug.current) && publishedAt <= now()]'
    + '{"slug": slug.current, publishedAt, updatedAt}';
  const url = `https://${PROJECT_ID}.apicdn.sanity.io/${API_VERSION}/data/query/${DATASET}`
    + `?query=${encodeURIComponent(groq)}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'KLF-Sitemap/1.0' },
      signal: controller.signal,
    });
    if (!response.ok) return memo.posts;
    const data = await response.json();
    if (!data || !Array.isArray(data.result)) return memo.posts;
    memo = { at: Date.now(), posts: data.result };
    return memo.posts;
  } catch (error) {
    return memo.posts;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { fetchPosts };
