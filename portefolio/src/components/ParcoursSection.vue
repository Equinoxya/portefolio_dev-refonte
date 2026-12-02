<template>
  <section id="parcours" class="section" aria-labelledby="parcours-title">
    <div class="container">
      <header class="section-head">
        <h2 id="parcours-title" class="section-title">{{ t.pathTitle }}</h2>
        <p class="section-intro">{{ t.pathIntro }}</p>
      </header>

      <!-- Journal de quêtes : l'état (terminée, en cours) est une vraie information -->
      <ol class="log">
        <li v-for="e in etapes" :key="l(e.titre)" class="quest block" :class="{ active: !e.fini }">
          <span class="check" aria-hidden="true"><Icon v-if="e.fini" name="check" /></span>
          <div>
            <p class="top">
              <span class="state pixel">{{ e.fini ? t.done : t.inProgress }}</span>
              <span class="date">{{ l(e.date) }}, {{ e.type === 'stage' ? t.internship : t.training }}</span>
            </p>
            <h3>{{ l(e.titre) }}</h3>
            <p class="org">{{ l(e.org) }}</p>
            <p class="desc">{{ l(e.description) }}</p>
            <a v-if="e.lien" :href="e.lien" class="text-link site" target="_blank" rel="noopener noreferrer">
              {{ t.site }}<span class="sr-only"> ({{ t.newTab }})</span>
            </a>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import Icon from './Icon.vue'
import { useLang } from '../i18n.js'

const { t, l } = useLang()

const etapes = [
  {
    type: 'stage',
    fini: true,
    date: { fr: 'Sept. à oct. 2026', en: 'Sept. to Oct. 2026' },
    titre: { fr: 'Stage développeuse web', en: 'Web developer internship' },
    org: { fr: 'Préface Bijoux, bijouterie et atelier à Metz', en: 'Préface Bijoux, jewellery shop and workshop in Metz' },
    description: {
      fr: "Deux missions pour la même bijouterie. Site vitrine : intégration HTML/CSS responsive, référencement local (JSON-LD, Open Graph, balises canoniques), accessibilité, avis Google, prise de rendez-vous en ligne, Google Analytics et création de la page Facebook. Boutique en ligne Les Inséparables (Shopify, environ 360 produits) : quatre sections Liquid sur mesure avec contenu distinct par taille d'écran, fil d'Ariane balisé en JSON-LD, audit SEO de 247 pages et 952 images, mise en place de la Search Console, automatisation Shopify Flow pour retirer du sitemap les URL générées par la personnalisation produit, correction des erreurs bloquant le catalogue sur Google Merchant Center et documentation de passation.",
      en: 'Two assignments for the same jeweller. Showcase website: responsive HTML/CSS build, local SEO (JSON-LD, Open Graph, canonical tags), accessibility, Google reviews, online booking, Google Analytics and the Facebook page. Les Inséparables online store (Shopify, about 360 products): four custom Liquid sections with different content per screen size, JSON-LD breadcrumbs, an SEO audit of 247 pages and 952 images, Search Console setup, a Shopify Flow automation removing product-customisation URLs from the sitemap, fixing the errors that blocked the catalogue on Google Merchant Center, and handover documentation.',
    },
    lien: 'https://www.prefacebijoux.com',
  },
  {
    type: 'formation',
    fini: false,
    date: { fr: '2026, en cours', en: '2026, ongoing' },
    titre: {
      fr: 'Titre RNCP Concepteur Développeur Intégrateur IA',
      en: 'AI Application Designer and Developer (RNCP level 6)',
    },
    org: 'Metz Numeric School',
    description: {
      fr: "Applications sécurisées en architecture multicouche, bases de données SQL et NoSQL, intégration de modèles d'IA, déploiement en démarche Agile et DevOps.",
      en: 'Secure multi-tier applications, SQL and NoSQL databases, integrating AI models, and deployment with Agile and DevOps practices.',
    },
  },
  {
    type: 'formation',
    fini: true,
    date: '2022 – 2023',
    titre: { fr: 'Titre RNCP Développeur Web', en: 'Web Developer (RNCP level 5)' },
    org: 'OpenClassrooms',
    description: {
      fr: 'Interfaces utilisateur, architecture applicative, référencement et optimisation des performances.',
      en: 'User interfaces, application architecture, SEO and performance optimisation.',
    },
  },
]
</script>

<style scoped>
.log {
  display: grid;
  gap: 1.25rem;
  max-width: 52rem;
}

.quest {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 1rem;
  padding: 1.25rem 1.4rem 1.4rem 1.1rem;
}

.check {
  display: grid;
  place-items: center;
  width: 1.9rem;
  height: 1.9rem;
  border: var(--border);
  border-radius: 8px;
  background: var(--mint);
  color: #2a1848;
}

.check svg {
  width: 1.15rem;
  height: 1.15rem;
  stroke-width: 3;
}

.active .check {
  background: var(--card);
  background-image: repeating-linear-gradient(-45deg, var(--sun) 0 5px, transparent 5px 10px);
}

.top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.75rem;
}

.state {
  padding: 0 0.5rem;
  border: 2px solid var(--line);
  border-radius: 6px;
  background: var(--mint);
  color: #2a1848;
  font-size: 0.85rem;
}

.active .state {
  background: var(--sun);
}

.date {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--muted);
}

h3 {
  margin-top: 0.5rem;
  font-size: clamp(1.25rem, 2.4vw, 1.5rem);
}

.org {
  margin-top: 0.15rem;
  font-weight: 700;
  color: var(--muted);
}

.desc {
  margin-top: 0.6rem;
  font-size: 0.975rem;
}

.site {
  display: inline-block;
  margin-top: 0.6rem;
}
</style>
