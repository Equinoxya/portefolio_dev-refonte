<template>
  <section class="section">
    <div class="container legal">
      <h1 class="section-title">{{ m.titre }}</h1>
      <p v-if="m.note" class="note">{{ m.note }}</p>

      <template v-for="s in m.sections" :key="s.titre">
        <h2>{{ s.titre }}</h2>
        <p v-for="(para, i) in s.paras" :key="i"><RichText :parts="para" /></p>
      </template>

      <p class="maj">{{ m.maj }}</p>
      <RouterLink :to="page('home')" class="btn back">{{ t.backHome }}</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import RichText from './RichText.vue'
import { mentions } from '../data/mentions.js'
import { useLang } from '../i18n.js'

const { lang, t, page } = useLang()
const m = computed(() => mentions[lang.value])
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
