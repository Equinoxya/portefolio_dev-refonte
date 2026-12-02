<template>
  <section class="hero" aria-labelledby="hero-title">
    <span class="ghost mono" aria-hidden="true">OB.</span>
    <div class="container inner">
      <img
        class="portrait"
        src="/images/ophelie-480.webp"
        srcset="/images/ophelie-480.webp 480w, /images/ophelie-960.webp 960w"
        sizes="96px"
        width="480"
        height="600"
        :alt="t.portraitAlt"
        fetchpriority="high"
        decoding="async"
      />
      <h1 id="hero-title">{{ t.heroTitle }}</h1>

      <p v-for="(para, i) in t.heroProse" :key="i" class="prose">
        <template v-for="(part, j) in para" :key="j">
          <template v-if="typeof part === 'string'">{{ part }}</template>
          <a v-else-if="part.href" :href="part.href" class="kw" download>{{ part.label }}<span class="sr-only">{{ t.cvHint }}</span></a>
          <RouterLink v-else :to="{ path: page('home'), hash: part.hash }" class="kw">{{ part.label }}</RouterLink>
        </template>
      </p>

      <RouterLink :to="{ path: page('home'), hash: '#projets' }" class="arrow-link more">
        {{ t.seeMore }} <Icon name="arrow" />
      </RouterLink>

      <ul class="social">
        <li>
          <a href="https://github.com/Equinoxya" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/ophelie-bellissens-dev/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import Icon from './Icon.vue'
import { useLang } from '../i18n.js'

const { t, page } = useLang()
</script>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: calc(100svh - var(--nav-h));
  display: flex;
  align-items: center;
  padding-block: 3rem 5rem;
}

.mono {
  top: auto;
  bottom: -0.15em;
  font-size: clamp(10rem, 30vw, 22rem);
}

.inner {
  max-width: 50rem;
}

.portrait {
  width: 4.5rem;
  height: 4.5rem;
  object-fit: cover;
  object-position: 50% 25%;
  border-radius: 50%;
  border: 1px solid var(--line);
}

h1 {
  margin-top: 1.75rem;
  font-size: clamp(1.6rem, 4vw, 2.6rem);
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  line-height: 1.25;
}

.prose {
  margin-top: 1.5rem;
  max-width: 46rem;
  color: var(--muted);
  font-size: clamp(1rem, 1.6vw, 1.1rem);
  line-height: 2;
}

/* Mots-clés liens, à la façon d'un sommaire glissé dans le texte */
.kw {
  color: var(--ink);
  font-weight: 700;
  text-transform: uppercase;
  text-decoration: none;
  letter-spacing: 0.02em;
  background: linear-gradient(var(--accent), var(--accent)) 0 100% / 0 1px no-repeat;
  transition: background-size 0.3s var(--ease), color 0.2s;
}

.kw:hover {
  color: var(--accent);
  background-size: 100% 1px;
}

.more {
  margin-top: 2.5rem;
}

.social {
  display: flex;
  gap: 0.5rem;
  margin-top: 2rem;
  margin-left: -0.7rem;
}

.social a {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  color: var(--muted);
  transition: color 0.2s;
}

.social a:hover {
  color: var(--ink);
}

.social svg {
  width: 1.15rem;
  height: 1.15rem;
}
</style>
