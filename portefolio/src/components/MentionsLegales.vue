<template>
  <section class="section">
    <div class="container legal">
      <h1 class="section-title">{{ l(mentions.titre) }}</h1>
      <p v-if="l(mentions.note)" class="note">{{ l(mentions.note) }}</p>

      <template v-for="s in mentions.sections" :key="s.titre.fr">
        <h2>{{ l(s.titre) }}</h2>
        <p v-for="(para, i) in s.paras" :key="i"><RichText :text="l(para)" /></p>
      </template>

      <p class="maj">{{ l(mentions.maj) }}</p>
      <RouterLink :to="page('home')" class="btn back">{{ t.backHome }}</RouterLink>
    </div>
  </section>
</template>

<script setup>
import RichText from './RichText.vue'
import { mentions } from '../data/mentions.js'
import { useLang } from '../i18n.js'

const { t, l, page } = useLang()
</script>

<style scoped>
.legal {
  max-width: 44rem;
}

h2 {
  margin: 2.25rem 0 0.6rem;
  font-size: 1.25rem;
}

p {
  color: var(--muted);
}

p + p {
  margin-top: 0.5rem;
}

.note {
  margin-top: 0.75rem;
}

p :deep(strong) {
  color: var(--ink);
  font-weight: 700;
}

p :deep(a) {
  color: var(--ink);
}

.maj {
  margin-top: 2.5rem;
  font-size: 0.9rem;
}

.back {
  margin-top: 1.5rem;
}
</style>
