/**
 * The site's languages, in the order they sit on the dial. Each one is its own page,
 * with its own address, title and description (index.html, it/index.html, fr/index.html):
 * that is what lets search engines list the French site for a search in French.
 */
export const LANGS = [
  { code: 'en', short: 'EN', name: 'English', path: '/en/' },
  { code: 'it', short: 'IT', name: 'Italiano', path: '/it/' },
  { code: 'fr', short: 'FR', name: 'Français', path: '/' },
] as const

export type Lang = (typeof LANGS)[number]['code']

/**
 * The site's pages, each in the three languages: the home (above, LANGS[].path) and the
 * pizza training. The page's <html data-page> says which one this is, so the language dial
 * opens the same page in the other language.
 */
export const TRAINING_PATHS: Record<Lang, string> = {
  fr: '/formation-pizza/',
  en: '/en/pizza-training/',
  it: '/it/formazione-pizza/',
}

export type Page = 'home' | 'training'

/**
 * Online, the training lives on its own subdomain, at short addresses (functions/_middleware.js
 * serves the pages above there, and sends the old addresses on alessiomura.fr to it).
 * Locally and on the branch previews it keeps the paths above.
 */
export const TRAINING_HOST = 'formation.alessiomura.fr'
export const MAIN_ORIGIN = 'https://alessiomura.fr'
export const TRAINING_SHORT: Record<Lang, string> = { fr: '/', en: '/en/', it: '/it/' }

/** Where this runs: in the browser, the address bar; at build time (prerender), the real site */
const host = () => (typeof window === 'undefined' ? null : window.location.host)
const onTrainingHost = () => host() === TRAINING_HOST
const onMainHost = () => host() === 'alessiomura.fr' || host() === 'www.alessiomura.fr'

const KEY = 'lang'
/** Where the visitor was on the page they left, so the new language opens at the same spot */
const SCROLL_KEY = 'lang-scroll'

const isLang = (value: string | null | undefined): value is Lang => LANGS.some((l) => l.code === value)
const byCode = (code: Lang) => LANGS.find((l) => l.code === code)!

declare global {
  /** Set by scripts/prerender.mjs while it writes each language's page at build time */
  var __PRERENDER_LANG__: string | undefined
  /** And which page it is writing: see Page */
  var __PRERENDER_PAGE__: string | undefined
}

/** The language of this page, as its HTML declares it (or as the build is writing it) */
export const pageLang: Lang = (() => {
  const lang = typeof document === 'undefined' ? globalThis.__PRERENDER_LANG__ : document.documentElement.lang
  return isLang(lang) ? lang : 'en'
})()

/** Which page this is, as its HTML declares it (data-page), or as the build is writing it */
export const page: Page = (() => {
  const value = typeof document === 'undefined' ? globalThis.__PRERENDER_PAGE__ : document.documentElement.dataset.page
  return value === 'training' ? 'training' : 'home'
})()

/** The home page in a language */
export const homePath = (lang: Lang) => byCode(lang).path

/** The training page in a language, as a link from wherever the visitor is */
export const trainingHref = (lang: Lang) => {
  if (onTrainingHost()) return TRAINING_SHORT[lang]
  if (onMainHost() || host() === null) return `https://${TRAINING_HOST}${TRAINING_SHORT[lang]}`
  return TRAINING_PATHS[lang]
}

/** A page of the main site (the home, the mentions légales…), as a link from wherever the
 *  visitor is: from the training's subdomain it must name alessiomura.fr */
export const siteHref = (path: string) => {
  const away = host() === null ? page === 'training' : onTrainingHost()
  return away ? MAIN_ORIGIN + path : path
}

/** This same page in another language */
const pathFor = (lang: Lang) => (page === 'training' ? trainingHref(lang) : homePath(lang))

function saved(): Lang | null {
  try {
    const value = localStorage.getItem(KEY)
    return isLang(value) ? value : null
  } catch {
    return null
  }
}

/** Opens the page in another language, at the same point of the scroll, and remembers the choice. */
export function goToLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang)
    sessionStorage.setItem(SCROLL_KEY, String(window.scrollY))
  } catch {
    // Not remembered, but the switch still works
  }
  window.location.assign(pathFor(lang) + window.location.hash)
}

/**
 * Runs before the app renders. The home page is French: a visitor who chose another
 * language before is sent back to it, and a ?lang= link wins over that. Never by the
 * browser's language: crawlers read pages with an English browser and must find the
 * French home where it is. The /en/ and /it/ pages are never redirected: someone who
 * opens one asked for it. Returns false when the page is about to change.
 */
export function settleLang(): boolean {
  const params = new URLSearchParams(window.location.search)
  const asked = params.get('lang')
  let target: Lang | null = isLang(asked) ? asked : null

  // Only the French home sends a returning visitor to their language: a link to another
  // page was followed on purpose
  if (!target && pageLang === 'fr' && page === 'home') target = saved()

  if (target && target !== pageLang) {
    window.location.replace(pathFor(target) + window.location.hash)
    return false
  }
  return true
}

/** Back at the spot the visitor left, after a switch of language */
export function restoreScroll() {
  let y: string | null = null
  try {
    y = sessionStorage.getItem(SCROLL_KEY)
    sessionStorage.removeItem(SCROLL_KEY)
  } catch {
    return
  }
  if (y === null || window.location.hash) return
  const top = Number(y)
  if (!Number.isFinite(top)) return
  window.history.scrollRestoration = 'manual'

  // The page reaches its full height only once React, the web fonts and the scroll stages
  // have laid it out, and the browser may still put it back at the top while it loads:
  // keep placing it until it has stayed there a moment (or give up after 2 s). A timer, not
  // animation frames, so it also works in a tab that is not being painted yet.
  const until = performance.now() + 2000
  let steady = 0
  const place = () => {
    if (Math.abs(window.scrollY - top) < 2) steady++
    else {
      steady = 0
      window.scrollTo({ top, behavior: 'instant' })
    }
    if (steady < 5 && performance.now() < until) window.setTimeout(place, 40)
  }
  document.fonts.ready.then(place)
}
