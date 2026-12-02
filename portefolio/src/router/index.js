import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import { langDe, meta, pages } from '../i18n.js'

const Legal = () => import('../components/MentionsLegales.vue')

const routes = [
  { path: pages.fr.home, component: Home },
  { path: pages.en.home, component: Home },
  { path: pages.fr.legal, component: Legal, meta: { legal: true } },
  { path: pages.en.legal, component: Legal, meta: { legal: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

// Le routeur calcule lui-même la position : il ignore le scroll-padding-top du CSS.
// On relit donc la même valeur pour garder une seule source de vérité (--nav-h).
function decalageNav() {
  const v = getComputedStyle(document.documentElement).scrollPaddingTop
  return parseFloat(v) || 84
}

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: decalageNav(), behavior: 'smooth' }
    // Changement de langue sur la même page : on garde la position de lecture
    if (from.matched.length && to.matched[0]?.components === from.matched[0]?.components) return false
    return { top: 0 }
  },
})

function setMeta(selecteur, attribut, valeur) {
  document.querySelector(selecteur)?.setAttribute(attribut, valeur)
}

router.afterEach((to) => {
  const lang = langDe(to.path)
  document.documentElement.lang = lang
  document.title = (to.meta.legal ? meta.legalTitle : meta.title)[lang]
  setMeta('meta[name="description"]', 'content', meta.description[lang])
  setMeta('link[rel="canonical"]', 'href', `https://equipouet.com${to.path === '/' ? '/' : to.path}`)
})

export default router
