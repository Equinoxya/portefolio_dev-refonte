<template>
  <section id="projets" class="section" aria-labelledby="projets-title">
    <div class="container split">
      <header>
        <h2 id="projets-title" class="section-title">{{ t.projectsTitle }}</h2>
        <p class="section-intro">{{ t.projectsIntro }}</p>
      </header>

      <div>
        <ul class="list">
          <li v-for="p in projetsRecents" :key="l(p.nom)" class="item">
            <div class="head">
              <h3>{{ l(p.nom) }}</h3>
              <p class="ctx">{{ l(p.contexte) }}</p>
            </div>
            <p class="desc">{{ l(p.description) }}</p>
            <ul class="tags" :aria-label="t.techLabel">
              <li v-for="tag in p.tags" :key="l(tag)">{{ l(tag) }}</li>
            </ul>
            <p class="links">
              <a v-if="p.site" :href="p.site" target="_blank" rel="noopener noreferrer" class="text-link">
                {{ t.site }}<span class="sr-only"> {{ l(p.nom) }} ({{ t.newTab }})</span>
              </a>
              <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener noreferrer" class="text-link">
                {{ t.code }}<span class="sr-only"> {{ l(p.nom) }} ({{ t.newTab }})</span>
              </a>
            </p>
          </li>
        </ul>

        <h3 class="sub-title">{{ t.olderTitle }}</h3>
        <ul class="archive">
          <li v-for="p in projetsAnterieurs" :key="l(p.nom)" class="archive-item">
            <img :src="p.image" :alt="`${t.previewOf} ${l(p.nom)}`" width="800" height="450" loading="lazy" decoding="async" />
            <div>
              <h4>{{ l(p.nom) }}</h4>
              <p>{{ l(p.description) }}</p>
              <p class="links">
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
    </div>
  </section>
</template>

<script setup>
import { projetsRecents, projetsAnterieurs } from '../data/projets.js'
import { useLang } from '../i18n.js'

const { t, l } = useLang()
</script>

<style scoped>
.item {
  display: grid;
  grid-template-columns: minmax(0, 13rem) minmax(0, 1fr);
  gap: 0.6rem 2rem;
  padding-block: 1.75rem;
  border-top: 1px solid var(--line);
}

.item:first-child {
  padding-top: 0.25rem;
  border-top: 0;
}

.head {
  grid-row: span 3;
}

.head h3 {
  font-size: 1.3rem;
}

.ctx {
  margin-top: 0.3rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.desc {
  max-width: 40rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.tags li {
  padding: 0.1rem 0.5rem;
  border-radius: var(--radius);
  background: var(--paper-2);
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--muted);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  font-size: 0.925rem;
}

.sub-title {
  margin: clamp(3rem, 6vw, 4.5rem) 0 1.25rem;
  font-size: 1.15rem;
}

.archive {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 9.5rem), 1fr));
  gap: 2rem 1.5rem;
}

.archive img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: var(--radius);
  border: 1px solid var(--line);
}

.archive h4 {
  margin-top: 0.75rem;
  font-size: 1rem;
}

.archive p {
  margin-top: 0.2rem;
  font-size: 0.925rem;
  color: var(--muted);
}

.archive .links {
  margin-top: 0.4rem;
}

@media (max-width: 640px) {
  .item {
    grid-template-columns: 1fr;
  }
  .head {
    grid-row: auto;
  }
}
</style>
