<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="container">
      <!-- Nom imprimé en deux passages : la plaque rose arrive décalée, comme un
           tirage risographie mal calé. Le calque rose est purement décoratif. -->
      <h1 id="hero-title" class="name">
        <span class="plate plate-pink" aria-hidden="true">Ophélie<br />Bellissens</span>
        <span class="plate plate-ink">Ophélie<br />Bellissens</span>
      </h1>

      <div class="lower">
        <img
          class="portrait"
          src="/images/ophelie-480.webp"
          srcset="/images/ophelie-480.webp 480w, /images/ophelie-960.webp 960w"
          sizes="(max-width: 640px) 40vw, 240px"
          width="480"
          height="600"
          :alt="t.portraitAlt"
          fetchpriority="high"
          decoding="async"
        />

        <div class="text">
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
            <li><Icon name="pin" /> {{ t.location }}</li>
            <li><a href="https://github.com/Equinoxya" target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/ophelie-bellissens-dev/" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn</a></li>
          </ul>
        </div>
      </div>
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
  padding-block: clamp(2.5rem, 7vw, 5.5rem) clamp(3rem, 7vw, 5rem);
  border-bottom: 1px solid var(--line);
}

.name {
  display: grid;
  font-size: clamp(3.4rem, 13vw, 10.5rem);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.045em;
}

/* Les deux plaques occupent la même cellule de grille */
.plate {
  grid-area: 1 / 1;
}

.plate-pink {
  color: var(--pink);
  transform: translate(0.035em, 0.03em);
  animation: calage 0.9s var(--ease) 0.15s both;
}

.plate-ink {
  color: var(--ink);
  mix-blend-mode: var(--blend);
}

/* L'unique animation de la page : la plaque rose glisse jusqu'à son décalage */
@keyframes calage {
  from {
    transform: translate(0, 0);
    opacity: 0;
  }
}

.lower {
  display: grid;
  grid-template-columns: 240px minmax(0, 38rem);
  gap: clamp(1.5rem, 5vw, 4rem);
  align-items: start;
  margin-top: clamp(2.5rem, 6vw, 4rem);
}

.portrait {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: var(--radius);
}

.role {
  font-size: clamp(1.2rem, 2.2vw, 1.45rem);
  font-weight: 600;
  line-height: 1.35;
}

.bio {
  margin-top: 1rem;
  color: var(--muted);
}

.cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.75rem;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin-top: 1.75rem;
  font-size: 0.925rem;
  color: var(--muted);
}

.meta li,
.meta a {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.meta a {
  text-decoration: none;
}

.meta a:hover {
  color: var(--ink);
  text-decoration: underline;
}

.meta svg {
  width: 1rem;
  height: 1rem;
}

@media (max-width: 640px) {
  .lower {
    grid-template-columns: 1fr;
  }
  .portrait {
    width: min(55%, 220px);
  }
}
</style>
