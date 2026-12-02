<template>
  <section id="parcours" class="section" aria-labelledby="parcours-title">
    <span class="ghost" aria-hidden="true">{{ t.pathTitle }}</span>
    <div class="container">
      <header class="section-head">
        <h2 id="parcours-title" class="section-title">{{ t.pathTitle }}.</h2>
        <p class="section-intro">{{ t.pathIntro }}</p>
      </header>

      <ol class="timeline">
        <li v-for="e in etapes" :key="l(e.titre)" :class="{ current: !e.fini }">
          <div class="tl-head">
            <h3>{{ l(e.titre) }} <small>{{ l(e.org) }}</small></h3>
            <p class="date">{{ l(e.date) }}</p>
          </div>
          <p class="type">{{ e.type === 'stage' ? t.internship : t.training }}<template v-if="!e.fini">, {{ t.inProgress.toLowerCase() }}</template></p>
          <p class="tl-body">{{ l(e.description) }}</p>
          <a v-if="e.lien" :href="e.lien" class="text-link site" target="_blank" rel="noopener noreferrer">
            {{ t.site }}<span class="sr-only"> ({{ t.newTab }})</span>
          </a>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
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
.date {
  font-size: 0.9rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.type {
  margin-top: 0.1rem;
  font-size: 0.875rem;
  color: var(--muted);
}

/* Étape en cours : rond plein, pour la repérer d'un coup d'œil */
.current::before {
  background: var(--accent) !important;
  border-color: var(--accent) !important;
}

.site {
  display: inline-block;
  margin-top: 0.5rem;
  font-size: 0.925rem;
}
</style>
