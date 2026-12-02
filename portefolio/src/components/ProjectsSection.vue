<template>
  <section id="projets" class="section" aria-labelledby="projets-title">
    <div class="container">
      <header class="section-head">
        <h2 id="projets-title" class="section-title">{{ t.projectsTitle }}</h2>
        <p class="section-intro">{{ t.projectsIntro }}</p>
      </header>

      <ul class="grid">
        <li v-for="(p, i) in projetsRecents" :key="l(p.nom)" class="card block" :style="{ '--c': `var(--${couleurs[i % couleurs.length]})` }">
          <div class="cover">
            <p class="ctx pixel">{{ l(p.contexte) }}</p>
            <h3>{{ l(p.nom) }}</h3>
          </div>
          <div class="body">
            <p>{{ l(p.description) }}</p>
            <ul class="tags" :aria-label="t.techLabel">
              <li v-for="tag in p.tags" :key="l(tag)">{{ l(tag) }}</li>
            </ul>
            <p class="links">
              <a v-if="p.site" :href="p.site" target="_blank" rel="noopener noreferrer" class="mini">
                {{ t.site }} <Icon name="external" /><span class="sr-only"> {{ l(p.nom) }} ({{ t.newTab }})</span>
              </a>
              <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener noreferrer" class="mini">
                <Icon name="github" /> {{ t.code }}<span class="sr-only"> {{ l(p.nom) }} ({{ t.newTab }})</span>
              </a>
            </p>
          </div>
        </li>
      </ul>

      <h3 class="sub-title">{{ t.olderTitle }}</h3>
      <ul class="archive">
        <li v-for="p in projetsAnterieurs" :key="l(p.nom)" class="old block">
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
// Une couleur par carte, dans un ordre fixe pour que deux voisines ne se ressemblent pas
const couleurs = ['sky', 'sun', 'mint', 'grape', 'berry', 'tangerine']
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: 1.75rem;
}

.card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.cover {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 9.5rem;
  padding: 1rem 1.2rem 1.1rem;
  border-bottom: var(--border);
  background-color: var(--c);
  /* Motif de points pour donner du grain à l'aplat */
  background-image: radial-gradient(rgba(255, 255, 255, 0.28) 1.5px, transparent 1.5px);
  background-size: 14px 14px;
  color: #2a1848;
}

.ctx {
  align-self: flex-start;
  padding: 0.1rem 0.55rem;
  border: 2px solid #2a1848;
  border-radius: 6px;
  background: #fff;
  font-size: 0.85rem;
}

.cover h3 {
  font-size: 1.75rem;
  font-weight: 700;
}

.body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.1rem 1.2rem 1.25rem;
}

.body > p:first-child {
  font-size: 0.975rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.tags li {
  padding: 0.05rem 0.55rem;
  border-radius: 999px;
  background: var(--soft);
  font-size: 0.8rem;
  font-weight: 700;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: auto;
  padding-top: 0.25rem;
}

.mini {
  --lift: 3px;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.85rem;
  border: 2px solid var(--line);
  border-radius: 999px;
  background: var(--card);
  box-shadow: var(--lift) var(--lift) 0 var(--shadow-c);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  transition: transform 0.15s var(--ease), box-shadow 0.15s var(--ease);
}

.mini:hover {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 var(--shadow-c);
}

.mini:active {
  transform: translate(3px, 3px);
  box-shadow: none;
}

.mini svg {
  width: 1rem;
  height: 1rem;
}

.sub-title {
  margin: clamp(3rem, 6vw, 4.5rem) 0 1.25rem;
  font-size: 1.5rem;
}

.archive {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 140px), 1fr));
  gap: 1.25rem;
}

.old {
  --lift: 4px;
  overflow: hidden;
}

.old img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-bottom: var(--border);
}

.old-body {
  padding: 0.75rem 0.9rem 0.9rem;
}

.old h4 {
  font-size: 1.05rem;
}

.old p {
  margin-top: 0.2rem;
  font-size: 0.9rem;
  color: var(--muted);
}

.old-links {
  display: flex;
  gap: 1rem;
}
</style>
