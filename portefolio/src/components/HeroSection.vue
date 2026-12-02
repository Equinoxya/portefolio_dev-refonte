<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="container grid">
      <div class="text">
        <!-- Le relief est un second calque décalé, ignoré par les lecteurs d'écran -->
        <h1 id="hero-title" class="name">
          <span class="relief" aria-hidden="true">Ophélie<br />Bellissens</span>
          <span class="face">Ophélie<br />Bellissens</span>
        </h1>
        <p class="role">{{ t.heroRole }}</p>
        <p class="bio">{{ t.heroBio }}</p>

        <div class="cta">
          <RouterLink :to="{ path: page('home'), hash: '#projets' }" class="btn btn-primary">{{ t.seeProjects }}</RouterLink>
          <RouterLink :to="{ path: page('home'), hash: '#contact' }" class="btn">{{ t.contactMe }}</RouterLink>
          <a class="btn" href="/cv-ophelie-bellissens.pdf" download>
            <Icon name="download" /> {{ t.cv }}<span class="sr-only">{{ t.cvHint }}</span>
          </a>
        </div>

        <ul class="meta">
          <li><a href="https://github.com/Equinoxya" target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/ophelie-bellissens-dev/" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn</a></li>
        </ul>
      </div>

      <!-- Fiche de personnage : un résumé du profil, présenté comme un écran de jeu -->
      <aside class="card block" :aria-label="t.player">
        <p class="card-top pixel" aria-hidden="true">{{ t.player }}</p>
        <img
          class="portrait"
          src="/images/ophelie-480.webp"
          srcset="/images/ophelie-480.webp 480w, /images/ophelie-960.webp 960w"
          sizes="(max-width: 820px) 80vw, 360px"
          width="480"
          height="600"
          :alt="t.portraitAlt"
          fetchpriority="high"
          decoding="async"
        />
        <dl class="stats">
          <div>
            <dt>{{ t.cardClass }}</dt>
            <dd>{{ t.cardClassValue }}</dd>
          </div>
          <div>
            <dt>{{ t.cardZone }}</dt>
            <dd>{{ t.location }}</dd>
          </div>
          <div>
            <dt>{{ t.cardQuest }}</dt>
            <dd>{{ t.cardQuestValue }}</dd>
          </div>
          <div>
            <dt>{{ t.cardGear }}</dt>
            <dd>
              <ul class="gear">
                <li v-for="g in equipement" :key="g">{{ g }}</li>
              </ul>
            </dd>
          </div>
        </dl>
      </aside>
    </div>
  </section>
</template>

<script setup>
import Icon from './Icon.vue'
import { useLang } from '../i18n.js'

const { t, page } = useLang()
const equipement = ['Python', 'Vue.js', 'Django', 'Ollama', 'TensorFlow']
</script>

<style scoped>
.hero {
  padding-block: clamp(2.5rem, 6vw, 5rem) clamp(2rem, 5vw, 4rem);
}

.grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 360px);
  gap: clamp(2.5rem, 6vw, 5rem);
  align-items: center;
}

.name {
  display: grid;
  font-size: clamp(3.4rem, 9vw, 6.6rem);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.01em;
  color: var(--grape);
}

.relief,
.face {
  grid-area: 1 / 1;
}

.face {
  position: relative;
}

/* Ombre en relief, comme un logo d'écran titre */
.relief {
  color: var(--shadow-c);
  transform: translate(4px, 4px);
}

.role {
  margin-top: 1.5rem;
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 2.6vw, 1.75rem);
  font-weight: 600;
  line-height: 1.25;
  max-width: 30rem;
}

.bio {
  margin-top: 1rem;
  max-width: 36rem;
  color: var(--muted);
}

.cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 1.75rem;
}

.meta {
  display: flex;
  gap: 1.5rem;
  margin-top: 1.75rem;
  font-weight: 700;
}

.meta a {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  text-decoration: none;
}

.meta a:hover {
  color: var(--link);
  text-decoration: underline;
}

.meta svg {
  width: 1.1rem;
  height: 1.1rem;
}

/* ---------- Fiche de personnage ---------- */
.card {
  --lift: 8px;
  padding: 0.85rem 0.85rem 1.1rem;
  transform: rotate(2deg);
  animation: entree 0.7s var(--ease) 0.1s both;
}

/* Unique animation automatique : la fiche arrive en se posant */
@keyframes entree {
  from {
    opacity: 0;
    transform: translateY(24px) rotate(-4deg);
  }
}

.card-top {
  margin: -0.85rem -0.85rem 0.85rem;
  padding: 0.45rem 0.9rem;
  border-bottom: var(--border);
  border-radius: calc(var(--radius) - 3px) calc(var(--radius) - 3px) 0 0;
  background: var(--berry);
  color: #fff;
  font-size: 1rem;
}

.portrait {
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: 50% 30%;
  border: var(--border);
  border-radius: var(--radius-sm);
}

.stats {
  display: grid;
  gap: 0.55rem;
  margin-top: 0.9rem;
  font-size: 0.95rem;
}

.stats > div {
  display: grid;
  grid-template-columns: 7.5rem 1fr;
  gap: 0.75rem;
}

dt {
  font-weight: 800;
  color: var(--muted);
}

dd {
  font-weight: 700;
  line-height: 1.35;
}

.gear {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}

.gear li {
  padding: 0 0.5rem;
  border: 2px solid var(--line);
  border-radius: 6px;
  background: var(--soft);
  font-size: 0.82rem;
}

@media (max-width: 820px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .card {
    justify-self: center;
    width: min(100%, 360px);
  }
}
</style>
