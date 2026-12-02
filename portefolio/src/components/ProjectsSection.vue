<template>
  <section id="projets" class="section" aria-labelledby="projets-title">
    <span class="ghost" aria-hidden="true">{{ t.projectsTitle }}</span>
    <div class="container">
      <header class="section-head">
        <h2 id="projets-title" class="section-title">{{ t.projectsTitle }}.</h2>
        <p class="section-intro">{{ t.projectsIntro }}</p>
      </header>

      <ul class="grid">
        <li v-for="(p, i) in projetsRecents" :key="l(p.nom)" class="card" :style="{ '--h': teintes[i % teintes.length] }">
          <p class="ctx">{{ l(p.contexte) }}</p>
          <h3>{{ l(p.nom) }}</h3>
          <p class="desc">{{ l(p.description) }}</p>
          <ul class="tags" :aria-label="t.techLabel">
            <li v-for="tag in p.tags" :key="l(tag)">{{ l(tag) }}</li>
          </ul>
          <p class="links">
            <a v-if="p.site" :href="p.site" target="_blank" rel="noopener noreferrer" class="arrow-link">
              {{ t.site }} <Icon name="arrow" /><span class="sr-only"> {{ l(p.nom) }} ({{ t.newTab }})</span>
            </a>
            <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener noreferrer" class="arrow-link">
              {{ t.code }} <Icon name="arrow" /><span class="sr-only"> {{ l(p.nom) }} ({{ t.newTab }})</span>
            </a>
          </p>
        </li>
      </ul>

      <h3 class="sub-title">{{ t.olderTitle }}</h3>
      <ul class="archive">
        <li v-for="p in projetsAnterieurs" :key="l(p.nom)" class="old">
          <img :src="p.image" :alt="`${t.previewOf} ${l(p.nom)}`" width="800" height="450" loading="lazy" decoding="async" />
          <div class="old-body">
            <h4>{{ l(p.nom) }}</h4>
            <p>{{ l(p.description) }}</p>
            <p class="old-links">
              <a v-if="p.site" :href="p.site" target="_blank" rel="noopener noreferrer" class="text-link">
                {{ t.site }}<span class="sr-only"> {{ l(p.nom) }} ({{ t.newTab }})</span>
              </a>
              <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener noreferrer" class="text-link">
                {{ t.code }}<span class="sr-only"> {{ l(p.nom) }} ({{ t.newTab }})</span>
              </a>
            </p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import Icon from './Icon.vue'
import { projetsRecents, projetsAnterieurs } from '../data/projets.js'
import { useLang } from '../i18n.js'

const { t, l } = useLang()
// Teinte du halo de chaque carte : discrète, elle aide juste à distinguer les voisines
const teintes = [170, 260, 30, 200, 330, 120]
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 400px), 1fr));
  gap: 1.25rem;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: clamp(1.4rem, 3vw, 2rem);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background:
    radial-gradient(90% 70% at 100% 0%, hsl(var(--h) 70% 60% / 0.12), transparent 70%),
    var(--surface);
  transition: border-color 0.25s;
}

.card:hover {
  border-color: color-mix(in srgb, var(--ink) 40%, var(--line));
}

.ctx {
  font-size: 0.85rem;
  color: var(--muted);
}

.card h3 {
  font-size: clamp(1.6rem, 3vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.01em;
}

.desc {
  color: var(--muted);
  font-size: 0.975rem;
  line-height: 1.7;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.tags li {
  padding: 0.1rem 0.6rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 0.8rem;
  color: var(--muted);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  margin-top: auto;
  padding-top: 0.75rem;
  font-size: 0.95rem;
}

.links svg {
  width: 1.3rem;
}

.sub-title {
  margin: clamp(3.5rem, 7vw, 5rem) 0 1.5rem;
  font-size: 1.35rem;
}

.archive {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 170px), 1fr));
  gap: 1.25rem;
}

.old img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border: 1px solid var(--line);
  border-radius: 10px;
}

.old-body {
  padding-top: 0.7rem;
}

.old h4 {
  font-size: 1rem;
}

.old p {
  margin-top: 0.15rem;
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--muted);
}

.old-links {
  display: flex;
  gap: 1rem;
  margin-top: 0.4rem !important;
}

.old-links a {
  color: var(--ink);
}
</style>
