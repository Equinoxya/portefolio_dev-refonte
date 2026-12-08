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
          <ProjectLinks :projet="p" />
        </li>
      </ul>

      <h3 class="sub-title">{{ t.olderTitle }}</h3>
      <ul class="archive">
        <li v-for="p in projetsAnterieurs" :key="l(p.nom)" class="old">
          <h4>{{ l(p.nom) }}</h4>
          <p>{{ l(p.description) }}</p>
          <ProjectLinks :projet="p" variant="text" />
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import ProjectLinks from './ProjectLinks.vue'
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


.sub-title {
  margin: clamp(3.5rem, 7vw, 5rem) 0 1.5rem;
  font-size: 1.35rem;
}

.archive {
  border-top: 1px solid var(--line);
}

.old {
  display: grid;
  grid-template-columns: 16rem 1fr 13rem;
  align-items: baseline;
  gap: 0.4rem 2rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--line);
}

.old h4 {
  font-size: 1rem;
  font-weight: 600;
}

.old p {
  font-size: 0.925rem;
  line-height: 1.55;
  color: var(--muted);
}

.old :deep(.project-links) {
  margin-top: 0;
  justify-content: flex-end;
}

@media (max-width: 720px) {
  .old {
    grid-template-columns: 1fr;
  }

  .old :deep(.project-links) {
    justify-content: flex-start;
  }
}
</style>
