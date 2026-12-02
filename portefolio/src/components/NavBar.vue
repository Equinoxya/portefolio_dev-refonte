<template>
  <header ref="header" class="nav" :class="{ scrolled }">
    <div class="container nav-inner">
      <RouterLink :to="page('home')" class="brand" :aria-label="t.homeLabel">
        <Logo />
        <span class="brand-name">Ophélie Bellissens</span>
      </RouterLink>

      <nav id="menu" class="links" :class="{ open }" :aria-label="t.navLabel">
        <!-- `custom` : RouterLink impose sinon ses propres class et aria-current -->
        <RouterLink
          v-for="id in sections"
          :key="id"
          v-slot="{ href, navigate }"
          :to="{ path: page('home'), hash: `#${id}` }"
          custom
        >
          <a
            :href="href"
            :class="{ active: actif === id }"
            :aria-current="actif === id ? 'location' : undefined"
            @click="suivreLien($event, navigate)"
          >
            {{ t.nav[id] }}
          </a>
        </RouterLink>
      </nav>

      <div class="actions">
        <RouterLink :to="autreLangue" class="lang" :hreflang="lang === 'fr' ? 'en' : 'fr'" :lang="lang === 'fr' ? 'en' : 'fr'">
          <span aria-hidden="true">{{ lang === 'fr' ? 'EN' : 'FR' }}</span>
          <span class="sr-only">{{ t.switchLang }}</span>
        </RouterLink>
        <button class="icon-btn" type="button" :aria-label="dark ? t.themeToLight : t.themeToDark" @click="toggleTheme">
          <Icon :name="dark ? 'sun' : 'moon'" />
        </button>
        <button ref="burger" class="icon-btn burger" type="button" aria-controls="menu" :aria-expanded="open" :aria-label="open ? t.menuClose : t.menuOpen" @click="open = !open">
          <Icon :name="open ? 'close' : 'menu'" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import Icon from './Icon.vue'
import Logo from './Logo.vue'
import { pages, useLang } from '../i18n.js'

const sections = ['projets', 'competences', 'parcours', 'contact']

const route = useRoute()
const { lang, t, page } = useLang()

// Même page, autre langue (avec l'ancre en cours)
const autreLangue = computed(() => {
  const cible = lang.value === 'fr' ? 'en' : 'fr'
  const nom = route.meta.legal ? 'legal' : 'home'
  return { path: pages[cible][nom], hash: route.hash }
})

const open = ref(false)
const scrolled = ref(false)
const actif = ref('')
const header = ref(null)
const burger = ref(null)

function fermerMenu(rendreFocus = false) {
  if (!open.value) return
  open.value = false
  if (rendreFocus) burger.value?.focus()
}

function suivreLien(e, navigate) {
  open.value = false
  navigate(e)
}

const onKeydown = (e) => {
  if (e.key === 'Escape') fermerMenu(true)
}

const onPointerdown = (e) => {
  if (!header.value?.contains(e.target)) fermerMenu()
}

const dark = ref(document.documentElement.dataset.theme === 'dark')

function toggleTheme() {
  dark.value = !dark.value
  const theme = dark.value ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem('theme', theme)
  } catch {
    /* stockage indisponible : le thème reste valable pour la session */
  }
}

// Section courante : la dernière dont le haut est passé sous l'en-tête
function sectionCourante() {
  const els = sections.map((id) => [id, document.getElementById(id)]).filter(([, el]) => el)
  if (!els.length) return ''
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    return els[els.length - 1][0]
  }
  const ligne = window.scrollY + 120
  let trouve = ''
  for (const [id, el] of els) if (el.offsetTop <= ligne) trouve = id
  return trouve
}

const onScroll = () => {
  scrolled.value = window.scrollY > 8
  actif.value = sectionCourante()
}

// Repasser en desktop referme le menu : son aria-expanded ne doit pas rester à true
const large = window.matchMedia('(min-width: 821px)')
const onLarge = (e) => e.matches && fermerMenu()

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('pointerdown', onPointerdown)
  large.addEventListener('change', onLarge)
})

watch(() => route.path, () => nextTick(onScroll))

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('pointerdown', onPointerdown)
  large.removeEventListener('change', onLarge)
})
</script>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--bg);
  border-bottom: 2.5px solid transparent;
  transition: border-color 0.2s;
}

.nav.scrolled {
  border-color: var(--line);
}

.brand-name {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 600;
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  height: var(--nav-h);
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  font-weight: 700;
}

.links {
  display: flex;
  gap: 0.25rem;
}

.links a {
  padding: 0.5rem 0.75rem;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.975rem;
  color: var(--muted);
  transition: color 0.15s;
}

.links a:hover {
  color: var(--ink);
}

/* Section en cours : soulignée à l'encre bleue, comme un repère au crayon */
.links a.active {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--berry);
  text-decoration-style: wavy;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.45em;
}

.actions {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.lang,
.icon-btn {
  display: grid;
  place-items: center;
  /* 44px : cible tactile recommandée sur iOS et Android */
  min-width: 2.75rem;
  height: 2.75rem;
  border-radius: var(--radius-sm);
  border: 2px solid transparent;
  background: none;
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s;
}

.lang {
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
  letter-spacing: 0.02em;
}

.lang:hover,
.icon-btn:hover {
  border-color: var(--line);
  background: var(--card);
}

.icon-btn svg {
  width: 1.15rem;
  height: 1.15rem;
}

.burger {
  display: none;
}

@media (max-width: 820px) {
  .brand-name {
    display: none;
  }
  .burger {
    display: grid;
  }
  .links {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    padding: 0.5rem 1.25rem 1rem;
    background: var(--bg);
    border-bottom: var(--border);
    display: none;
  }
  .links.open {
    display: flex;
  }
  .links a {
    padding: 0.8rem 0;
    font-size: 1.1rem;
    color: var(--ink);
  }
}
</style>
