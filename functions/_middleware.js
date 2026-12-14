/**
 * The pizza training on its own subdomain (Cloudflare Pages Function, run before the static
 * files, only on the addresses public/_routes.json lists).
 *
 * formation.alessiomura.fr/, /en/, /it/ show the training pages the build writes at
 * /formation-pizza/, /en/pizza-training/, /it/formazione-pizza/; those old addresses, on
 * either host, move there for good (301), so links and search results follow. Everything
 * else (the scripts, the photos) is the same deployment's files. The branch previews
 * (*.pages.dev) and local dev keep the old paths.
 */
const TRAINING_HOST = 'formation.alessiomura.fr'
const MAIN_HOSTS = ['alessiomura.fr', 'www.alessiomura.fr']

/** Short address on the subdomain → where the build wrote the page */
const SHORT = { '/': '/formation-pizza/', '/en/': '/en/pizza-training/', '/it/': '/it/formazione-pizza/' }
const LONG = Object.fromEntries(Object.entries(SHORT).map(([short, long]) => [long, short]))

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
