/**
 * The pizza training on its own subdomain (Cloudflare Pages Function, run before the static
 * files, only on the addresses public/_routes.json lists).
 *
 * formation.alessiomura.fr/ shows the training page the build writes at /formation-pizza/;
 * that old address, on either host, moves there for good (301), so links and search results
 * follow. The training is French only since 2026-12-30: its English and Italian addresses
 * (/en/, /it/ on the subdomain, the old long ones anywhere) lead to the French page. Everything
 * else (the scripts, the photos) is the same deployment's files. The branch previews
 * (*.pages.dev) and local dev keep the old paths.
 */
const TRAINING_HOST = 'formation.alessiomura.fr'
const MAIN_HOSTS = ['alessiomura.fr', 'www.alessiomura.fr']

/** Short address on the subdomain → where the build wrote the page */
const SHORT = { '/': '/formation-pizza/' }
/** Old addresses of the training → its short one */
const LONG = { '/formation-pizza/': '/', '/en/pizza-training/': '/', '/it/formazione-pizza/': '/' }

export async function onRequest({ request, next, env }) {
  const url = new URL(request.url)
  // "/en", "/en/index.html" and "/en/" are one page
  const bare = url.pathname.replace(/index\.html$/, '')
  const path = bare.endsWith('/') ? bare : `${bare}/`
  const moveTo = (to) => Response.redirect(`https://${TRAINING_HOST}${to}${url.search}`, 301)

  if (url.hostname === TRAINING_HOST) {
    if (SHORT[path]) {
      if (url.pathname !== path) return moveTo(path)
      const page = await env.ASSETS.fetch(new URL(SHORT[path], url))
      return new Response(page.body, page)
    }
    if (LONG[path]) return moveTo(LONG[path])
    if (path === '/en/' || path === '/it/') return moveTo('/')
    return next()
  }

  if (MAIN_HOSTS.includes(url.hostname) && LONG[path]) return moveTo(LONG[path])

  // The home is French only: its English and Italian versions lead to it. Cached for a day
  // only, so the languages can come back
  if (path === '/en/' || path === '/it/') {
    return new Response(null, { status: 301, headers: { Location: new URL('/', url).href, 'Cache-Control': 'public, max-age=86400' } })
  }
  return next()
}
