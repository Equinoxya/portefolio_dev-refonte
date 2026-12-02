<template>
  <!-- Texte découpé en morceaux : chaîne simple, lien interne (hash ou to),
       lien externe (href) ou mot en gras (strong). -->
  <template v-for="(part, i) in parts" :key="i">
    <template v-if="typeof part === 'string'">{{ part }}</template>
    <strong v-else-if="part.strong">{{ part.strong }}</strong>
    <a
      v-else-if="part.href"
      :href="part.href"
      :class="linkClass"
      :download="part.download || undefined"
      :target="part.download || part.href.startsWith('mailto:') ? undefined : '_blank'"
      :rel="part.download || part.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
      >{{ part.label }}<span v-if="part.hint" class="sr-only">{{ part.hint }}</span></a
    >
    <RouterLink v-else :to="part.to || { path: page('home'), hash: part.hash }" :class="linkClass">{{ part.label }}</RouterLink>
  </template>
</template>

<script setup>
import { useLang } from '../i18n.js'

defineProps({
  parts: { type: Array, required: true },
  linkClass: { type: String, default: '' },
})

const { page } = useLang()
</script>
